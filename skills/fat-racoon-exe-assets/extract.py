#!/usr/bin/env python3
"""FatRacoon exe asset extractor.

Reads a Windows PE file (and the folder next to it), extracts embedded
resources, strings, carved media, Electron ASAR archives and Godot PCK
packages, then writes a report. The target is never executed.

Only the Python standard library is used, so the skill works without IDA,
without pip installs and without network access.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import struct
import sys
import time
import zipfile
import zlib
from pathlib import Path

MAX_TEXT = 220_000
UTF16_RE = re.compile(rb"(?:[\x20-\x7e]\x00){4,}")
ASCII_RE = re.compile(rb"[\x20-\x7e]{5,}")
UTF8_RE = re.compile(rb"(?:[\x20-\x7e]|[\xc2-\xf4][\x80-\xbf]){5,}")


def u16(data: bytes, offset: int) -> int:
    return struct.unpack_from("<H", data, offset)[0]


def u32(data: bytes, offset: int) -> int:
    return struct.unpack_from("<I", data, offset)[0]


def u64(data: bytes, offset: int) -> int:
    return struct.unpack_from("<Q", data, offset)[0]


def human_size(size: int) -> str:
    value = float(size)
    for unit in ("Б", "КБ", "МБ", "ГБ"):
        if value < 1024 or unit == "ГБ":
            return f"{value:.1f} {unit}" if unit != "Б" else f"{int(value)} {unit}"
        value /= 1024
    return f"{size} Б"


def safe_name(value: str, fallback: str = "item") -> str:
    value = re.sub(r"[<>:\"/\\|?*\x00-\x1f]", "_", value).strip(" .")
    return value[:120] or fallback


def safe_rel(value: str) -> Path:
    parts = []
    for part in value.replace("\\", "/").split("/"):
        if part in ("", ".", ".."):
            continue
        if re.match(r"^[A-Za-z]:$", part):
            continue
        parts.append(safe_name(part, "item"))
    return Path(*parts) if parts else Path("item")


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def read_file(path: Path, limit: int | None = None) -> bytes:
    with path.open("rb") as handle:
        return handle.read() if limit is None else handle.read(limit)


class Report:
    def __init__(self, target: Path, out: Path):
        self.target = target
        self.out = out
        self.lines: list[str] = []
        self.warnings: list[str] = []
        self.sections: list[str] = []

    def add(self, text: str = "") -> None:
        self.lines.append(text)

    def heading(self, text: str) -> None:
        self.lines.append("")
        self.lines.append(f"## {text}")
        self.lines.append("")

    def warn(self, text: str) -> None:
        self.warnings.append(text)

    def write(self) -> None:
        body = "\n".join(self.lines).strip() + "\n"
        if self.warnings:
            body += "\n## Предупреждения\n\n"
            for warning in self.warnings:
                body += f"- {warning}\n"
        (self.out / "report.md").write_text(body, encoding="utf-8")


# --------------------------------------------------------------------------- PE


class PE:
    def __init__(self, data: bytes):
        self.data = data
        self.valid = False
        self.machine = 0
        self.characteristics = 0
        self.subsystem = 0
        self.image_base = 0
        self.entry_point = 0
        self.sections: list[dict] = []
        self.directories: list[tuple[int, int]] = []
        self.pe_offset = 0
        self.optional_magic = 0
        self._parse()

    def _parse(self) -> None:
        data = self.data
        if len(data) < 0x40 or data[:2] != b"MZ":
            return
        pe_offset = u32(data, 0x3C)
        if pe_offset + 24 > len(data) or data[pe_offset : pe_offset + 4] != b"PE\0\0":
            return
        self.pe_offset = pe_offset
        coff = pe_offset + 4
        self.machine = u16(data, coff)
        section_count = u16(data, coff + 2)
        optional_size = u16(data, coff + 16)
        self.characteristics = u16(data, coff + 18)
        optional = coff + 20
        if optional + optional_size > len(data) or optional_size < 96:
            return
        self.optional_magic = u16(data, optional)
        self.entry_point = u32(data, optional + 16)
        self.image_base = u64(data, optional + 24) if self.optional_magic == 0x20B else u32(data, optional + 28)
        self.subsystem = u16(data, optional + 68)
        directory_offset = optional + (112 if self.optional_magic == 0x20B else 96)
        directory_count = u32(data, optional + (108 if self.optional_magic == 0x20B else 92))
        for index in range(min(directory_count, 16)):
            offset = directory_offset + index * 8
            if offset + 8 > optional + optional_size:
                break
            self.directories.append((u32(data, offset), u32(data, offset + 4)))
        section_offset = optional + optional_size
        for index in range(section_count):
            offset = section_offset + index * 40
            if offset + 40 > len(data):
                break
            name = data[offset : offset + 8].split(b"\0", 1)[0].decode("latin-1", "replace")
            self.sections.append(
                {
                    "name": name,
                    "virtual_size": u32(data, offset + 8),
                    "virtual_address": u32(data, offset + 12),
                    "raw_size": u32(data, offset + 16),
                    "raw_pointer": u32(data, offset + 20),
                    "characteristics": u32(data, offset + 36),
                }
            )
        self.valid = True

    def directory(self, index: int) -> tuple[int, int]:
        if 0 <= index < len(self.directories):
            return self.directories[index]
        return (0, 0)

    def rva_to_offset(self, rva: int) -> int | None:
        for section in self.sections:
            start = section["virtual_address"]
            span = max(section["virtual_size"], section["raw_size"])
            if start <= rva < start + span:
                delta = rva - start
                if delta < section["raw_size"]:
                    return section["raw_pointer"] + delta
        if rva < len(self.data):
            return rva
        return None

    def read_rva(self, rva: int, size: int) -> bytes:
        offset = self.rva_to_offset(rva)
        if offset is None:
            return b""
        return self.data[offset : offset + size]


def parse_resources(pe: PE, out: Path, report: Report) -> dict:
    rva, size = pe.directory(2)
    result = {"icons": 0, "bitmaps": 0, "manifests": 0, "rcdata": 0, "strings": 0, "other": 0, "errors": 0}
    if not rva or not size:
        return result
    base = pe.rva_to_offset(rva)
    if base is None:
        report.warn("Каталог ресурсов PE не удалось сопоставить с файлом.")
        return result
    root = out / "resources"
    root.mkdir(parents=True, exist_ok=True)
    icon_payloads: dict[int, bytes] = {}
    icon_groups: list[tuple[str, list[dict]]] = []
    bitmap_payloads: dict[int, bytes] = {}

    def resource_name(entry: int) -> str:
        name_value = u32(pe.data, entry)
        if name_value & 0x80000000:
            name_offset = base + (name_value & 0x7FFFFFFF)
            length = u16(pe.data, name_offset)
            return pe.data[name_offset + 2 : name_offset + 2 + length * 2].decode("utf-16-le", "replace")
        return str(name_value)

    def walk(directory_offset: int, path: list[str], depth: int) -> None:
        if depth > 4 or base + directory_offset + 16 > len(pe.data):
            return
        directory = base + directory_offset
        named = u16(pe.data, directory + 12)
        ids = u16(pe.data, directory + 14)
        for index in range(named + ids):
            entry = directory + 16 + index * 8
            if entry + 8 > len(pe.data):
                break
            name = resource_name(entry)
            target = u32(pe.data, entry + 4)
            if target & 0x80000000:
                walk(target & 0x7FFFFFFF, path + [name], depth + 1)
            else:
                data_entry = base + target
                if data_entry + 16 > len(pe.data):
                    continue
                data_rva = u32(pe.data, data_entry)
                data_size = u32(pe.data, data_entry + 4)
                payload = pe.read_rva(data_rva, data_size)
                if not payload:
                    result["errors"] += 1
                    continue
                handle_resource(path + [name], payload)

    def handle_resource(path: list[str], payload: bytes) -> None:
        kind = path[0] if path else "?"
        label = path[-2] if len(path) >= 2 else "item"
        language = path[-1] if path else "0"
        suffix = f"_{language}" if language not in ("0", "") else ""
        try:
            kind_id = int(kind)
        except ValueError:
            kind_id = 0
        if kind_id == 3:
            try:
                icon_payloads[int(label)] = payload
                result["icons"] += 1
            except ValueError:
                result["other"] += 1
        elif kind_id == 14:
            entries = parse_group_icon(payload)
            icon_groups.append((safe_name(label, "icon") + suffix, entries))
        elif kind_id == 2:
            bitmap_payloads[int(label)] = payload if label.isdigit() else payload
            result["bitmaps"] += 1
        elif kind_id == 24:
            folder = root / "manifest"
            folder.mkdir(parents=True, exist_ok=True)
            text = decode_text(payload)
            (folder / f"{safe_name(label, 'manifest')}{suffix}.manifest").write_text(text, encoding="utf-8", errors="replace")
            result["manifests"] += 1
        elif kind_id == 16:
            folder = root / "version"
            folder.mkdir(parents=True, exist_ok=True)
            (folder / f"{safe_name(label, 'version')}{suffix}.bin").write_bytes(payload)
            strings = parse_version_strings(payload)
            if strings:
                (folder / f"{safe_name(label, 'version')}{suffix}.txt").write_text(
                    "\n".join(f"{key}: {value}" for key, value in strings), encoding="utf-8"
                )
            result["other"] += 1
        elif kind_id == 6:
            folder = root / "strings"
            folder.mkdir(parents=True, exist_ok=True)
            (folder / f"{safe_name(label, 'strings')}{suffix}.txt").write_text(
                "\n".join(parse_string_table(payload)), encoding="utf-8"
            )
            result["strings"] += 1
        elif kind_id == 10:
            folder = root / "rcdata"
            folder.mkdir(parents=True, exist_ok=True)
            extension, guessed = guess_extension(payload)
            (folder / f"{safe_name(label, 'rcdata')}{suffix}{extension}").write_bytes(payload)
            result["rcdata"] += 1
        else:
            folder = root / "other"
            folder.mkdir(parents=True, exist_ok=True)
            (folder / f"{safe_name(kind, 'type')}_{safe_name(label, 'item')}{suffix}.bin").write_bytes(payload)
            result["other"] += 1

    walk(0, [], 0)

    icon_dir = root / "icons"
    icon_dir.mkdir(parents=True, exist_ok=True)
    for name, entries in icon_groups:
        icon = build_ico(entries, icon_payloads)
        if icon:
            (icon_dir / f"{name}.ico").write_bytes(icon)
    if not icon_groups:
        for ident, payload in icon_payloads.items():
            (icon_dir / f"icon_{ident}.bin").write_bytes(payload)

    bitmap_dir = root / "bitmaps"
    bitmap_dir.mkdir(parents=True, exist_ok=True)
    for ident, payload in bitmap_payloads.items():
        bitmap = build_bmp(payload)
        if bitmap:
            (bitmap_dir / f"bitmap_{ident}.bmp").write_bytes(bitmap)
        else:
            (bitmap_dir / f"bitmap_{ident}.bin").write_bytes(payload)
    return result


def parse_group_icon(payload: bytes) -> list[dict]:
    if len(payload) < 6:
        return []
    count = u16(payload, 4)
    entries = []
    for index in range(count):
        offset = 6 + index * 14
        if offset + 14 > len(payload):
            break
        width, height, colors, reserved, planes, bits, size, ident = struct.unpack_from("<BBBBHHIH", payload, offset)
        entries.append(
            {
                "width": width,
                "height": height,
                "colors": colors,
                "planes": planes,
                "bits": bits,
                "size": size,
                "id": ident,
            }
        )
    return entries


def build_ico(entries: list[dict], payloads: dict[int, bytes]) -> bytes | None:
    usable = [entry for entry in entries if entry["id"] in payloads]
    if not usable:
        return None
    header = struct.pack("<HHH", 0, 1, len(usable))
    directory = b""
    images = b""
    offset = 6 + 16 * len(usable)
    for entry in usable:
        payload = payloads[entry["id"]]
        width = entry["width"] or 256
        height = entry["height"] or 256
        directory += struct.pack(
            "<BBBBHHII",
            0 if width >= 256 else width,
            0 if height >= 256 else height,
            entry["colors"],
            0,
            entry["planes"],
            entry["bits"],
            len(payload),
            offset,
        )
        images += payload
        offset += len(payload)
    return header + directory + images


def build_bmp(payload: bytes) -> bytes | None:
    if len(payload) < 40:
        return None
    header_size = u32(payload, 0)
    bits = u16(payload, 14)
    colors = u32(payload, 32)
    palette = colors if colors else (1 << bits if bits <= 8 else 0)
    pixel_offset = 14 + header_size + palette * 4
    file_size = 14 + len(payload)
    return b"BM" + struct.pack("<IHHI", file_size, 0, 0, pixel_offset) + payload


def parse_string_table(payload: bytes) -> list[str]:
    strings = []
    offset = 0
    while offset + 2 <= len(payload):
        length = u16(payload, offset)
        offset += 2
        raw = payload[offset : offset + length * 2]
        offset += length * 2
        if raw:
            strings.append(raw.decode("utf-16-le", "replace"))
    return strings


def parse_version_strings(payload: bytes) -> list[tuple[str, str]]:
    # VS_VERSIONINFO is a tree of length-prefixed UTF-16 nodes. A tolerant
    # scan is enough for a human-readable summary; the raw block is kept too.
    found: list[tuple[str, str]] = []
    for key in (
        "CompanyName",
        "FileDescription",
        "FileVersion",
        "InternalName",
        "LegalCopyright",
        "OriginalFilename",
        "ProductName",
        "ProductVersion",
    ):
        marker = key.encode("utf-16-le")
        index = payload.find(marker)
        if index < 0:
            continue
        start = index + len(marker)
        while start + 2 <= len(payload) and payload[start : start + 2] == b"\x00\x00":
            start += 2
        end = start
        while end + 2 <= len(payload) and payload[end : end + 2] != b"\x00\x00":
            end += 2
        value = payload[start:end].decode("utf-16-le", "replace").strip("\x00")
        if value:
            found.append((key, value))
    return found


def decode_text(payload: bytes) -> str:
    if payload[:2] in (b"\xff\xfe", b"\xfe\xff"):
        return payload.decode("utf-16", "replace")
    try:
        return payload.decode("utf-8")
    except UnicodeDecodeError:
        return payload.decode("utf-16-le", "replace")


# ------------------------------------------------------------------- detection


def detect_formats(data: bytes, pe: PE, target: Path) -> list[str]:
    formats = []
    lower = data[:2_000_000].lower()
    if pe.valid:
        if pe.directory(14)[0]:
            formats.append(".NET / CLR")
        if b"unityplayer" in lower or (target.parent / f"{target.stem}_Data").is_dir():
            formats.append("Unity")
        if b"electron" in lower or (target.parent / "resources" / "app.asar").exists():
            formats.append("Electron")
        if b"godot" in lower or (target.parent / f"{target.stem}.pck").exists():
            formats.append("Godot")
        if b"unreal" in lower or list(target.parent.glob("*.pak")):
            formats.append("Unreal Engine")
        if b"nullsoft" in lower:
            formats.append("NSIS installer")
        if b"inno setup" in lower:
            formats.append("Inno Setup installer")
        if b"upx" in lower:
            formats.append("UPX packer")
        if b"themida" in lower or b"winlicense" in lower:
            formats.append("Themida/WinLicense protector")
        if b"vmprotect" in lower:
            formats.append("VMProtect protector")
    if data[:4] == b"PK\x03\x04":
        formats.append("ZIP")
    if data[:4] == b"\x7fELF":
        formats.append("ELF")
    return sorted(set(formats))


def parse_imports(pe: PE) -> tuple[list[str], int]:
    rva, size = pe.directory(1)
    if not rva or not size:
        return ([], 0)
    offset = pe.rva_to_offset(rva)
    if offset is None:
        return ([], 0)
    names = []
    functions = 0
    cursor = offset
    while cursor + 20 <= len(pe.data):
        descriptor = pe.data[cursor : cursor + 20]
        if descriptor == b"\x00" * 20:
            break
        name_rva = u32(descriptor, 12)
        thunk_rva = u32(descriptor, 0) or u32(descriptor, 16)
        name = pe.read_rva(name_rva, 260).split(b"\0", 1)[0].decode("latin-1", "replace")
        if name:
            names.append(name)
        if thunk_rva:
            thunk_offset = pe.rva_to_offset(thunk_rva)
            if thunk_offset is not None:
                step = 8 if pe.optional_magic == 0x20B else 4
                index = 0
                while thunk_offset + index * step + step <= len(pe.data) and index < 4096:
                    value = u64(pe.data, thunk_offset + index * step) if step == 8 else u32(pe.data, thunk_offset + index * step)
                    if value == 0:
                        break
                    functions += 1
                    index += 1
        cursor += 20
    return (names, functions)


def parse_exports(pe: PE) -> list[str]:
    rva, size = pe.directory(0)
    if not rva or not size:
        return []
    offset = pe.rva_to_offset(rva)
    if offset is None or offset + 40 > len(pe.data):
        return []
    name_rva = u32(pe.data, offset + 12)
    count = u32(pe.data, offset + 24)
    names_rva = u32(pe.data, offset + 32)
    dll = pe.read_rva(name_rva, 260).split(b"\0", 1)[0].decode("latin-1", "replace")
    names = [dll] if dll else []
    names_offset = pe.rva_to_offset(names_rva)
    if names_offset is not None:
        for index in range(min(count, 5000)):
            entry = names_offset + index * 4
            if entry + 4 > len(pe.data):
                break
            item = pe.read_rva(u32(pe.data, entry), 260).split(b"\0", 1)[0].decode("latin-1", "replace")
            if item:
                names.append(item)
    return names


# --------------------------------------------------------------------- strings


def extract_strings(data: bytes, out: Path) -> dict:
    seen: set[str] = set()
    lines: list[str] = []

    def push(value: str, offset: int) -> None:
        if not value or value in seen:
            return
        seen.add(value)
        lines.append(f"{offset:08x}  {value}")

    for match in ASCII_RE.finditer(data):
        push(match.group().decode("latin-1", "replace"), match.start())
        if len(lines) >= MAX_TEXT:
            break
    if len(lines) < MAX_TEXT:
        for match in UTF16_RE.finditer(data):
            push(match.group().decode("utf-16-le", "replace").rstrip("\x00"), match.start())
            if len(lines) >= MAX_TEXT:
                break
    if len(lines) < MAX_TEXT:
        for match in UTF8_RE.finditer(data):
            raw = match.group()
            if all(byte < 0x80 for byte in raw):
                continue
            try:
                value = raw.decode("utf-8")
            except UnicodeDecodeError:
                continue
            push(value, match.start())
            if len(lines) >= MAX_TEXT:
                break
    text = "\n".join(lines)
    (out / "strings.txt").write_text(text + ("\n" if text else ""), encoding="utf-8")
    return {"count": len(lines), "bytes": len(text)}


# ---------------------------------------------------------------------- carving


MAGIC = [
    (b"\x89PNG\r\n\x1a\n", ".png", "PNG"),
    (b"\xff\xd8\xff", ".jpg", "JPEG"),
    (b"GIF87a", ".gif", "GIF"),
    (b"GIF89a", ".gif", "GIF"),
    (b"RIFF", ".riff", "RIFF"),
    (b"OggS", ".ogg", "OGG"),
    (b"ID3", ".mp3", "MP3"),
    (b"fLaC", ".flac", "FLAC"),
    (b"PK\x03\x04", ".zip", "ZIP"),
    (b"\x1f\x8b", ".gz", "GZIP"),
    (b"7z\xbc\xaf\x27\x1c", ".7z", "7Z"),
    (b"Rar!\x1a\x07", ".rar", "RAR"),
    (b"%PDF", ".pdf", "PDF"),
    (b"SQLite format 3\x00", ".sqlite", "SQLite"),
    (b"\x00\x00\x01\x00", ".ico", "ICO"),
    (b"BM", ".bmp", "BMP"),
]


def _jpeg_end(data: bytes, start: int) -> int | None:
    length = len(data)
    if start + 4 > length or data[start : start + 2] != b"\xff\xd8":
        return None
    pos = start + 2
    while pos + 1 < length:
        if data[pos] != 0xFF:
            return None
        while pos < length and data[pos] == 0xFF:
            pos += 1
        if pos >= length:
            return None
        marker = data[pos]
        pos += 1
        if marker in (0x00, 0xD8):
            return None
        if marker == 0xD9:
            return pos
        if marker == 0x01 or 0xD0 <= marker <= 0xD7:
            continue
        if pos + 2 > length:
            return None
        segment = u16(data, pos)
        if segment < 2 or pos + segment > length:
            return None
        if marker == 0xDA:
            pos += segment
            while pos + 1 < length:
                if data[pos] != 0xFF:
                    pos += 1
                    continue
                nxt = data[pos + 1]
                if nxt == 0x00 or 0xD0 <= nxt <= 0xD7:
                    pos += 2
                    continue
                break
            else:
                return None
            continue
        pos += segment
    return None


def _gif_end(data: bytes, start: int) -> int | None:
    length = len(data)
    if start + 13 > length or data[start : start + 6] not in (b"GIF87a", b"GIF89a"):
        return None
    width = u16(data, start + 6)
    height = u16(data, start + 8)
    if width == 0 or height == 0:
        return None
    packed = data[start + 10]
    pos = start + 13
    if packed & 0x80:
        pos += 3 * (2 ** ((packed & 0x07) + 1))
    while pos < length:
        block = data[pos]
        pos += 1
        if block == 0x3B:
            return pos
        if block == 0x21:
            if pos >= length:
                return None
            pos += 1
            while pos < length:
                size = data[pos]
                pos += 1
                if size == 0:
                    break
                pos += size
            else:
                return None
        elif block == 0x2C:
            if pos + 9 > length:
                return None
            packed = data[pos + 8]
            pos += 9
            if packed & 0x80:
                pos += 3 * (2 ** ((packed & 0x07) + 1))
            if pos >= length:
                return None
            pos += 1
            while pos < length:
                size = data[pos]
                pos += 1
                if size == 0:
                    break
                pos += size
            else:
                return None
        else:
            return None
    return None


def _ogg_end(data: bytes, start: int) -> int | None:
    length = len(data)
    pos = start
    pages = 0
    while pos + 27 <= length:
        if data[pos : pos + 4] != b"OggS" or data[pos + 4] != 0:
            return None
        segments = data[pos + 26]
        header = 27 + segments
        if pos + header > length:
            return None
        body = sum(data[pos + 27 : pos + header])
        pos += header + body
        pages += 1
        if pos + 4 <= length and data[pos : pos + 4] == b"OggS":
            continue
        return pos
    return None


def find_end(data: bytes, start: int, kind: str) -> int | None:
    length = len(data)
    if kind == "PNG":
        index = data.find(b"IEND", start)
        return index + 8 if index >= 0 else None
    if kind == "JPEG":
        return _jpeg_end(data, start)
    if kind == "GIF":
        return _gif_end(data, start)
    if kind == "OGG":
        return _ogg_end(data, start)
    if kind == "MP3" and start + 10 <= length:
        header = data[start : start + 10]
        if header[:3] != b"ID3" or header[3] not in (2, 3, 4):
            return None
        size = (
            ((header[6] & 0x7F) << 21)
            | ((header[7] & 0x7F) << 14)
            | ((header[8] & 0x7F) << 7)
            | (header[9] & 0x7F)
        )
        end = start + 10 + size
        return end if size > 0 and end <= length else None
    if kind == "BMP" and start + 18 <= length:
        if data[start : start + 2] != b"BM":
            return None
        size = u32(data, start + 2)
        if size < 26 or size > length - start:
            return None
        if u32(data, start + 14) not in (12, 40, 52, 56, 64, 108, 124):
            return None
        return start + size
    if kind == "RIFF" and start + 12 <= length:
        if data[start + 8 : start + 12] not in (b"WAVE", b"AVI ", b"WEBP", b"RMID"):
            return None
        size = u32(data, start + 4) + 8
        return start + size if 12 <= size <= length - start else None
    if kind == "ICO" and start + 6 <= length:
        count = u16(data, start + 4)
        if not 1 <= count <= 64:
            return None
        directory_end = start + 6 + count * 16
        if directory_end > length:
            return None
        end = directory_end
        for index in range(count):
            entry = start + 6 + index * 16
            colors = data[entry + 2]
            planes = u16(data, entry + 4)
            bits = u16(data, entry + 6)
            size = u32(data, entry + 8)
            offset = u32(data, entry + 12)
            if colors > 255 or planes not in (0, 1) or bits not in (0, 1, 4, 8, 24, 32):
                return None
            if size == 0 or size > 16 * 1024 * 1024:
                return None
            if offset < directory_end - start or offset + size > length - start:
                return None
            end = max(end, start + offset + size)
        return end
    if kind == "ZIP":
        index = data.find(b"PK\x05\x06", start)
        if index < 0 or index + 22 > length:
            return None
        comment = u16(data, index + 20)
        end = index + 22 + comment
        return end if end <= length else None
    if kind == "GZIP":
        try:
            stream = zlib.decompressobj(31)
            stream.decompress(data[start:], 64 * 1024 * 1024)
        except zlib.error:
            return None
        if not stream.eof:
            return None
        consumed = length - start - len(stream.unused_data)
        return start + consumed if consumed > 0 else None
    if kind == "7Z" and start + 32 <= length:
        next_offset = u64(data, start + 12)
        next_size = u64(data, start + 20)
        end = start + 32 + next_offset + next_size
        return end if end <= length else None
    if kind == "PDF":
        if not re.match(rb"%PDF-\d\.\d", data[start : start + 8]):
            return None
        index = data.find(b"%%EOF", start)
        if index < 0 or b"startxref" not in data[max(start, index - 8192) : index]:
            return None
        return index + 5
    if kind == "SQLite" and start + 100 <= length:
        page_size = u16(data, start + 16)
        if page_size == 1:
            page_size = 65536
        if page_size < 512 or page_size > 65536 or page_size & (page_size - 1):
            return None
        pages = u32(data, start + 28)
        if pages == 0:
            return None
        end = start + page_size * pages
        return end if end <= length else None
    return None


def carve(data: bytes, out: Path, report: Report, max_total: int) -> dict:
    folder = out / "carved"
    folder.mkdir(parents=True, exist_ok=True)
    found = []
    seen: set[str] = set()
    total = 0
    for signature, extension, kind in MAGIC:
        start = 0
        while True:
            index = data.find(signature, start)
            if index < 0:
                break
            start = index + len(signature)
            end = find_end(data, index, kind)
            if end is None or end <= index:
                continue
            if end - index > 256 * 1024 * 1024:
                continue
            payload = data[index:end]
            if len(payload) < 64:
                continue
            digest = sha256(payload)
            if digest in seen:
                continue
            seen.add(digest)
            total += len(payload)
            if total > max_total:
                report.warn(f"Извлечение вырезанных файлов остановлено на {human_size(max_total)}.")
                return {"count": len(found), "bytes": total, "items": found}
            name = f"{len(found):04d}_{kind.lower()}_{index:08x}{extension}"
            (folder / name).write_bytes(payload)
            found.append({"name": name, "size": len(payload), "offset": index})
    return {"count": len(found), "bytes": total, "items": found}


def guess_extension(payload: bytes) -> tuple[str, bool]:
    for signature, extension, _ in MAGIC:
        if payload.startswith(signature):
            return extension, True
    if payload[:2] in (b"\xff\xfe", b"\xfe\xff"):
        return ".txt", True
    if payload[:5] == b"<?xml":
        return ".xml", True
    if payload[:1] in (b"{", b"["):
        return ".json", True
    return ".bin", False


# ----------------------------------------------------------------------- ASAR


def parse_asar(path: Path, out: Path, report: Report, max_file: int) -> dict:
    result = {"files": 0, "extracted": 0, "skipped": 0, "index": 0, "unpacked": 0}
    try:
        data = read_file(path)
    except OSError as error:
        report.warn(f"Не удалось прочитать {path.name}: {error}")
        return result
    if len(data) < 16:
        return result

    header_json = None
    base = 0
    # Canonical Electron ASAR: 4-byte pickle size, 4-byte header-pickle
    # size, then a pickle whose payload starts with the JSON string length.
    # Some repackers drop the outer prefix, so try a few layouts.
    candidates = [(8, u32(data, 4)), (8, u32(data, 0)), (16, u32(data, 12))]
    for start, size in candidates:
        if size < 8 or start + size > len(data):
            continue
        payload = data[start : start + size]
        for offset in (8, 4, 0):
            if offset + 4 > len(payload):
                continue
            length = u32(payload, offset - 4) if offset >= 4 else len(payload) - offset
            if length <= 0 or offset + length > len(payload):
                continue
            raw = payload[offset : offset + length]
            if not raw.startswith(b"{"):
                continue
            try:
                parsed = json.loads(raw.decode("utf-8"))
            except (UnicodeDecodeError, json.JSONDecodeError):
                continue
            if isinstance(parsed, dict) and "files" in parsed:
                header_json = parsed
                base = start + size
                break
        if header_json is not None:
            break

    if header_json is None:
        # Last resort: find the JSON header itself and align the data base
        # to the next 4-byte boundary (the pickle payload is padded).
        marker = data.find(b'{"files"', 0, min(len(data), 8 * 1024 * 1024))
        if marker >= 0:
            chunk = data[marker : marker + 64 * 1024 * 1024].decode("utf-8", "ignore")
            try:
                parsed, end = json.JSONDecoder().raw_decode(chunk)
            except json.JSONDecodeError:
                parsed, end = None, 0
            if isinstance(parsed, dict) and "files" in parsed:
                header_json = parsed
                json_end = marker + len(chunk[:end].encode("utf-8", "ignore"))
                base = (json_end + 3) & ~3

    if header_json is None or base <= 0 or base >= len(data):
        report.warn("ASAR найден, но заголовок не разобран.")
        return result

    folder = out / "asar"
    folder.mkdir(parents=True, exist_ok=True)
    index_lines = []
    unpacked_root = path.parent / f"{path.name}.unpacked"
    missing_unpacked = 0

    def walk(node: dict, prefix: Path) -> None:
        nonlocal result, missing_unpacked
        files = node.get("files", {})
        if not isinstance(files, dict):
            return
        for name, entry in files.items():
            if not isinstance(entry, dict):
                continue
            rel = prefix / safe_name(name, "item")
            if "files" in entry:
                walk(entry, rel)
                continue
            if "link" in entry:
                index_lines.append(f"{rel.as_posix()}\t-> {entry.get('link')}")
                result["skipped"] += 1
                continue
            result["files"] += 1
            size = int(entry.get("size", 0) or 0)
            offset = int(entry.get("offset", 0) or 0)
            marker = "\tunpacked" if entry.get("unpacked") else ""
            index_lines.append(f"{rel.as_posix()}\t{size}{marker}")
            if max_file <= 0:
                result["skipped"] += 1
                continue
            if entry.get("unpacked"):
                source = unpacked_root / rel
                if not source.is_file():
                    missing_unpacked += 1
                    result["skipped"] += 1
                    continue
                if source.stat().st_size > max_file:
                    result["skipped"] += 1
                    continue
                target = folder / rel
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(source, target)
                result["unpacked"] += 1
                continue
            if size > max_file or offset < 0 or base + offset + size > len(data):
                result["skipped"] += 1
                continue
            target = folder / rel
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data[base + offset : base + offset + size])
            result["extracted"] += 1

    walk(header_json, Path())
    (folder / "_index.txt").write_text("\n".join(index_lines) + "\n", encoding="utf-8")
    result["index"] = len(index_lines)
    if missing_unpacked:
        report.warn(
            f"ASAR `{path.name}`: {missing_unpacked} файлов помечены unpacked, но папки `{unpacked_root.name}` рядом нет."
        )
    mode = f"лимит {human_size(max_file)} на файл" if max_file > 0 else "только индекс"
    report.add(
        f"- ASAR `{path.name}`: {result['files']} файлов, извлечено {result['extracted']}, "
        f"из .unpacked {result['unpacked']}, пропущено {result['skipped']} ({mode})."
    )
    return result


# ------------------------------------------------------------------------ PCK


def parse_pck(path: Path, out: Path, report: Report, max_file: int) -> dict:
    result = {"files": 0, "extracted": 0, "skipped": 0}
    try:
        data = read_file(path)
    except OSError as error:
        report.warn(f"Не удалось прочитать {path.name}: {error}")
        return result
    index = data.find(b"GDPC")
    if index < 0:
        report.warn(f"{path.name}: сигнатура Godot PCK не найдена.")
        return result
    try:
        version = u32(data, index + 4)
        cursor = index + 4 + 4 + 4 + 4 + 4 + 4  # version, major, minor, patch, flags
        file_base = u64(data, cursor)
        cursor += 8
        count = u32(data, cursor)
        cursor += 4
        folder = out / "pck"
        folder.mkdir(parents=True, exist_ok=True)
        for _ in range(min(count, 200_000)):
            length = u32(data, cursor)
            cursor += 4
            raw_path = data[cursor : cursor + length].split(b"\0", 1)[0]
            cursor += (length + 3) & ~3
            offset = u64(data, cursor)
            size = u64(data, cursor + 8)
            cursor += 16
            cursor += 16  # md5
            if version >= 2:
                cursor += 4  # flags
            result["files"] += 1
            if size > max_file:
                result["skipped"] += 1
                continue
            start = index + file_base + offset
            if start < 0 or start + size > len(data):
                result["skipped"] += 1
                continue
            rel = safe_rel(raw_path.decode("utf-8", "replace"))
            target = folder / rel
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data[start : start + size])
            result["extracted"] += 1
        report.add(f"- Godot PCK: {result['files']} файлов, извлечено {result['extracted']}, пропущено {result['skipped']}.")
    except (struct.error, IndexError) as error:
        report.warn(f"{path.name}: ошибка разбора PCK — {error}")
    return result


# -------------------------------------------------------------------- siblings


ASSET_EXTENSIONS = {
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".ico", ".svg",
    ".wav", ".mp3", ".ogg", ".flac", ".mp4", ".webm", ".ttf", ".otf",
    ".woff", ".woff2", ".json", ".xml", ".txt", ".csv", ".pak", ".pck",
    ".assets", ".bundle", ".asar", ".zip", ".7z", ".rar", ".dll",
}
ASSET_DIRS = {"resources", "assets", "static", "public", "streamingassets", "managed", "locales", "plugins"}
SKIP_DIRS = {"node_modules", ".git", "__pycache__", "cache", "caches", "temp", "tmp"}


def scan_siblings(target: Path, out: Path, report: Report, copy_limit: int, copy: bool) -> dict:
    folder = out / "sibling"
    folder.mkdir(parents=True, exist_ok=True)
    index_lines = []
    copied = 0
    skipped = 0
    root = target.parent
    candidates: list[Path] = []
    try:
        for child in root.iterdir():
            if child.name.startswith("."):
                continue
            if child.is_file() and child.suffix.lower() in ASSET_EXTENSIONS:
                candidates.append(child)
            elif child.is_dir() and child.name.lower() in ASSET_DIRS:
                candidates.append(child)
        for pattern in ("*_Data", "*.pak", "*.pck", "*.asar"):
            for child in root.glob(pattern):
                if child not in candidates:
                    candidates.append(child)
    except OSError as error:
        report.warn(f"Не удалось прочитать папку рядом с exe: {error}")
        return {"copied": 0, "skipped": 0, "index": 0}

    for item in candidates:
        if item.is_dir():
            for current, dirs, files in os.walk(item):
                dirs[:] = [name for name in dirs if name.lower() not in SKIP_DIRS]
                for name in files:
                    file_path = Path(current) / name
                    if file_path.suffix.lower() not in ASSET_EXTENSIONS:
                        continue
                    rel = file_path.relative_to(root)
                    try:
                        size = file_path.stat().st_size
                    except OSError:
                        continue
                    index_lines.append(f"{rel.as_posix()}\t{size}")
                    if copy and size <= copy_limit:
                        target_path = folder / rel
                        target_path.parent.mkdir(parents=True, exist_ok=True)
                        try:
                            shutil.copy2(file_path, target_path)
                            copied += 1
                        except OSError:
                            skipped += 1
                    else:
                        skipped += 1
        else:
            rel = item.relative_to(root)
            try:
                size = item.stat().st_size
            except OSError:
                continue
            index_lines.append(f"{rel.as_posix()}\t{size}")
            if copy and size <= copy_limit:
                target_path = folder / rel
                target_path.parent.mkdir(parents=True, exist_ok=True)
                try:
                    shutil.copy2(item, target_path)
                    copied += 1
                except OSError:
                    skipped += 1
            else:
                skipped += 1
    (out / "sibling-index.txt").write_text("\n".join(index_lines) + "\n", encoding="utf-8")
    report.add(f"- Рядом с exe: {len(index_lines)} файлов, скопировано {copied}, пропущено {skipped} (лимит {human_size(copy_limit)} на файл).")
    return {"copied": copied, "skipped": skipped, "index": len(index_lines)}


# ---------------------------------------------------------------------- report


def main() -> int:
    parser = argparse.ArgumentParser(description="FatRacoon exe asset extractor")
    parser.add_argument("target", help="exe/dll/asar/pck or a folder")
    parser.add_argument("--out", help="output folder")
    parser.add_argument("--max-file-mb", type=int, default=64, help="max size of one extracted file")
    parser.add_argument("--max-carve-mb", type=int, default=512, help="max total carved data")
    parser.add_argument("--copy-limit-mb", type=int, default=16, help="max size of one copied sibling file")
    parser.add_argument("--no-siblings", action="store_true", help="do not scan the folder next to the exe")
    parser.add_argument("--asar-index-only", action="store_true", help="parse ASAR index without extracting files")
    parser.add_argument("--ildasm", action="store_true", help="run ildasm for .NET assemblies when available")
    parser.add_argument("--json", action="store_true", help="also write summary.json")
    args = parser.parse_args()

    target = Path(args.target).expanduser().resolve()
    if not target.exists():
        print(f"Нет такого файла или папки: {target}", file=sys.stderr)
        return 2

    if target.is_dir():
        candidates = sorted(
            [path for path in target.iterdir() if path.is_file() and path.suffix.lower() in (".exe", ".dll", ".asar", ".pck")],
            key=lambda path: path.stat().st_size,
            reverse=True,
        )
        if not candidates:
            print(f"В папке нет exe/dll/asar/pck: {target}", file=sys.stderr)
            return 2
        target = candidates[0]

    out = Path(args.out).expanduser().resolve() if args.out else target.parent / "extracted" / safe_name(target.stem)
    try:
        out.mkdir(parents=True, exist_ok=True)
    except OSError as error:
        print(f"Не удалось создать папку результата {out}: {error}", file=sys.stderr)
        return 2
    report = Report(target, out)
    started = time.time()
    try:
        data = read_file(target)
    except OSError as error:
        print(f"Не удалось прочитать {target}: {error}", file=sys.stderr)
        return 2
    pe = PE(data)
    formats = detect_formats(data, pe, target)
    max_file = args.max_file_mb * 1024 * 1024

    report.add(f"# Разбор: {target.name}")
    report.add("")
    report.add(f"- Путь: `{target}`")
    report.add(f"- Размер: {human_size(len(data))}")
    report.add(f"- SHA-256: `{sha256(data)}`")
    report.add(f"- Формат: {', '.join(formats) if formats else 'не определён'}")
    report.add(f"- Папка результата: `{out}`")

    if pe.valid:
        report.heading("PE")
        machine = {0x14C: "x86", 0x8664: "x64", 0xAA64: "ARM64", 0x1C0: "ARM"}.get(pe.machine, hex(pe.machine))
        report.add(f"- Машина: {machine}")
        report.add(f"- Подсистема: {pe.subsystem}")
        report.add(f"- Секций: {len(pe.sections)}")
        report.add(f"- Точка входа RVA: 0x{pe.entry_point:x}")
        sections = out / "pe"
        sections.mkdir(exist_ok=True)
        (sections / "sections.txt").write_text(
            "\n".join(
                f"{section['name']}\tVA=0x{section['virtual_address']:x}\tVSize=0x{section['virtual_size']:x}\tRaw=0x{section['raw_pointer']:x}/{human_size(section['raw_size'])}"
                for section in pe.sections
            )
            + "\n",
            encoding="utf-8",
        )
        imports, functions = parse_imports(pe)
        exports = parse_exports(pe)
        (sections / "imports.txt").write_text("\n".join(imports) + "\n", encoding="utf-8")
        (sections / "exports.txt").write_text("\n".join(exports) + "\n", encoding="utf-8")
        report.add(f"- Импортов: {len(imports)} библиотек, {functions} функций")
        report.add(f"- Экспортов: {len(exports)}")
        if pe.directory(14)[0]:
            report.add("- Обнаружен .NET/CLR. Ресурсы CLR извлекаются отдельно; для IL используйте `--ildasm`.")

    report.heading("Ресурсы PE")
    resources = parse_resources(pe, out, report) if pe.valid else {}
    if resources:
        report.add(f"- Иконки: {resources.get('icons', 0)}")
        report.add(f"- Bitmap: {resources.get('bitmaps', 0)}")
        report.add(f"- Манифесты: {resources.get('manifests', 0)}")
        report.add(f"- RCDATA: {resources.get('rcdata', 0)}")
        report.add(f"- Строковые таблицы: {resources.get('strings', 0)}")
        report.add(f"- Прочее: {resources.get('other', 0)}")
    else:
        report.add("- PE-ресурсы не найдены.")

    report.heading("Строки")
    strings = extract_strings(data, out)
    report.add(f"- Извлечено {strings['count']} строк → `strings.txt`")

    report.heading("Вырезанные файлы")
    carved = carve(data, out, report, args.max_carve_mb * 1024 * 1024)
    report.add(f"- Найдено {carved['count']} файлов ({human_size(carved['bytes'])}) → `carved/`")
    if carved["items"]:
        for item in carved["items"][:20]:
            report.add(f"  - `{item['name']}` — {human_size(item['size'])} @ 0x{item['offset']:x}")

    report.heading("Архивы и ассеты рядом")
    asar_files = []
    pck_files = []
    for candidate in [target.parent / "resources" / "app.asar", target.parent / "app.asar"]:
        if candidate.exists() and candidate not in asar_files:
            asar_files.append(candidate)
    pck_files.extend(target.parent.glob("*.pck"))
    for candidate in asar_files:
        parse_asar(candidate, out, report, 0 if args.asar_index_only else max_file)
    for candidate in pck_files:
        parse_pck(candidate, out, report, max_file)
    if not asar_files and not pck_files:
        report.add("- ASAR/PCK не найдены.")

    if not args.no_siblings:
        scan_siblings(target, out, report, args.copy_limit_mb * 1024 * 1024, True)

    report.heading("Что дальше")
    if any("Unity" in item for item in formats):
        report.add("- Unity: рядом лежит папка `*_Data`. Скрипт собрал индекс и небольшие файлы. Глубокий разбор текстур/мешей требует отдельного Unity-парсера; скажи, если нужно — сделаю загрузку только по твоему разрешению.")
    if any("Unreal" in item for item in formats):
        report.add("- Unreal: `.pak` проиндексирован. Для распаковки нужен парсер Pak (часто с AES-ключом); могу добавить по запросу.")
    if any(".NET" in item for item in formats):
        report.add("- .NET: для IL можно запустить `--ildasm`, если установлен `ildasm.exe`. Ассеты CLR лежат в ресурсах сборки.")
    if any("installer" in item for item in formats):
        report.add("- Это инсталлятор. Его содержимое часто распаковывается 7-Zip/InnoExtract; скрипт не запускает установщик.")
    report.add("- Если нужен конкретный тип (только картинки, только звук, только код), скажи — отфильтрую выход.")
    report.add(f"- Время разбора: {time.time() - started:.1f} с.")

    report.write()
    if args.json:
        (out / "summary.json").write_text(
            json.dumps(
                {
                    "target": str(target),
                    "out": str(out),
                    "formats": formats,
                    "resources": resources,
                    "strings": strings,
                    "carved": {"count": carved["count"], "bytes": carved["bytes"]},
                },
                ensure_ascii=False,
                indent=2,
            ),
            encoding="utf-8",
        )
    print(f"Готово: {out}")
    print(f"Отчёт: {out / 'report.md'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
