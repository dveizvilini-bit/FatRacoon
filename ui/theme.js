(function () {
  'use strict';

  const boot = window.__YAGODKA__;
  if (!boot) return;
  const hostName = location.hostname;
  const local =
    hostName === '127.0.0.1' ||
    hostName === 'localhost' ||
    hostName === '[::1]' ||
    hostName === '::1';
  if (!local) return;
  if (window.__yagodkaThemeMounted) return;
  window.__yagodkaThemeMounted = true;

  const DEFAULTS = {
    wallpaper: 'berry',
    preset: 'berry',
    palette: 'berry',
    dim: 44,
    wallpaperBlur: 0,
    grain: 12,
    glass: true,
    desktopGlass: false,
    blur: 28,
    opacity: 52,
    border: 14,
    radius: 16,
    accent: '#e8476f',
    accentOn: true,
    animations: true,
    typingAnim: true,
    intro: true,
    introSound: false,
    videoSound: false,
    sound: true,
    soundVolume: 60,
    autoFree: true,
    autoContinue: false,
    live: {
      enabled: false,
      recipe: 'juice',
      speed: 55,
      intensity: 60,
      cursor: true,
      grain: 18
    },
    hud: {
      enabled: false,
      x: 78,
      y: 86,
      showReset: true,
      showSpent: true
    },
    colors: {
      surface: '#1b0e15',
      chrome: '#120a10',
      panel: '#291721',
      input: '#160b11',
      code: '#0e070b',
      text: '#f7eef2',
      muted: '#bda6b0',
      border: '#ffffff',
      danger: '#ff6b81',
      success: '#5ddba6',
      warning: '#ffc46b'
    }
  };

  const PRESETS = {
    berry: {
      name: 'Ягода',
      css: "radial-gradient(ellipse 82% 72% at 10% 4%, #b3134a 0%, rgba(179,19,74,0) 58%), radial-gradient(ellipse 66% 76% at 88% 16%, #f04b73 0%, rgba(240,75,115,0) 55%), radial-gradient(ellipse 96% 74% at 50% 112%, #5c0a2a 0%, rgba(92,10,42,0) 66%), linear-gradient(150deg, #1c0811 0%, #200a14 46%, #10040a 100%)"
    },
    sunset: {
      name: 'Закат',
      css: "radial-gradient(ellipse 76% 70% at 12% 12%, #ff8a3d 0%, rgba(255,138,61,0) 58%), radial-gradient(ellipse 70% 74% at 88% 22%, #f0546f 0%, rgba(240,84,111,0) 56%), radial-gradient(ellipse 100% 76% at 50% 110%, #7a2e63 0%, rgba(122,46,99,0) 64%), linear-gradient(160deg, #1d0f18 0%, #170c14 52%, #120810 100%)"
    },
    ocean: {
      name: 'Океан',
      css: "radial-gradient(ellipse 82% 74% at 14% 8%, #22d3ee 0%, rgba(34,211,238,0) 56%), radial-gradient(ellipse 72% 78% at 86% 20%, #2563eb 0%, rgba(37,99,235,0) 58%), radial-gradient(ellipse 96% 76% at 50% 110%, #0f766e 0%, rgba(15,118,110,0) 64%), linear-gradient(145deg, #04121c 0%, #051826 52%, #06141f 100%)"
    },
    forest: {
      name: 'Лес',
      css: "radial-gradient(ellipse 78% 70% at 12% 10%, #34d399 0%, rgba(52,211,153,0) 56%), radial-gradient(ellipse 66% 74% at 88% 18%, #84cc16 0%, rgba(132,204,22,0) 54%), radial-gradient(ellipse 94% 76% at 46% 112%, #0d9488 0%, rgba(13,148,136,0) 62%), linear-gradient(150deg, #07130f 0%, #0a1a12 52%, #07110d 100%)"
    },
    graphite: {
      name: 'Графит',
      css: "radial-gradient(ellipse 70% 58% at 16% 0%, rgba(148,163,184,0.42) 0%, rgba(148,163,184,0) 62%), radial-gradient(ellipse 58% 52% at 86% 14%, rgba(100,116,139,0.3) 0%, rgba(100,116,139,0) 58%), radial-gradient(ellipse 90% 70% at 50% 110%, rgba(51,65,85,0.5) 0%, rgba(51,65,85,0) 66%), linear-gradient(150deg, #0b0d11 0%, #101319 48%, #080a0e 100%)"
    },
    cream: {
      name: 'Крем',
      css: "radial-gradient(ellipse 74% 64% at 8% 0%, #f8ddc8 0%, rgba(248,221,200,0) 62%), radial-gradient(ellipse 62% 66% at 92% 12%, #eec3ab 0%, rgba(238,195,171,0) 58%), radial-gradient(ellipse 92% 70% at 50% 110%, #d8a68c 0%, rgba(216,166,140,0) 68%), linear-gradient(160deg, #fbf5ed 0%, #f3e8dc 54%, #eadbcc 100%)"
    },
    rose: {
      name: 'Роза',
      css: "radial-gradient(ellipse 76% 70% at 12% 10%, #fb7185 0%, rgba(251,113,133,0) 56%), radial-gradient(ellipse 68% 76% at 88% 16%, #c084fc 0%, rgba(192,132,252,0) 56%), radial-gradient(ellipse 96% 74% at 50% 110%, #6d28d9 0%, rgba(109,40,217,0) 64%), linear-gradient(150deg, #180b14 0%, #150a18 52%, #0f0814 100%)"
    },
    aurora: {
      name: 'Ирис',
      css: "radial-gradient(ellipse 82% 72% at 10% 6%, #5b5bff 0%, rgba(91,91,255,0) 58%), radial-gradient(ellipse 68% 76% at 90% 14%, #0ea5b7 0%, rgba(14,165,183,0) 56%), radial-gradient(ellipse 92% 72% at 52% 108%, #d946ef 0%, rgba(217,70,239,0) 62%), linear-gradient(135deg, #090c1b 0%, #0c1124 48%, #151034 100%)"
    }
  };

  const PALETTES = [
    {
      id: 'berry',
      name: 'Ягода',
      accent: '#e8476f',
      colors: {
        surface: '#1b0e15',
        chrome: '#120a10',
        text: '#f7eef2',
        muted: '#bda6b0',
        border: '#ffffff'
      }
    },
    {
      id: 'noir',
      name: 'Ночь',
      accent: '#8fb9ff',
      colors: {
        surface: '#0d1015',
        chrome: '#080b0f',
        text: '#eef2f8',
        muted: '#9aa6b6',
        border: '#dfe9ff'
      }
    },
    {
      id: 'cream',
      name: 'Крем',
      accent: '#c2185b',
      colors: {
        surface: '#f6f0e8',
        chrome: '#e9ded1',
        text: '#2a1e23',
        muted: '#7c6a72',
        border: '#3b2a31'
      }
    },
    {
      id: 'moss',
      name: 'Мох',
      accent: '#8fd19e',
      colors: {
        surface: '#101712',
        chrome: '#0a100c',
        text: '#edf4ee',
        muted: '#9db3a3',
        border: '#d9f0df'
      }
    },
    {
      id: 'ocean',
      name: 'Океан',
      accent: '#55c7e8',
      colors: {
        surface: '#0a141b',
        chrome: '#061017',
        text: '#e9f4f9',
        muted: '#93adba',
        border: '#d4f1fb'
      }
    },
    {
      id: 'sand',
      name: 'Песок',
      accent: '#e2a05e',
      colors: {
        surface: '#1a1510',
        chrome: '#120e0a',
        text: '#f7f0e5',
        muted: '#c2ad91',
        border: '#fff2dd'
      }
    }
  ];

  const ACCENTS = [
    { name: 'Малина', value: '#e8476f' },
    { name: 'Фуксия', value: '#f25c9e' },
    { name: 'Терракота', value: '#e2845f' },
    { name: 'Янтарь', value: '#ffc46b' },
    { name: 'Мята', value: '#6fe3a8' },
    { name: 'Лазурь', value: '#5cc8ff' },
    { name: 'Сирень', value: '#c39bff' },
    { name: 'Жемчуг', value: '#e7e9ee' }
  ];

  const ACCENT_VARS = [
    '--v2-blue-300',
    '--v2-blue-400',
    '--v2-blue-500',
    '--v2-blue-600',
    '--v2-blue-700',
    '--v2-text-text-accent',
    '--v2-text-text-accent-hover',
    '--v2-text-text-code-accent',
    '--v2-icon-icon-accent',
    '--v2-icon-icon-accent-hover',
    '--v2-border-border-focus',
    '--v2-background-bg-accent',
    '--v2-state-bg-info',
    '--v2-state-fg-info',
    '--v2-state-border-info'
  ];

  const COLOR_KEYS = [
    'surface',
    'chrome',
    'panel',
    'input',
    'code',
    'text',
    'muted',
    'border',
    'danger',
    'success',
    'warning'
  ];

  const CHAT_EMOJIS = [
    '🍓', '🔥', '⭐', '💬', '🧠', '🛠️', '🎨', '📦',
    '🐛', '🚀', '❤️', '✨', '📝', '🎮', '🌙', '☀️',
    '🧪', '📚', '💡', '🧩'
  ];

  const LIVE_RECIPES = {
    juice: {
      name: 'Сок',
      note: 'Крупные ягодные пятна медленно плывут под стеклом.',
      glows: 7,
      dots: 0
    },
    dusk: {
      name: 'Сумрак',
      note: 'Тихая дымка и редкие светлячки в глубине фона.',
      glows: 4,
      dots: 76
    },
    berry: {
      name: 'Малина',
      note: 'Боке-ягоды поднимаются вверх и слегка дрожат.',
      glows: 2,
      dots: 34
    }
  };

  const MARKET_THEMES = [
    {
      id: 'berry',
      name: 'Ягода',
      author: 'dveizvlini',
      note: 'Малиновое стекло и мягкие ягодные тени.',
      appearance: {
        palette: 'berry',
        wallpaper: 'berry',
        accent: '#e8476f',
        glass: true,
        blur: 28,
        opacity: 52,
        border: 14,
        radius: 16,
        dim: 44,
        grain: 12
      }
    },
    {
      id: 'midnight',
      name: 'Полночь',
      author: 'dveizvlini',
      note: 'Холодный графит для долгих сессий.',
      appearance: {
        palette: 'noir',
        wallpaper: 'graphite',
        accent: '#8fb9ff',
        glass: true,
        blur: 24,
        opacity: 48,
        border: 12,
        radius: 12,
        dim: 52,
        grain: 8
      }
    },
    {
      id: 'cream',
      name: 'Крем',
      author: 'dveizvlini',
      note: 'Светлая бумажная тема с тёплым акцентом.',
      appearance: {
        palette: 'cream',
        wallpaper: 'cream',
        accent: '#c2185b',
        glass: false,
        blur: 0,
        opacity: 92,
        border: 18,
        radius: 14,
        dim: 6,
        grain: 10
      }
    },
    {
      id: 'moss',
      name: 'Мох',
      author: 'dveizvlini',
      note: 'Лесной шалфей и спокойный зелёный свет.',
      appearance: {
        palette: 'moss',
        wallpaper: 'forest',
        accent: '#8fd19e',
        glass: true,
        blur: 26,
        opacity: 50,
        border: 14,
        radius: 18,
        dim: 46,
        grain: 14
      }
    },
    {
      id: 'deep',
      name: 'Глубина',
      author: 'dveizvlini',
      note: 'Океанская синева и бирюзовый акцент.',
      appearance: {
        palette: 'ocean',
        wallpaper: 'ocean',
        accent: '#55c7e8',
        glass: true,
        blur: 30,
        opacity: 54,
        border: 16,
        radius: 16,
        dim: 40,
        grain: 10
      }
    },
    {
      id: 'sand',
      name: 'Песок',
      author: 'dveizvlini',
      note: 'Тёплый закат, терракота и мягкое золото.',
      appearance: {
        palette: 'sand',
        wallpaper: 'sunset',
        accent: '#e2a05e',
        glass: true,
        blur: 22,
        opacity: 56,
        border: 12,
        radius: 14,
        dim: 38,
        grain: 16
      }
    },
    {
      id: 'neon',
      name: 'Неон',
      author: 'dveizvlini',
      note: 'Ирис, лазурь и максимальное свечение.',
      appearance: {
        palette: 'noir',
        wallpaper: 'aurora',
        accent: '#5cc8ff',
        glass: true,
        blur: 34,
        opacity: 58,
        border: 22,
        radius: 20,
        dim: 30,
        grain: 6
      }
    },
    {
      id: 'rose',
      name: 'Роза',
      author: 'dveizvlini',
      note: 'Пудровый розовый с сиреневым подтоном.',
      appearance: {
        palette: 'berry',
        wallpaper: 'rose',
        accent: '#f25c9e',
        glass: true,
        blur: 26,
        opacity: 52,
        border: 16,
        radius: 18,
        dim: 42,
        grain: 12
      }
    },
    {
      id: 'sakura',
      name: 'Сакура',
      author: 'dveizvlini',
      note: 'Нежный розовый туман и медленные лепестки под стеклом.',
      appearance: {
        palette: 'berry',
        wallpaper: 'rose',
        accent: '#ff9ec4',
        glass: true,
        blur: 30,
        opacity: 50,
        border: 14,
        radius: 19,
        dim: 38,
        grain: 10,
        live: {
          enabled: true,
          recipe: 'berry',
          speed: 42,
          intensity: 52,
          cursor: true,
          grain: 12
        }
      }
    },
    {
      id: 'nord',
      name: 'Норд',
      author: 'dveizvlini',
      note: 'Сдержанный северный графит с ледяным бирюзовым светом.',
      appearance: {
        palette: 'noir',
        wallpaper: 'graphite',
        accent: '#9ccfd8',
        glass: true,
        blur: 24,
        opacity: 46,
        border: 12,
        radius: 12,
        dim: 50,
        grain: 9
      }
    },
    {
      id: 'lavender',
      name: 'Лаванда',
      author: 'dveizvlini',
      note: 'Сиреневая дымка и спокойные светлячки в глубине.',
      appearance: {
        palette: 'noir',
        wallpaper: 'aurora',
        accent: '#c39bff',
        glass: true,
        blur: 32,
        opacity: 54,
        border: 18,
        radius: 18,
        dim: 36,
        grain: 12,
        live: {
          enabled: true,
          recipe: 'dusk',
          speed: 50,
          intensity: 62,
          cursor: true,
          grain: 16
        }
      }
    },
    {
      id: 'honey',
      name: 'Мёд',
      author: 'dveizvlini',
      note: 'Тёплый янтарь, закат и мягкие медовые блики.',
      appearance: {
        palette: 'sand',
        wallpaper: 'sunset',
        accent: '#ffc46b',
        glass: true,
        blur: 24,
        opacity: 52,
        border: 14,
        radius: 16,
        dim: 34,
        grain: 15
      }
    },
    {
      id: 'mint',
      name: 'Мята',
      author: 'dveizvlini',
      note: 'Прохладная зелень, лесной свет и чистое стекло.',
      appearance: {
        palette: 'moss',
        wallpaper: 'forest',
        accent: '#6fe3a8',
        glass: true,
        blur: 26,
        opacity: 48,
        border: 14,
        radius: 17,
        dim: 42,
        grain: 13
      }
    },
    {
      id: 'paper',
      name: 'Бумага',
      author: 'dveizvlini',
      note: 'Тёплая светлая бумага для дневной работы.',
      appearance: {
        palette: 'cream',
        wallpaper: 'cream',
        accent: '#8a5d05',
        glass: false,
        blur: 0,
        opacity: 94,
        border: 20,
        radius: 13,
        dim: 4,
        grain: 8
      }
    },
    {
      id: 'nocturne',
      name: 'Ноктюрн',
      author: 'dveizvlini',
      note: 'Ночной океан, синий свет и тихие светлячки.',
      appearance: {
        palette: 'noir',
        wallpaper: 'ocean',
        accent: '#7aa7ff',
        glass: true,
        blur: 30,
        opacity: 52,
        border: 15,
        radius: 16,
        dim: 44,
        grain: 11,
        live: {
          enabled: true,
          recipe: 'dusk',
          speed: 38,
          intensity: 48,
          cursor: false,
          grain: 14
        }
      }
    },
    {
      id: 'punch',
      name: 'Пунш',
      author: 'dveizvlini',
      note: 'Плотный малиновый сок и крупные ягодные пятна.',
      appearance: {
        palette: 'berry',
        wallpaper: 'berry',
        accent: '#ff4f7b',
        glass: true,
        blur: 28,
        opacity: 56,
        border: 16,
        radius: 18,
        dim: 38,
        grain: 12,
        live: {
          enabled: true,
          recipe: 'juice',
          speed: 62,
          intensity: 72,
          cursor: true,
          grain: 18
        }
      }
    }
  ];

  const OPEN_SKILLS = [
    {
      id: 'code-review',
      name: 'Ревью кода',
      tag: 'Разработка',
      description: 'Проверяет изменения на баги, риски и пропущенные тесты.',
      content: [
        '---',
        'name: "Ревью кода"',
        'description: "Проверяет изменения на баги, риски и пропущенные тесты."',
        '---',
        '',
        '# Ревью кода',
        '',
        'Когда пользователь просит проверить код или изменения:',
        '',
        '1. Сначала прочитай diff и связанные файлы. Не угадывай поведение по названиям.',
        '2. Ищи реальные риски: ошибки логики, гонки, утечки, потерю данных, небезопасный ввод.',
        '3. Отделяй блокеры от замечаний и стиля. Не раздувай отчёт мелочами.',
        '4. Для каждой находки укажи файл и строку, объясни сценарий поломки и предложи минимальное исправление.',
        '5. Проверь, покрыт ли новый путь тестом. Если нет — предложи конкретный тест.',
        '6. В конце дай короткий вердикт: можно ли принимать изменения.'
      ].join('\n')
    },
    {
      id: 'task-plan',
      name: 'Планировщик',
      tag: 'Продуктивность',
      description: 'Делит большую задачу на проверяемые шаги и ведёт по плану.',
      content: [
        '---',
        'name: "Планировщик"',
        'description: "Делит большую задачу на проверяемые шаги и ведёт по плану."',
        '---',
        '',
        '# Планировщик',
        '',
        'Перед началом большой задачи:',
        '',
        '1. Сформулируй результат одной фразой: что должно работать в конце.',
        '2. Разбей работу на шаги, которые можно проверить отдельно. Каждый шаг — одно изменение и одна проверка.',
        '3. Отметь зависимости и риски. Если данных не хватает, задай не больше трёх вопросов.',
        '4. Начни с самого короткого пути к рабочему результату, затем улучшай.',
        '5. После каждого шага сообщай, что изменено и как это проверено.',
        '6. Не расширяй область задачи без согласия пользователя.'
      ].join('\n')
    },
    {
      id: 'copy-polish',
      name: 'Редактор текста',
      tag: 'Текст',
      description: 'Убирает канцелярит, повторы и делает текст понятнее.',
      content: [
        '---',
        'name: "Редактор текста"',
        'description: "Убирает канцелярит, повторы и делает текст понятнее."',
        '---',
        '',
        '# Редактор текста',
        '',
        'Когда просят улучшить текст:',
        '',
        '1. Сохрани смысл и факты. Не добавляй обещаний, которых не было.',
        '2. Убери канцелярит, лишние вводные слова и повторы.',
        '3. Сделай предложения короче, а глаголы сильнее существительных.',
        '4. Сохрани тон автора: деловой, дружеский или нейтральный.',
        '5. Покажи сначала готовый вариант, затем коротко перечисли главные правки.',
        '6. Если текст интерфейсный, проверь единообразие терминов и кнопок.'
      ].join('\n')
    },
    {
      id: 'git-helper',
      name: 'Git-помощник',
      tag: 'Разработка',
      description: 'Помогает с коммитами, конфликтами и историей без потери работы.',
      content: [
        '---',
        'name: "Git-помощник"',
        'description: "Помогает с коммитами, конфликтами и историей без потери работы."',
        '---',
        '',
        '# Git-помощник',
        '',
        'Правила работы с Git:',
        '',
        '1. Перед рискованными командами проверь `git status` и текущую ветку.',
        '2. Никогда не удаляй чужие изменения и не делай `reset --hard` без явного согласия.',
        '3. Для коммита сначала покажи список файлов и короткое сообщение в формате `type(scope): summary`.',
        '4. Конфликт разбирай по смыслу: объясни обе стороны и предложи итоговый вариант.',
        '5. После операции покажи результат `git status` и следующий безопасный шаг.'
      ].join('\n')
    },
    {
      id: 'ui-review',
      name: 'Дизайн-ревью',
      tag: 'Дизайн',
      description: 'Ищет слабые места интерфейса: иерархию, контраст, состояния.',
      content: [
        '---',
        'name: "Дизайн-ревью"',
        'description: "Ищет слабые места интерфейса: иерархию, контраст, состояния."',
        '---',
        '',
        '# Дизайн-ревью',
        '',
        'Когда просят оценить интерфейс:',
        '',
        '1. Начни с задачи пользователя и главного действия на экране.',
        '2. Проверь иерархию: что видно первым, что отвлекает, где не хватает воздуха.',
        '3. Проверь состояния: загрузка, пусто, ошибка, успех, недоступно.',
        '4. Проверь контраст текста и размеры интерактивных зон.',
        '5. Дай не больше пяти приоритетных замечаний, каждое с конкретным исправлением.',
        '6. Отдели вкусовщину от проблем, которые мешают пользователю.'
      ].join('\n')
    },
    {
      id: 'safe-refactor',
      name: 'Безопасный рефакторинг',
      tag: 'Разработка',
      description: 'Меняет код маленькими шагами, сохраняя поведение и тесты.',
      content: [
        '---',
        'name: "Безопасный рефакторинг"',
        'description: "Меняет код маленькими шагами, сохраняя поведение и тесты."',
        '---',
        '',
        '# Безопасный рефакторинг',
        '',
        '1. Сначала зафиксируй текущее поведение: найди тесты и точки входа.',
        '2. Делай одно логическое изменение за шаг, не смешивай рефакторинг с новой функцией.',
        '3. Сохраняй публичные имена и форматы данных, если задача не разрешает их менять.',
        '4. После каждого шага запускай самую узкую подходящую проверку.',
        '5. Если тестов нет, сначала добавь тест, фиксирующий текущее поведение, и только потом меняй код.',
        '6. В конце покажи, что осталось затронуто, и перечисли выполненные проверки.'
      ].join('\n')
    }
  ];

  const root = document.documentElement;
  root.setAttribute('data-yagodka', 'on');

  let state = normalize(boot.settings && boot.settings.appearance);
  // The shell bakes this snapshot in when the window is created. A full page
  // reload (pinned chat, limit restart) can therefore see switches the user
  // has already turned off. Keep the snapshot for the first paint only and
  // leave every behavioural switch off until the shell sends current settings.
  let settingsReady = false;
  state.autoContinue = false;
  state.desktopGlass = false;
  state.autoFree = false;
  state.live.enabled = false;
  state.hud.enabled = false;
  state.intro = false;
  state.introSound = false;
  state.videoSound = false;
  state.sound = false;
  let full = boot.settings && typeof boot.settings === 'object' ? boot.settings : {};
  let photo = typeof boot.wallpaper === 'string' && boot.wallpaper ? boot.wallpaper : null;
  let wallpaperVideo =
    typeof boot.wallpaperVideo === 'string' && boot.wallpaperVideo ? boot.wallpaperVideo : null;
  let introVideo =
    typeof boot.introVideo === 'string' && boot.introVideo ? boot.introVideo : null;
  // OpenCode's CSP allows media only from 'self' and data:, so a custom-scheme
  // video URL has to be fetched and converted before a <video> may play it.
  let wallpaperVideoData = null;
  let introVideoData = null;
  let wallpaperVideoPromise = null;
  let introVideoPromise = null;
  let customSounds = boot.sounds && typeof boot.sounds === 'object' ? boot.sounds : {};
  let modelAliases = sanitizeAliases(full && full.modelAliases);
  let aliasModelOptions = [];
  let stealthModels = [];
  const soundBufferCache = new Map();
  if (state.wallpaper === 'photo' && !photo) {
    state.wallpaper = PRESETS[state.preset] ? state.preset : DEFAULTS.preset;
  }
  if (state.wallpaper === 'video' && !wallpaperVideo) {
    state.wallpaper = PRESETS[state.preset] ? state.preset : DEFAULTS.preset;
  }

  let uiHost = null;
  let shadow = null;
  let els = null;
  let panelHost = null;
  let panelEls = null;
  let saveTimer = null;
  let toastTimer = null;
  let lastToggle = 0;
  let desktopGlassSent = null;
  let autoContinueScheduled = false;
  let autoContinueTimer = null;
  let audioContext = null;
  let audioUnlocked = false;

  applyEarlyBackground();
  applyTokens();
  applyPaletteAttributes();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      window.setTimeout(start, 0);
    }, { once: true });
  } else {
    window.setTimeout(start, 0);
  }

  // ---------------------------------------------------------------- utils

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function num(value, fallback) {
    const parsed = typeof value === 'number' ? value : parseFloat(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function paletteById(id) {
    for (let index = 0; index < PALETTES.length; index += 1) {
      if (PALETTES[index].id === id) return PALETTES[index];
    }
    return null;
  }

  function normalizeColor(value, fallback) {
    return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)
      ? value.toLowerCase()
      : fallback;
  }

  // Every palette defines five base colors. The remaining semantic colors are
  // derived from those bases so a new palette never produces an unreadable mix.
  function paletteColors(palette) {
    const base = palette.colors;
    const surface = hexToRgb(base.surface);
    const chrome = hexToRgb(base.chrome);
    const dark = luminance(surface) < 0.46;
    return {
      surface: base.surface,
      chrome: base.chrome,
      panel: base.panel || '#' + toHex(tint(surface, dark ? 0.06 : 0.04, !dark)),
      input: base.input || '#' + toHex(tint(surface, dark ? 0.3 : 0.5, !dark)),
      code: base.code || '#' + toHex(tint(chrome, dark ? 0.12 : 0.32, !dark)),
      text: base.text,
      muted: base.muted,
      border: base.border,
      danger: base.danger || (dark ? '#ff6b81' : '#c22b4a'),
      success: base.success || (dark ? '#5ddba6' : '#1d7d54'),
      warning: base.warning || (dark ? '#ffc46b' : '#8a5d05')
    };
  }

  function colorSnapshot() {
    const out = {};
    COLOR_KEYS.forEach(function (key) {
      out[key] = state.colors[key];
    });
    return out;
  }

  function normalizeLive(input) {
    const source = input && typeof input === 'object' ? input : {};
    return {
      enabled: source.enabled === true,
      recipe: LIVE_RECIPES[source.recipe] ? source.recipe : DEFAULTS.live.recipe,
      speed: clamp(num(source.speed, DEFAULTS.live.speed), 10, 100),
      intensity: clamp(num(source.intensity, DEFAULTS.live.intensity), 0, 100),
      cursor: source.cursor !== false,
      grain: clamp(num(source.grain, DEFAULTS.live.grain), 0, 50)
    };
  }

  function normalizeHud(input) {
    const source = input && typeof input === 'object' ? input : {};
    return {
      enabled: source.enabled === true,
      x: clamp(num(source.x, DEFAULTS.hud.x), 3, 97),
      y: clamp(num(source.y, DEFAULTS.hud.y), 3, 97),
      showReset: source.showReset !== false,
      showSpent: source.showSpent !== false
    };
  }

  function normalize(input) {
    const next = Object.assign({}, DEFAULTS);
    const source = input && typeof input === 'object' ? input : {};
    Object.keys(DEFAULTS).forEach(function (key) {
      if (key === 'colors') return;
      if (source[key] !== undefined && source[key] !== null) next[key] = source[key];
    });

    const savedPalette = paletteById(source.palette) || paletteById(DEFAULTS.palette);
    const baseColors = paletteColors(savedPalette);
    const incomingColors =
      source.colors && typeof source.colors === 'object' ? source.colors : null;
    next.colors = {};
    COLOR_KEYS.forEach(function (key) {
      next.colors[key] = normalizeColor(
        incomingColors && incomingColors[key],
        baseColors[key]
      );
    });

    const untouched = COLOR_KEYS.every(function (key) {
      return next.colors[key] === baseColors[key];
    });
    next.palette = untouched ? savedPalette.id : 'custom';

    next.dim = clamp(num(next.dim, DEFAULTS.dim), 0, 85);
    next.wallpaperBlur = clamp(num(next.wallpaperBlur, DEFAULTS.wallpaperBlur), 0, 40);
    next.grain = clamp(num(next.grain, DEFAULTS.grain), 0, 50);
    next.blur = clamp(num(next.blur, DEFAULTS.blur), 0, 60);
    next.opacity = clamp(num(next.opacity, DEFAULTS.opacity), 16, 92);
    next.border = clamp(num(next.border, DEFAULTS.border), 0, 42);
    next.radius = clamp(num(next.radius, DEFAULTS.radius), 0, 26);
    next.glass = next.glass !== false;
    next.desktopGlass = next.desktopGlass === true;
    next.accentOn = next.accentOn !== false;
    next.animations = next.animations !== false;
    next.typingAnim = next.typingAnim !== false;
    next.intro = next.intro !== false;
    next.introSound = next.introSound === true;
    next.videoSound = next.videoSound === true;
    next.sound = next.sound !== false;
    next.soundVolume = clamp(num(next.soundVolume, DEFAULTS.soundVolume), 0, 100);
    next.autoFree = next.autoFree !== false;
    next.autoContinue = next.autoContinue === true;
    next.live = normalizeLive(source.live);
    next.hud = normalizeHud(source.hud);
    if (typeof next.accent !== 'string' || !/^#[0-9a-f]{6}$/i.test(next.accent)) {
      next.accent = (savedPalette || paletteById(DEFAULTS.palette)).accent;
    }
    if (!PRESETS[next.preset]) next.preset = DEFAULTS.preset;
    if (
      next.wallpaper !== 'photo' &&
      next.wallpaper !== 'video' &&
      next.wallpaper !== 'none' &&
      !PRESETS[next.wallpaper]
    ) {
      next.wallpaper = DEFAULTS.preset;
    }
    if (PRESETS[next.wallpaper]) next.preset = next.wallpaper;
    return next;
  }

  function serialize() {
    return {
      wallpaper: state.wallpaper,
      preset: state.preset,
      palette: state.palette,
      colors: colorSnapshot(),
      dim: state.dim,
      wallpaperBlur: state.wallpaperBlur,
      grain: state.grain,
      glass: state.glass,
      desktopGlass: state.desktopGlass,
      blur: state.blur,
      opacity: state.opacity,
      border: state.border,
      radius: state.radius,
      accent: state.accent,
      accentOn: state.accentOn,
      animations: state.animations,
      typingAnim: state.typingAnim,
      intro: state.intro,
      introSound: state.introSound,
      videoSound: state.videoSound,
      sound: state.sound,
      soundVolume: state.soundVolume,
      autoFree: state.autoFree,
      autoContinue: state.autoContinue,
      live: {
        enabled: state.live.enabled,
        recipe: state.live.recipe,
        speed: state.live.speed,
        intensity: state.live.intensity,
        cursor: state.live.cursor,
        grain: state.live.grain
      },
      hud: {
        enabled: state.hud.enabled,
        x: state.hud.x,
        y: state.hud.y,
        showReset: state.hud.showReset,
        showSpent: state.hud.showSpent
      }
    };
  }

  function hexToRgb(hex) {
    const value = hex.replace('#', '');
    return [
      parseInt(value.slice(0, 2), 16),
      parseInt(value.slice(2, 4), 16),
      parseInt(value.slice(4, 6), 16)
    ];
  }

  function mix(rgb, target, amount) {
    return [
      Math.round(rgb[0] + (target[0] - rgb[0]) * amount),
      Math.round(rgb[1] + (target[1] - rgb[1]) * amount),
      Math.round(rgb[2] + (target[2] - rgb[2]) * amount)
    ];
  }

  function rgbText(rgb) {
    return rgb[0] + ', ' + rgb[1] + ', ' + rgb[2];
  }

  function rgba(rgb, alpha) {
    return 'rgba(' + rgb[0] + ', ' + rgb[1] + ', ' + rgb[2] + ', ' + alpha + ')';
  }

  function isDark() {
    const scheme = root.getAttribute('data-color-scheme');
    if (scheme === 'light') return false;
    if (scheme === 'dark') return true;
    return !(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches);
  }

  function luminance(rgb) {
    return (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
  }

  function paletteDark() {
    return luminance(hexToRgb(state.colors.surface)) < 0.46;
  }

  function tint(rgb, amount, light) {
    return mix(rgb, light ? [255, 255, 255] : [0, 0, 0], amount);
  }

  function cssVar(name, value) {
    root.style.setProperty(name, value);
  }

  function dropVar(name) {
    root.style.removeProperty(name);
  }

  function send(payload) {
    try {
      if (window.ipc && typeof window.ipc.postMessage === 'function') {
        window.ipc.postMessage(JSON.stringify(payload));
      }
    } catch (error) {
      console.warn('FatRacoon IPC failed', error);
    }
  }

  // ---------------------------------------------------------------- media

  function fileToDataUrl(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        resolve(String(reader.result || ''));
      };
      reader.onerror = function () {
        reject(reader.error || new Error('Не удалось прочитать файл'));
      };
      reader.readAsDataURL(file);
    });
  }

  function prepareVideo(file, limitMb) {
    if (!file || !file.type || file.type.indexOf('video/') !== 0) {
      return Promise.reject(new Error('Выберите видеофайл MP4 или WebM'));
    }
    if (file.size > limitMb * 1024 * 1024) {
      return Promise.reject(new Error('Видео слишком большое — максимум ' + limitMb + ' МБ'));
    }
    return fileToDataUrl(file);
  }

  function loadVideoData(url) {
    if (!url) return Promise.resolve(null);
    if (url.indexOf('data:') === 0) return Promise.resolve(url);
    return fetch(url, { credentials: 'omit', cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) throw new Error('media ' + response.status);
        return response.blob();
      })
      .then(function (blob) {
        return new Promise(function (resolve, reject) {
          const reader = new FileReader();
          reader.onload = function () {
            resolve(String(reader.result || ''));
          };
          reader.onerror = function () {
            reject(reader.error || new Error('Не удалось прочитать видео'));
          };
          reader.readAsDataURL(blob);
        });
      });
  }

  function loadWallpaperVideo(force) {
    if (!wallpaperVideo) {
      wallpaperVideoData = null;
      return Promise.resolve(null);
    }
    if (!force && wallpaperVideoData) return Promise.resolve(wallpaperVideoData);
    if (!force && wallpaperVideoPromise) return wallpaperVideoPromise;
    wallpaperVideoPromise = loadVideoData(wallpaperVideo)
      .then(function (data) {
        wallpaperVideoData = data || null;
        wallpaperVideoPromise = null;
        return wallpaperVideoData;
      })
      .catch(function () {
        wallpaperVideoData = null;
        wallpaperVideoPromise = null;
        return null;
      });
    return wallpaperVideoPromise;
  }

  function loadIntroVideo(force) {
    if (!introVideo) {
      introVideoData = null;
      return Promise.resolve(null);
    }
    if (!force && introVideoData) return Promise.resolve(introVideoData);
    if (!force && introVideoPromise) return introVideoPromise;
    introVideoPromise = loadVideoData(introVideo)
      .then(function (data) {
        introVideoData = data || null;
        introVideoPromise = null;
        return introVideoData;
      })
      .catch(function () {
        introVideoData = null;
        introVideoPromise = null;
        return null;
      });
    return introVideoPromise;
  }

  function sameMediaRoute(left, right) {
    if (!left || !right) return false;
    if (left === right) return true;
    try {
      return new URL(left).pathname === new URL(right).pathname;
    } catch (error) {
      return false;
    }
  }

  function setMediaState(media) {
    if (!media || typeof media !== 'object') return;
    const nextWallpaper =
      typeof media.wallpaperVideo === 'string' && media.wallpaperVideo
        ? media.wallpaperVideo
        : null;
    const nextIntro =
      typeof media.introVideo === 'string' && media.introVideo ? media.introVideo : null;
    if (nextWallpaper !== wallpaperVideo) {
      const keepData = sameMediaRoute(nextWallpaper, wallpaperVideo);
      wallpaperVideo = nextWallpaper;
      if (!keepData) {
        wallpaperVideoData = null;
        wallpaperVideoPromise = null;
        if (wallpaperVideo) loadWallpaperVideo(true).then(applyWallpaper);
      }
    }
    if (nextIntro !== introVideo) {
      const keepData = sameMediaRoute(nextIntro, introVideo);
      introVideo = nextIntro;
      if (!keepData) {
        introVideoData = null;
        introVideoPromise = null;
        if (introVideo) loadIntroVideo(true);
        else if (els && els.intro) els.intro.classList.remove('video-mode', 'has-custom-bg');
      }
    }
    if (media.sounds && typeof media.sounds === 'object') {
      customSounds = media.sounds;
      soundBufferCache.clear();
      preloadSounds();
    }
    if (state.wallpaper === 'video' && !wallpaperVideo) {
      state.wallpaper = PRESETS[state.preset] ? state.preset : DEFAULTS.preset;
    }
    applyWallpaper();
    syncPanel();
  }

  // ------------------------------------------------------------ appearance

  function applyEarlyBackground() {
    if (state.desktopGlass) {
      try {
        root.style.setProperty('background-color', 'transparent', 'important');
        root.style.setProperty('background-image', 'none', 'important');
      } catch (error) {}
      return;
    }
    const image =
      state.wallpaper === 'photo' && photo
        ? 'url("' + photo + '")'
        : wallpaperGradient();
    const dark = paletteDark();
    const scrim = dark
      ? 'rgba(' + rgbText(tint(hexToRgb(state.colors.chrome), 0.3, false)) + ', ' + state.dim / 100 + ')'
      : 'rgba(' + rgbText(tint(hexToRgb(state.colors.surface), 0.5, true)) + ', ' + state.dim / 100 + ')';
    try {
      root.style.setProperty(
        'background-image',
        'linear-gradient(' + scrim + ', ' + scrim + '), ' + image,
        'important'
      );
    } catch (error) {}
  }

  function wallpaperGradient() {
    if (state.wallpaper === 'none') {
      const surface = hexToRgb(state.colors.surface);
      const dark = paletteDark();
      return (
        'linear-gradient(160deg, rgb(' +
        rgbText(surface) +
        ') 0%, rgb(' +
        rgbText(tint(surface, 0.2, !dark)) +
        ') 100%)'
      );
    }
    const preset = PRESETS[state.wallpaper] || PRESETS[state.preset] || PRESETS[DEFAULTS.preset];
    return preset.css;
  }

  function applyTokens() {
    const dark = paletteDark();
    const glass = state.glass;
    const desktop = state.desktopGlass;
    const opacity = glass ? clamp(state.opacity / 100, 0.16, 0.92) : 0.985;
    const borderAlpha = clamp(state.border / 100, 0, 0.42);

    const surface = hexToRgb(state.colors.surface);
    const chrome = hexToRgb(state.colors.chrome);
    const panel = hexToRgb(state.colors.panel);
    const input = hexToRgb(state.colors.input);
    const code = hexToRgb(state.colors.code);
    const text = hexToRgb(state.colors.text);
    const muted = hexToRgb(state.colors.muted);
    const borderRgb = hexToRgb(state.colors.border);
    const danger = hexToRgb(state.colors.danger);
    const success = hexToRgb(state.colors.success);
    const warning = hexToRgb(state.colors.warning);

    const deep = dark ? tint(chrome, 0.3, false) : tint(chrome, 0.1, false);
    const layer1 = mix(surface, panel, dark ? 0.7 : 0.55);
    const layer2 = tint(panel, dark ? 0.05 : 0.04, true);
    const layer3 = tint(panel, dark ? 0.11 : 0.08, true);
    const layer4 = tint(panel, dark ? 0.18 : 0.13, true);
    const contrastBg = mix(surface, dark ? [255, 255, 255] : [0, 0, 0], 0.22);

    cssVar('--v2-background-bg-deep', rgba(deep, desktop ? 0.42 : glass ? 0.72 : 0.985));
    cssVar('--v2-background-bg-base', rgba(surface, opacity));
    cssVar('--v2-background-bg-layer-01', rgba(layer1, Math.min(1, opacity + 0.05)));
    cssVar('--v2-background-bg-layer-02', rgba(layer2, Math.min(1, opacity + 0.1)));
    cssVar('--v2-background-bg-layer-03', rgba(layer3, Math.min(1, opacity + 0.15)));
    cssVar('--v2-background-bg-layer-04', rgba(layer4, Math.min(1, opacity + 0.2)));
    cssVar('--v2-background-bg-contrast', '#' + toHex(contrastBg));
    cssVar('--v2-background-bg-inverse', '#' + toHex(text));
    cssVar('--v2-background-bg-button-neutral', rgba(input, 0.72));
    cssVar('--v2-background-bg-code-path', rgba(code, 0.9));
    cssVar('--v2-overlay-simple-overlay-scrim', rgba(deep, desktop ? 0.42 : 0.62));
    cssVar('--v2-elevation-floating', dark
      ? '0px 10px 28px rgba(0,0,0,0.4), 0px 2px 8px rgba(0,0,0,0.3)'
      : '0px 10px 28px rgba(30,41,59,0.16), 0px 2px 8px rgba(30,41,59,0.1)');

    cssVar('--v2-state-bg-success', rgba(success, dark ? 0.16 : 0.14));
    cssVar('--v2-state-fg-success', '#' + toHex(success));
    cssVar('--v2-state-border-success', rgba(success, 0.32));
    cssVar('--v2-state-bg-warning', rgba(warning, dark ? 0.16 : 0.16));
    cssVar('--v2-state-fg-warning', '#' + toHex(warning));
    cssVar('--v2-state-border-warning', rgba(warning, 0.34));
    cssVar('--v2-state-bg-danger', rgba(danger, dark ? 0.16 : 0.12));
    cssVar('--v2-state-fg-danger', '#' + toHex(danger));
    cssVar('--v2-state-border-danger', rgba(danger, 0.34));

    cssVar('--v2-text-text-base', '#' + toHex(text));
    cssVar('--v2-text-text-muted', '#' + toHex(muted));
    cssVar('--v2-text-text-faint', rgba(muted, 0.72));
    cssVar('--v2-text-text-inverse', '#' + toHex(surface));
    cssVar('--v2-text-text-contrast', '#' + toHex(text));

    cssVar('--v2-icon-icon-base', '#' + toHex(text));
    cssVar('--v2-icon-icon-muted', '#' + toHex(muted));
    cssVar('--v2-icon-icon-faint', rgba(muted, 0.7));
    cssVar('--v2-icon-icon-inverse', '#' + toHex(surface));
    cssVar('--v2-icon-icon-contrast', '#' + toHex(text));

    cssVar('--v2-border-border-base', rgba(borderRgb, borderAlpha));
    cssVar('--v2-border-border-muted', rgba(borderRgb, borderAlpha * 0.62));
    cssVar('--v2-border-border-strong', rgba(borderRgb, Math.min(0.6, borderAlpha * 1.6)));
    cssVar('--v2-border-border-inverse', '#' + toHex(borderRgb));

    cssVar('--yagodka-glass-blur', (glass && !desktop ? state.blur : 0) + 'px');
    cssVar('--yagodka-border-alpha', String(borderAlpha));
    cssVar('--yagodka-surface-alpha', String(opacity));
    // Blur-behind on Windows 10 has no native tint, so a readable desktop
    // glass needs its own smoked layer. The dim slider still lets the user
    // trade contrast for a clearer view of the desktop.
    cssVar(
      '--yagodka-desktop-scrim',
      String(desktop ? clamp(0.55 + (state.dim / 100) * 0.27, 0.55, 0.82) : 0)
    );
    cssVar('--yagodka-radius', state.radius + 'px');
    cssVar('--yagodka-chrome-rgb', rgbText(chrome));
    cssVar('--yagodka-header-rgb', rgbText(chrome));
    cssVar('--yagodka-surface-rgb', rgbText(surface));
    cssVar('--yagodka-deep-rgb', rgbText(deep));
    cssVar('--yagodka-panel-rgb', rgbText(panel));
    cssVar('--yagodka-input-rgb', rgbText(input));
    cssVar('--yagodka-code-rgb', rgbText(code));
    cssVar('--yagodka-text-rgb', rgbText(text));
    cssVar('--yagodka-muted-rgb', rgbText(muted));
    cssVar('--yagodka-border-rgb', rgbText(borderRgb));
    cssVar('--yagodka-danger', '#' + toHex(danger));
    cssVar('--yagodka-success', '#' + toHex(success));
    cssVar('--yagodka-warning', '#' + toHex(warning));
    cssVar('--yagodka-accent', state.accent);
    cssVar('--yagodka-accent-rgb', rgbText(hexToRgb(state.accent)));

    applyAccent();
  }

  function applyAccent() {
    if (!state.accentOn) {
      ACCENT_VARS.forEach(dropVar);
      return;
    }
    const dark = paletteDark();
    const base = hexToRgb(state.accent);
    const lighter = mix(base, [255, 255, 255], 0.46);
    const light = mix(base, [255, 255, 255], 0.24);
    const deep = mix(base, [0, 0, 0], 0.16);
    const deeper = mix(base, [0, 0, 0], 0.32);
    const textAccent = dark ? light : deeper;
    const textAccentHover = dark ? lighter : deep;

    cssVar('--v2-blue-300', '#' + toHex(lighter));
    cssVar('--v2-blue-400', '#' + toHex(light));
    cssVar('--v2-blue-500', state.accent);
    cssVar('--v2-blue-600', '#' + toHex(deep));
    cssVar('--v2-blue-700', '#' + toHex(deeper));
    cssVar('--v2-text-text-accent', '#' + toHex(textAccent));
    cssVar('--v2-text-text-accent-hover', '#' + toHex(textAccentHover));
    cssVar('--v2-text-text-code-accent', '#' + toHex(textAccent));
    cssVar('--v2-icon-icon-accent', '#' + toHex(textAccent));
    cssVar('--v2-icon-icon-accent-hover', '#' + toHex(textAccentHover));
    cssVar('--v2-border-border-focus', state.accent);
    cssVar('--v2-background-bg-accent', '#' + toHex(deep));
    cssVar('--v2-state-bg-info', rgba(base, dark ? 0.18 : 0.12));
    cssVar('--v2-state-fg-info', '#' + toHex(textAccent));
    cssVar('--v2-state-border-info', rgba(base, 0.34));
  }

  function toHex(rgb) {
    return rgb
      .map(function (channel) {
        return clamp(channel, 0, 255).toString(16).padStart(2, '0');
      })
      .join('');
  }

  function syncShellClasses() {
    if (!uiHost) return;
    uiHost.classList.toggle('desktop-glass', !!state.desktopGlass);
    uiHost.classList.toggle('blur-off', !state.glass || !!state.desktopGlass || state.blur <= 0);
    uiHost.classList.toggle('anim-off', !state.animations);
  }

  function applyPaletteAttributes() {
    root.setAttribute('data-yagodka-glass', state.glass ? 'on' : 'off');
    root.setAttribute('data-yagodka-desktop', state.desktopGlass ? 'on' : 'off');
    root.setAttribute(
      'data-yagodka-blur',
      state.glass && !state.desktopGlass && state.blur > 0 ? 'on' : 'off'
    );
    root.setAttribute('data-yagodka-anim', state.animations ? 'on' : 'off');
    root.setAttribute('data-yagodka-typing', state.typingAnim ? 'on' : 'off');
    root.setAttribute('data-yagodka-live', state.live.enabled ? 'on' : 'off');
    root.setAttribute('data-yagodka-hud', state.hud.enabled ? 'on' : 'off');
    root.setAttribute('data-yagodka-tone', paletteDark() ? 'dark' : 'light');
    root.toggleAttribute('data-yagodka-maximized', false);

    if (state.desktopGlass) {
      try {
        root.style.setProperty('background-color', 'transparent', 'important');
        root.style.setProperty('background-image', 'none', 'important');
      } catch (error) {}
    } else {
      root.style.removeProperty('background-color');
      if (document.getElementById('yagodka-wallpaper')) {
        root.style.removeProperty('background-image');
      } else {
        applyEarlyBackground();
      }
    }
    syncShellClasses();
  }

  function apply() {
    applyTokens();
    applyPaletteAttributes();
    applyWallpaper();
    applyHud();
    if (settingsReady && desktopGlassSent !== state.desktopGlass) {
      desktopGlassSent = state.desktopGlass;
      send({ type: 'win', action: 'desktop-glass', enabled: state.desktopGlass });
    }
    if (els) syncControls();
  }

  function setDesktopGlass(enabled) {
    state.desktopGlass = !!enabled;
    if (state.desktopGlass && !state.glass) state.glass = true;
    apply();
    syncUI();
    scheduleSave();
    toast(
      state.desktopGlass
        ? 'Рабочий стол виден сквозь стекло'
        : 'Фон приложения снова непрозрачный',
      'info'
    );
  }

  function applyWallpaper() {
    const wallpaper = ensureWallpaper();
    if (!wallpaper) return;
    const bg = wallpaper.querySelector('.wp-bg');
    if (!bg) return;
    const video = wallpaper.querySelector('.wp-video');
    const videoActive = state.wallpaper === 'video' && !!wallpaperVideo;

    // Desktop glass replaces the wallpaper entirely. Stop the video decode and
    // the live canvas instead of leaving them running behind a hidden layer.
    if (state.desktopGlass) {
      if (video) {
        video.pause();
        video.classList.remove('on');
        if (video.getAttribute('src')) {
          video.removeAttribute('src');
          try {
            video.load();
          } catch (error) {}
        }
      }
      stopLive();
      return;
    }

    if (videoActive) {
      bg.style.backgroundImage = 'none';
      if (!wallpaperVideoData) {
        loadWallpaperVideo(false).then(function () {
          applyWallpaper();
        });
      }
      if (video) {
        if (wallpaperVideoData) {
          if (video.getAttribute('src') !== wallpaperVideoData) {
            video.setAttribute('src', wallpaperVideoData);
          }
          video.muted = !state.videoSound;
          video.loop = true;
          video.classList.add('on');
          const playing = video.play();
          if (playing && typeof playing.catch === 'function') {
            playing.catch(function () {
              video.muted = true;
            });
          }
        } else {
          video.classList.remove('on');
        }
      }
    } else {
      if (video) {
        video.pause();
        video.classList.remove('on');
        if (video.getAttribute('src')) video.removeAttribute('src');
        try {
          video.load();
        } catch (error) {}
      }
      if (state.wallpaper === 'photo' && photo) {
        bg.style.backgroundImage = 'url("' + photo + '")';
      } else {
        bg.style.backgroundImage = wallpaperGradient();
      }
    }

    const dark = paletteDark();
    const scrim = dark
      ? tint(hexToRgb(state.colors.chrome), 0.3, false)
      : tint(hexToRgb(state.colors.surface), 0.55, true);
    wallpaper.style.setProperty('--wp-blur', state.wallpaperBlur + 'px');
    wallpaper.style.setProperty('--wp-dim', String(state.dim / 100));
    wallpaper.style.setProperty('--wp-grain', String(state.grain / 100));
    wallpaper.style.setProperty('--wp-accent-rgb', rgbText(hexToRgb(state.accent)));
    wallpaper.style.setProperty('--wp-scrim-rgb', rgbText(scrim));
    wallpaper.classList.toggle(
      'has-photo',
      state.wallpaper === 'photo' && !!photo
    );
    wallpaper.classList.toggle('has-video', videoActive);
    applyLive(wallpaper);
  }

  // Video wallpaper is a continuous decode + repaint. Pause it whenever the
  // window is in the background; the last frame stays visible via the poster
  // background and playback resumes on focus.
  function pauseWallpaperVideo() {
    const video = document.querySelector('#yagodka-wallpaper .wp-video');
    if (!video || video.paused) return;
    video.dataset.yagodkaPaused = '1';
    video.pause();
  }

  function resumeWallpaperVideo() {
    if (state.desktopGlass || state.wallpaper !== 'video' || !wallpaperVideoData) return;
    const video = document.querySelector('#yagodka-wallpaper .wp-video');
    if (!video || video.dataset.yagodkaPaused !== '1') return;
    delete video.dataset.yagodkaPaused;
    const playing = video.play();
    if (playing && typeof playing.catch === 'function') {
      playing.catch(function () {
        video.muted = true;
      });
    }
  }

  function ensureWallpaper() {
    if (!document.body) return null;
    let element = document.getElementById('yagodka-wallpaper');
    if (element) return element;
    element = document.createElement('div');
    element.id = 'yagodka-wallpaper';
    element.setAttribute('aria-hidden', 'true');
    element.innerHTML =
      '<div class="wp-bg"></div>' +
      '<video class="wp-video" playsinline muted loop autoplay></video>' +
      '<canvas class="wp-live" id="yagodka-live" aria-hidden="true"></canvas>' +
      '<div class="wp-live-grain" aria-hidden="true"></div>' +
      '<div class="wp-glow"></div>' +
      '<div class="wp-tint"></div>' +
      '<div class="wp-scrim"></div>' +
      '<div class="wp-grain"></div>';
    document.body.insertBefore(element, document.body.firstChild);

    // The early full-page background was just a flash guard.
    root.style.removeProperty('background-image');
    return element;
  }

  // ------------------------------------------------------------ живой фон
  // A small canvas renderer with three recipes. It runs at ~30 fps, pauses
  // when the window loses focus and draws a single static frame when message
  // animations are off.

  let liveCanvas = null;
  let liveCtx = null;
  let liveRaf = 0;
  let liveLastFrame = 0;
  let liveClock = 8;
  let liveWidth = 0;
  let liveHeight = 0;
  let liveDpr = 1;
  let liveRecipe = '';
  let liveGlows = [];
  let liveDots = [];
  let livePointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  const liveSprites = new Map();
  let liveMotionQuery = null;

  function liveReducedMotion() {
    if (!liveMotionQuery && window.matchMedia) {
      liveMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    }
    return !!(liveMotionQuery && liveMotionQuery.matches);
  }

  function liveSprite(rgb) {
    const key = rgb.join(',');
    const cached = liveSprites.get(key);
    if (cached) return cached;
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',1)');
    gradient.addColorStop(0.42, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.62)');
    gradient.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    liveSprites.set(key, canvas);
    return canvas;
  }

  function liveColors() {
    const base = hexToRgb(state.accent);
    return [
      base,
      mix(base, [255, 186, 120], 0.48),
      mix(base, [255, 255, 255], 0.4),
      mix(base, [138, 116, 255], 0.42)
    ];
  }

  function seedLive() {
    const recipe = LIVE_RECIPES[state.live.recipe] || LIVE_RECIPES.juice;
    liveGlows = [];
    liveDots = [];
    for (let index = 0; index < recipe.glows; index += 1) {
      liveGlows.push({
        x: 0.1 + Math.random() * 0.8,
        y: 0.08 + Math.random() * 0.84,
        r: 0.2 + Math.random() * 0.24,
        ax: 0.05 + Math.random() * 0.11,
        ay: 0.04 + Math.random() * 0.1,
        phase: Math.random() * Math.PI * 2,
        sx: 0.22 + Math.random() * 0.4,
        sy: 0.18 + Math.random() * 0.3,
        color: Math.floor(Math.random() * 4),
        alpha: 0.4 + Math.random() * 0.5
      });
    }
    for (let index = 0; index < recipe.dots; index += 1) {
      liveDots.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.8 + Math.random() * 2.6,
        speed: 0.012 + Math.random() * 0.05,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.72 ? 1 : Math.random() > 0.5 ? 3 : 0,
        alpha: 0.24 + Math.random() * 0.66
      });
    }
    liveRecipe = state.live.recipe;
    liveClock = 8;
  }

  function sizeLive(canvas) {
    const width = Math.max(1, canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, canvas.clientHeight || window.innerHeight);
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    if (width === liveWidth && height === liveHeight && dpr === liveDpr) return;
    liveWidth = width;
    liveHeight = height;
    liveDpr = dpr;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    liveCtx = canvas.getContext('2d');
    if (liveCtx) liveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!liveRecipe) seedLive();
  }

  function drawLive() {
    if (!liveCtx) return;
    const ctx = liveCtx;
    const width = liveWidth;
    const height = liveHeight;
    const min = Math.min(width, height);
    const intensity = state.live.intensity / 100;
    const cursor = state.live.cursor ? 1 : 0;
    const colors = liveColors();
    const reduced = !state.animations || liveReducedMotion();
    const time = completedLiveTime();
    const t = time * (0.3 + (state.live.speed / 100) * 1.65);
    const pointer = livePointer;
    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;
    const px = (pointer.x - 0.5) * cursor;
    const py = (pointer.y - 0.5) * cursor;

    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';

    if (state.live.recipe === 'juice') {
      liveGlows.forEach(function (glow, index) {
        const wobble = reduced ? 0 : 1;
        const x =
          (glow.x + Math.sin(t * glow.sx + glow.phase) * glow.ax * wobble + px * 0.07) * width;
        const y =
          (glow.y + Math.cos(t * glow.sy + glow.phase) * glow.ay * wobble + py * 0.07) * height;
        const radius =
          glow.r * min * (1 + (reduced ? 0 : Math.sin(t * glow.sx * 0.7 + index) * 0.08));
        ctx.globalAlpha = Math.min(0.58, glow.alpha * intensity * 0.62);
        const sprite = liveSprite(colors[glow.color]);
        ctx.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
      });
    } else if (state.live.recipe === 'dusk') {
      liveGlows.forEach(function (glow) {
        const x = (glow.x + Math.sin(t * glow.sx + glow.phase) * glow.ax) * width;
        const y = (glow.y + Math.cos(t * glow.sy + glow.phase) * glow.ay) * height;
        const radius = glow.r * min * 1.35;
        ctx.globalAlpha = Math.min(0.3, glow.alpha * intensity * 0.36);
        ctx.drawImage(
          liveSprite(colors[3]),
          x - radius,
          y - radius,
          radius * 2,
          radius * 2
        );
      });
      liveDots.forEach(function (dot) {
        const drift = (t * dot.speed) % 1;
        let x = (dot.x + (px * 0.04) * (0.4 + dot.r / 3)) % 1;
        let y = (dot.y - drift + 1.4) % 1.4 - 0.2;
        x += Math.sin(t * 0.22 + dot.phase) * 0.012;
        if (x < -0.02) x += 1.04;
        const radius = dot.r * 1.8;
        ctx.globalAlpha = Math.min(0.72, dot.alpha * intensity * 0.86);
        ctx.drawImage(
          liveSprite(colors[dot.color]),
          x * width - radius,
          y * height - radius,
          radius * 2,
          radius * 2
        );
      });
    } else {
      liveGlows.forEach(function (glow) {
        const x = (glow.x + px * 0.08) * width;
        const y = (glow.y + py * 0.08) * height;
        const radius = glow.r * min * 1.15;
        ctx.globalAlpha = Math.min(0.34, glow.alpha * intensity * 0.4);
        ctx.drawImage(
          liveSprite(colors[glow.color]),
          x - radius,
          y - radius,
          radius * 2,
          radius * 2
        );
      });
      liveDots.forEach(function (dot, index) {
        const rise = (t * dot.speed * 0.22 + dot.y) % 1.16;
        const y = 0.98 - rise;
        let x = dot.x + Math.sin(t * 0.26 + dot.phase) * 0.018 + px * 0.05;
        if (x < 0) x += 1;
        if (x > 1) x -= 1;
        const pulse = 0.72 + 0.28 * Math.sin(t * 0.7 + dot.phase);
        const radius = dot.r * (3.2 + (index % 4) * 1.4) * pulse;
        ctx.globalAlpha = Math.min(0.7, dot.alpha * intensity * 0.62);
        ctx.drawImage(
          liveSprite(colors[dot.color]),
          x * width - radius,
          y * height - radius,
          radius * 2,
          radius * 2
        );
      });
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function completedLiveTime() {
    return liveClock;
  }

  function liveCanAnimate() {
    return state.live.enabled && state.animations && !liveReducedMotion() && !document.hidden;
  }

  function stopLive() {
    if (liveRaf) {
      cancelAnimationFrame(liveRaf);
      liveRaf = 0;
    }
  }

  function startLive() {
    if (liveRaf || !liveCanAnimate() || !liveCtx) return;
    let last = 0;
    const frame = function (now) {
      if (!liveCanAnimate()) {
        liveRaf = 0;
        return;
      }
      liveRaf = requestAnimationFrame(frame);
      if (!last) {
        last = now;
        drawLive();
        return;
      }
      const delta = Math.min(0.12, (now - last) / 1000);
      if (now - last < 30) return;
      liveClock += delta;
      last = now;
      drawLive();
    };
    liveRaf = requestAnimationFrame(frame);
  }

  function applyLive(wallpaper) {
    if (!wallpaper) return;
    const canvas = wallpaper.querySelector('.wp-live');
    const grain = wallpaper.querySelector('.wp-live-grain');
    const active = state.live.enabled;
    root.setAttribute('data-yagodka-live', active ? 'on' : 'off');
    wallpaper.classList.toggle('has-live', active);
    if (grain) {
      grain.style.opacity = active ? String(state.live.grain / 100) : '0';
    }
    if (!active) {
      stopLive();
      if (canvas && liveCanvas) {
        const ctx = liveCanvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, liveCanvas.width, liveCanvas.height);
      }
      return;
    }
    if (!canvas) return;
    liveCanvas = canvas;
    sizeLive(canvas);
    if (liveRecipe !== state.live.recipe) seedLive();
    if (!liveCtx) return;
    if (!liveCanAnimate()) {
      stopLive();
      drawLive();
      return;
    }
    startLive();
  }

  function nudgeLivePointer(event) {
    if (!state.live.enabled || !state.live.cursor) return;
    livePointer.tx = clamp(event.clientX / window.innerWidth, 0, 1);
    livePointer.ty = clamp(event.clientY / window.innerHeight, 0, 1);
  }

  function bindLiveEvents() {
    window.addEventListener('pointermove', nudgeLivePointer, { passive: true });
    window.addEventListener('blur', function () {
      stopLive();
      pauseWallpaperVideo();
    });
    window.addEventListener('focus', function () {
      if (state.live.enabled && liveCanAnimate()) startLive();
      resumeWallpaperVideo();
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopLive();
        pauseWallpaperVideo();
      } else {
        if (state.live.enabled && liveCanAnimate()) startLive();
        resumeWallpaperVideo();
      }
    });
    window.addEventListener('resize', function () {
      if (!state.live.enabled || !liveCanvas) return;
      sizeLive(liveCanvas);
      drawLive();
    });
  }

  // ------------------------------------------------------- hud контекста
  // The native context control lives in a React-rendered header. A separate
  // draggable pill can show the same context number plus spend and reset data.

  let hudEl = null;
  let hudDrag = null;
  let hudSessionId = null;
  let hudSessionAt = 0;
  let hudLimits = null;
  let hudLimitsAt = 0;
  let hudFetching = false;
  let hudLimitsFetching = false;
  let hudCost = null;
  let hudCatalog = [];
  const FREE_LIMIT_FALLBACK_MS = 60 * 60 * 1000;
  const FREE_LIMIT_MAX_MS = 45 * 24 * 60 * 60 * 1000;
  const FREE_RESUME_KEY = 'yagodka.freeResume';
  const FREE_SEND_GUARD_KEY = 'yagodka.freeSendAt';
  const FREE_TEST_GUARD_KEY = 'yagodka.freeTestAt';
  const FREE_RESUME_MAX_ATTEMPTS = 3;
  const FREE_SEND_COOLDOWN_MS = 10 * 60 * 1000;
  const FREE_TEST_GUARD_MS = 2 * 60 * 1000;
  let freeLimitResetAt = null;
  let freeResumeTimer = null;
  let freeResumeToastAt = 0;
  let limitEvents = null;

  function ensureHud() {
    if (hudEl && document.contains(hudEl)) return hudEl;
    if (!document.body) return null;
    hudEl = document.createElement('div');
    hudEl.id = 'yagodka-hud';
    hudEl.setAttribute('role', 'status');
    hudEl.setAttribute('aria-label', 'Контекст сессии');
    hudEl.innerHTML =
      '<span class="yh-ring" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24">' +
          '<circle class="yh-track" cx="12" cy="12" r="9" pathLength="100"></circle>' +
          '<circle class="yh-progress" cx="12" cy="12" r="9" pathLength="100"></circle>' +
        '</svg>' +
      '</span>' +
      '<span class="yh-copy">' +
        '<span class="yh-main">' +
          '<b class="yh-used">—</b>' +
          '<span class="yh-limit">/ —</span>' +
          '<span class="yh-pct">—</span>' +
        '</span>' +
        '<span class="yh-sub">' +
          '<span class="yh-cost">Сессия $0.00</span>' +
          '<span class="yh-sep" aria-hidden="true">·</span>' +
          '<span class="yh-reset">Сброс: нет данных</span>' +
          '<span class="yh-sep yh-sep-budget" aria-hidden="true">·</span>' +
          '<span class="yh-budget" hidden></span>' +
        '</span>' +
      '</span>' +
      '<span class="yh-grip" aria-hidden="true">⋮⋮</span>';
    document.body.appendChild(hudEl);

    hudEl.addEventListener('pointerdown', function (event) {
      if (event.button !== 0 || event.target.closest('button')) return;
      event.preventDefault();
      hudDrag = {
        pointer: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        ox: state.hud.x,
        oy: state.hud.y
      };
      hudEl.classList.add('dragging');
      try {
        hudEl.setPointerCapture(event.pointerId);
      } catch (error) {}
    });
    hudEl.addEventListener('pointermove', function (event) {
      if (!hudDrag || hudDrag.pointer !== event.pointerId) return;
      const dx = ((event.clientX - hudDrag.x) / Math.max(1, window.innerWidth)) * 100;
      const dy = ((event.clientY - hudDrag.y) / Math.max(1, window.innerHeight)) * 100;
      state.hud.x = clamp(hudDrag.ox + dx, 3, 97);
      state.hud.y = clamp(hudDrag.oy + dy, 3, 97);
      hudEl.style.left = state.hud.x + '%';
      hudEl.style.top = state.hud.y + '%';
    });
    const release = function (event) {
      if (!hudDrag || hudDrag.pointer !== event.pointerId) return;
      hudDrag = null;
      hudEl.classList.remove('dragging');
      try {
        hudEl.releasePointerCapture(event.pointerId);
      } catch (error) {}
      scheduleSave();
    };
    hudEl.addEventListener('pointerup', release);
    hudEl.addEventListener('pointercancel', release);
    hudEl.addEventListener('click', function (event) {
      if (event.target.closest('.yh-grip')) return;
      refreshHud(true);
    });
    return hudEl;
  }

  function applyHud() {
    const hud = ensureHud();
    if (!hud) return;
    hud.hidden = !state.hud.enabled;
    hud.classList.toggle('on', state.hud.enabled);
    hud.style.left = state.hud.x + '%';
    hud.style.top = state.hud.y + '%';
    const spent = hud.querySelector('.yh-cost');
    const reset = hud.querySelector('.yh-reset');
    const budget = hud.querySelector('.yh-budget');
    const sep = hud.querySelector('.yh-sep-budget');
    if (spent) spent.hidden = !state.hud.showSpent;
    if (reset) reset.hidden = !state.hud.showReset;
    if (!state.hud.enabled) return;
    refreshHud(false);
  }

  function updateHudContext() {
    if (!hudEl) return;
    const button = document.querySelector('button[aria-label="Toggle session context"]');
    const usedNode = button ? button.querySelector('span:last-child') : null;
    const usedText = usedNode && usedNode.textContent ? usedNode.textContent.trim() : '—';
    let percent = null;
    const ring = button
      ? button.querySelector('[data-slot="progress-circle-progress"]')
      : null;
    if (ring) {
      const total = parseFloat(ring.getAttribute('stroke-dasharray') || '');
      const offset = parseFloat(ring.getAttribute('stroke-dashoffset') || '');
      if (Number.isFinite(total) && total > 0 && Number.isFinite(offset)) {
        percent = clamp((1 - offset / total) * 100, 0, 100);
      }
    }
    const used = hudEl.querySelector('.yh-used');
    const limit = hudEl.querySelector('.yh-limit');
    const pct = hudEl.querySelector('.yh-pct');
    const progress = hudEl.querySelector('.yh-progress');
    if (used) used.textContent = usedText;
    const limitValue = hudContextLimit();
    if (limit) limit.textContent = limitValue ? '/ ' + formatTokens(limitValue) : '';
    if (pct) pct.textContent = percent === null ? '' : Math.round(percent) + '%';
    if (progress) {
      progress.style.strokeDashoffset = String(100 - (percent === null ? 0 : percent));
    }
  }

  function hudContextLimit() {
    const model = currentHudModel();
    if (!model) return null;
    for (let index = 0; index < hudCatalog.length; index += 1) {
      const item = hudCatalog[index];
      const itemId = item.modelID || item.id;
      if (
        item.providerID === model.providerID &&
        String(itemId) === String(model.id)
      ) {
        return item.limit && Number(item.limit.context) ? Number(item.limit.context) : null;
      }
    }
    return null;
  }

  let hudModel = null;

  function currentHudModel() {
    return hudModel;
  }

  function formatTokens(value) {
    const number = Number(value);
    if (!Number.isFinite(number) || number <= 0) return '—';
    if (number >= 1000000) {
      const millions = number / 1000000;
      return (millions >= 10 ? Math.round(millions) : millions.toFixed(1).replace('.', ',')) + ' млн';
    }
    if (number >= 1000) return Math.round(number / 1000) + ' тыс.';
    return String(Math.round(number));
  }

  function formatMoney(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return '—';
    return '$' + number.toFixed(number > 0 && number < 1 ? 2 : 2);
  }

  function formatHudReset(timestamp) {
    const time = Number(timestamp);
    if (!Number.isFinite(time) || time <= 0) return 'Сброс: нет данных';
    const diff = time - Date.now();
    if (diff <= 0) return 'Сброс: сейчас';
    if (diff < 24 * 60 * 60 * 1000) {
      const date = new Date(time);
      return (
        'Сброс: ' +
        String(date.getHours()).padStart(2, '0') +
        ':' +
        String(date.getMinutes()).padStart(2, '0')
      );
    }
    if (diff < 7 * 24 * 60 * 60 * 1000) {
      return 'Сброс: через ' + Math.max(1, Math.round(diff / (24 * 60 * 60 * 1000))) + ' дн.';
    }
    const date = new Date(time);
    const months = [
      'янв.', 'февр.', 'мар.', 'апр.', 'мая', 'июн.',
      'июл.', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'
    ];
    return 'Сброс: ' + date.getDate() + ' ' + months[date.getMonth()];
  }

  function readStoredFreeReset() {
    let best = null;
    const remember = function (value) {
      const at = Number(value);
      if (!Number.isFinite(at) || at <= 0) return;
      if (best === null || at > best) best = at;
    };
    try {
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (!key || !/(^|[:.])free-limit$/.test(key)) continue;
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        try {
          const value = JSON.parse(raw);
          remember(value && value.resetAt);
        } catch (error) {}
      }
      if (best === null) {
        const raw = localStorage.getItem('opencode.global.dat');
        if (raw) {
          try {
            const map = JSON.parse(raw);
            remember(map && map['free-limit'] && map['free-limit'].resetAt);
          } catch (error) {}
        }
      }
    } catch (error) {
      return best;
    }
    return best;
  }

  function freeResetValue() {
    const now = Date.now();
    const candidates = [freeLimitResetAt, readStoredFreeReset()];
    let at = null;
    candidates.forEach(function (value) {
      const time = Number(value);
      if (!Number.isFinite(time) || time <= 0) return;
      if (time > now + FREE_LIMIT_MAX_MS) return;
      if (at === null || time > at) at = time;
    });
    return at;
  }

  function currentModelIsFree() {
    const model = currentHudModel();
    if (!model) return true;
    if (model.providerID !== 'opencode') return false;
    const id = String(model.id || model.modelID || '');
    const entry = hudCatalog.find(function (item) {
      return (
        item &&
        item.providerID === model.providerID &&
        String(item.modelID || item.id) === id
      );
    });
    return entry ? zeroCostModel(entry) : true;
  }

  function freeResetForHud() {
    const at = freeResetValue();
    if (at === null) return null;
    if (at < Date.now() - 60 * 1000) return null;
    if (!currentModelIsFree()) return null;
    return at;
  }

  function freeResetPhrase(timestamp) {
    const diff = Number(timestamp) - Date.now();
    if (!Number.isFinite(diff)) return 'нет данных';
    if (diff <= 0) return 'сейчас';
    if (diff < 60 * 1000) return 'меньше минуты';
    if (diff < 60 * 60 * 1000) return Math.ceil(diff / 60000) + ' мин';
    if (diff < 24 * 60 * 60 * 1000) {
      const hours = Math.floor(diff / (60 * 60 * 1000));
      const minutes = Math.ceil((diff % (60 * 60 * 1000)) / 60000);
      return hours + ' ч' + (minutes ? ' ' + minutes + ' мин' : '');
    }
    return Math.ceil(diff / (24 * 60 * 60 * 1000)) + ' дн.';
  }

  function formatFreeReset(timestamp) {
    return 'Free-сброс: ' + freeResetPhrase(timestamp);
  }

  function hudBudgetData() {
    if (!hudLimits || typeof hudLimits !== 'object') return null;
    const model = currentHudModel();
    let resetAt = null;
    let spent = null;
    let limit = null;
    const budgets = Array.isArray(hudLimits.budgets) ? hudLimits.budgets : [];
    if (budgets.length) {
      let chosen = null;
      if (model) {
        chosen =
          budgets.find(function (budget) {
            if (budget.coverage === 'all') return true;
            return (
              Array.isArray(budget.models) &&
              budget.models.some(function (item) {
                return (
                  item.providerID === model.providerID &&
                  String(item.modelID) === String(model.id)
                );
              })
            );
          }) || null;
      }
      if (!chosen) chosen = budgets[0];
      resetAt = chosen.resetsAt || null;
      spent = Number(chosen.spent);
      limit = Number(chosen.limit);
    }
    const go = hudLimits.go;
    if (go && typeof go === 'object') {
      const meters = [go.rolling, go.weekly, go.monthly].filter(Boolean);
      meters.forEach(function (meter) {
        if (!resetAt || Number(meter.resetsAt) < Number(resetAt)) {
          resetAt = meter.resetsAt;
        }
      });
    }
    return {
      resetAt: resetAt,
      spent: Number.isFinite(spent) ? spent : null,
      limit: Number.isFinite(limit) ? limit : null
    };
  }

  function updateHudDetails() {
    if (!hudEl) return;
    const spent = hudEl.querySelector('.yh-cost');
    const reset = hudEl.querySelector('.yh-reset');
    const budget = hudEl.querySelector('.yh-budget');
    const sep = hudEl.querySelector('.yh-sep-budget');
    if (spent) {
      spent.textContent = 'Сессия ' + formatMoney(hudCost === null ? 0 : hudCost);
    }
    const info = hudBudgetData();
    const freeReset = freeResetForHud();
    if (reset) {
      const text = freeReset
        ? formatFreeReset(freeReset)
        : info && info.resetAt
          ? formatHudReset(info.resetAt)
          : 'Сброс: нет данных';
      if (reset.textContent !== text) reset.textContent = text;
    }
    if (budget && sep) {
      const hasBudget = !!(info && info.spent !== null && info.limit !== null);
      budget.hidden = !hasBudget || !state.hud.showSpent;
      sep.hidden = !hasBudget || !state.hud.showSpent;
      if (hasBudget) {
        budget.textContent = formatMoney(info.spent) + ' / ' + formatMoney(info.limit);
      }
    }
    updateFreeResetPanel();
  }

  function updateFreeResetPanel() {
    if (!panelEls || !panelEls.freeResetState) return;
    const pending = freeResumeState();
    let text = 'Free-сброс: нет данных';
    if (pending) {
      text = (pending.dryRun ? 'Тест: ' : 'Жду: ') + freeResetPhrase(pending.resetAt);
    } else {
      const at = freeResetValue();
      if (at !== null && at >= Date.now() - 60 * 1000) text = formatFreeReset(at);
    }
    if (panelEls.freeResetState.textContent !== text) {
      panelEls.freeResetState.textContent = text;
    }
  }

  function refreshHud(force) {
    if (!state.hud.enabled) return;
    ensureHud();
    updateHudContext();
    updateHudDetails();
    const now = Date.now();
    const id = currentSessionId();
    if (id && (force || id !== hudSessionId || now - hudSessionAt > 7000) && !hudFetching) {
      hudFetching = true;
      hudSessionId = id;
      hudSessionAt = now;
      fetch(location.origin + '/api/session/' + encodeURIComponent(id), {
        credentials: 'same-origin',
        headers: { accept: 'application/json' },
        cache: 'no-store'
      })
        .then(function (response) {
          return response.ok ? response.json() : null;
        })
        .then(function (payload) {
          const session = payload && payload.data ? payload.data : null;
          if (!session) return;
          hudCost = typeof session.cost === 'number' ? session.cost : 0;
          hudModel = session.model && session.model.id ? session.model : null;
          updateHudContext();
          updateHudDetails();
        })
        .catch(function () {})
        .then(function () {
          hudFetching = false;
        });
    }
    if ((force || now - hudLimitsAt > 60000) && !hudLimitsFetching) {
      hudLimitsFetching = true;
      hudLimitsAt = now;
      fetch(location.origin + '/api/experimental/usage/limits', {
        credentials: 'same-origin',
        headers: { accept: 'application/json' },
        cache: 'no-store'
      })
        .then(function (response) {
          return response.ok ? response.json() : null;
        })
        .then(function (payload) {
          hudLimits = payload && payload.data ? payload.data : payload || null;
          updateHudDetails();
        })
        .catch(function () {
          hudLimits = null;
          updateHudDetails();
        })
        .then(function () {
          hudLimitsFetching = false;
        });
    }
  }

  function hudCatalogFromModels(models) {
    hudCatalog = Array.isArray(models) ? models : [];
    updateHudContext();
  }

  function resetHudPosition() {
    state.hud.x = DEFAULTS.hud.x;
    state.hud.y = DEFAULTS.hud.y;
    if (hudEl) {
      hudEl.style.left = state.hud.x + '%';
      hudEl.style.top = state.hud.y + '%';
    }
    scheduleSave();
    toast('Положение индикатора сброшено');
  }

  function scheduleSave() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      saveTimer = null;
      flushSave();
    }, 240);
  }

  function flushSave() {
    if (!settingsReady) return;
    if (!full || typeof full !== 'object') full = {};
    full.appearance = serialize();
    full.modelAliases = sanitizeAliases(modelAliases);
    full.updatedAt = Date.now();
    send({ type: 'settings', action: 'save', value: full });
  }

  // ------------------------------------------------------------------ boot

  function start() {
    ensureWallpaper();
    ensureUI();
    if (wallpaperVideo) {
      loadWallpaperVideo(true).then(function () {
        if (state.wallpaper === 'video') applyWallpaper();
      });
    }
    if (introVideo) loadIntroVideo(true);
    prepareAudio();
    apply();
    syncUI();
    watchMessages();
    watchTyping();
    watchAliases();
    watchSidebar();
    watchDuo();
    watchLimits();
    watchLimitEvents();
    bindLiveEvents();
    if (settingsReady) {
      resumeAutoContinue();
      resumeFreeLimit();
    }
    setWindowState(!!boot.maximized);
    loadServerInfo();
    watchSettings();
    window.setTimeout(function () {
      syncFreeModels(false);
    }, 1200);
    window.setInterval(function () {
      syncFreeModels(false);
    }, 15 * 60 * 1000);
    window.setInterval(function () {
      refreshHud(false);
    }, 5000);
    window.setTimeout(playIntro, 480);

    const schemeObserver = new MutationObserver(function () {
      apply();
    });
    schemeObserver.observe(root, {
      attributes: true,
      attributeFilter: ['data-color-scheme', 'data-theme']
    });
  }

  let introTimer = null;
  let messageObserver = null;

  function watchMessages() {
    if (!document.body || messageObserver) return;
    const selector =
      '[data-timeline-part-id], [data-component="user-message"], [data-slot="text-part-body"], [data-slot="reasoning-part-body"]';
    const mark = function (element) {
      if (!element || element.nodeType !== 1) return;
      if (element.hasAttribute('data-yg-seen')) return;
      element.setAttribute('data-yg-seen', '');
      if (!state.animations) return;
      element.classList.remove('yg-anim-in');
      void element.offsetWidth;
      element.classList.add('yg-anim-in');
      element.addEventListener(
        'animationend',
        function () {
          element.classList.remove('yg-anim-in');
        },
        { once: true }
      );
    };
    Array.prototype.forEach.call(document.querySelectorAll(selector), function (element) {
      element.setAttribute('data-yg-seen', '');
    });
    messageObserver = new MutationObserver(function (mutations) {
      if (!state.animations) return;
      mutations.forEach(function (mutation) {
        Array.prototype.forEach.call(mutation.addedNodes, function (node) {
          if (!node || node.nodeType !== 1) return;
          if (node.matches(selector)) mark(node);
          Array.prototype.forEach.call(node.querySelectorAll(selector), mark);
        });
      });
    });
    messageObserver.observe(document.body, { childList: true, subtree: true });
  }

  // --------------------------------------------------- по буквам (typing)
  // Streaming markdown blocks are rebuilt by OpenCode. We only wrap the newly
  // arrived tail characters, so the finished part of an answer never flashes
  // again and code blocks stay untouched.

  let typingObserver = null;
  let typingTimer = null;
  let typingQuietUntil = 0;
  const typingLengths = new WeakMap();

  function watchTyping() {
    if (!document.body || typingObserver) return;
    typingObserver = new MutationObserver(function (mutations) {
      if (!state.typingAnim || !state.animations) return;
      if (Date.now() < typingQuietUntil) return;
      let relevant = false;
      for (let index = 0; index < mutations.length && !relevant; index += 1) {
        const mutation = mutations[index];
        const parent =
          mutation.target && mutation.target.nodeType === 3
            ? mutation.target.parentElement
            : mutation.target;
        if (
          parent &&
          parent.closest &&
          parent.closest('[data-component="markdown"][data-streaming]')
        ) {
          relevant = true;
          break;
        }
        for (let child = 0; child < mutation.addedNodes.length; child += 1) {
          const node = mutation.addedNodes[child];
          if (!node || node.nodeType !== 1) continue;
          if (
            node.matches('[data-component="markdown"][data-streaming]') ||
            (node.querySelector &&
              node.querySelector('[data-component="markdown"][data-streaming]'))
          ) {
            relevant = true;
            break;
          }
        }
      }
      if (relevant) scheduleTyping();
    });
    typingObserver.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  function scheduleTyping() {
    if (typingTimer) return;
    typingTimer = window.setTimeout(function () {
      typingTimer = null;
      typeStreamingBlocks();
    }, 34);
  }

  function typeStreamingBlocks() {
    if (!state.typingAnim || !state.animations) return;
    const blocks = document.querySelectorAll(
      '[data-component="markdown"][data-streaming]'
    );
    if (!blocks.length) return;
    typingQuietUntil = Date.now() + 120;
    Array.prototype.forEach.call(blocks, function (block) {
      wrapNewCharacters(block);
    });
  }

  function wrapNewCharacters(block) {
    if (!block || !block.isConnected) return;
    const full = block.textContent || '';
    if (!full) return;
    const previous = typingLengths.get(block) || 0;
    const fresh = previous ? full.length - previous : Math.min(full.length, 24);
    typingLengths.set(block, full.length);
    if (fresh <= 0) return;
    const limit = Math.min(fresh, 48);
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (
          parent.closest(
            'pre, code, script, style, textarea, svg, .yg-type, [data-component="markdown-code"]'
          )
        ) {
          return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue && node.nodeValue.length
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    let node = walker.nextNode();
    while (node) {
      nodes.push(node);
      node = walker.nextNode();
    }
    let remaining = limit;
    const spans = [];
    for (let index = nodes.length - 1; index >= 0 && remaining > 0; index -= 1) {
      const textNode = nodes[index];
      const text = textNode.nodeValue || '';
      const take = Math.min(remaining, text.length);
      if (take <= 0) continue;
      const start = text.length - take;
      const tail = Array.from(text.slice(start));
      textNode.nodeValue = text.slice(0, start);
      const fragment = document.createDocumentFragment();
      tail.forEach(function (character) {
        const span = document.createElement('span');
        span.className = 'yg-type';
        span.textContent = character;
        fragment.appendChild(span);
        spans.push(span);
      });
      if (textNode.parentNode) {
        textNode.parentNode.insertBefore(fragment, textNode.nextSibling);
      }
      remaining -= take;
    }
    spans.reverse();
    spans.forEach(function (span, index) {
      span.style.animationDelay = Math.min(170, index * 13) + 'ms';
    });
  }

  // ------------------------------------------------------- локальные имена
  // Aliases are display-only: the picker and the request always keep the real
  // model. We patch the composer label and message metadata after each render.

  const ALIAS_TARGETS =
    '[data-action="composer-model"] bdi, [data-slot="user-message-meta-item"], [data-slot="text-part-meta-item"]';
  let aliasObserver = null;
  let aliasTimer = null;

  function sanitizeAliases(input) {
    const out = {};
    if (!input || typeof input !== 'object') return out;
    Object.keys(input).forEach(function (key) {
      const source = String(key || '').trim();
      const alias = String(input[key] || '').trim();
      if (!source || !alias || source === alias) return;
      out[source.slice(0, 80)] = alias.slice(0, 48);
    });
    return out;
  }

  function applyAliases() {
    const map = modelAliases || {};
    const nodes = document.querySelectorAll(ALIAS_TARGETS);
    Array.prototype.forEach.call(nodes, function (node) {
      const text = String(node.textContent || '').trim();
      const key = node.getAttribute('data-yg-alias');
      if (key && map[key]) {
        if (text !== map[key]) node.textContent = map[key];
        return;
      }
      if (key && !map[key]) {
        if (text !== key) node.textContent = key;
        node.removeAttribute('data-yg-alias');
        return;
      }
      if (map[text]) {
        node.textContent = map[text];
        node.setAttribute('data-yg-alias', text);
      }
    });
  }

  function scheduleAliases() {
    if (aliasTimer) return;
    aliasTimer = window.setTimeout(function () {
      aliasTimer = null;
      applyAliases();
    }, 120);
  }

  function watchAliases() {
    if (!document.body || aliasObserver) return;
    aliasObserver = new MutationObserver(function () {
      scheduleAliases();
    });
    aliasObserver.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
    applyAliases();
  }

  // ----------------------------------------------------- sidebar: pins & icons

  const CHAT_STORAGE = 'yagodka.chats.v1';
  let chatData = loadChatData();
  let sessionCache = null;
  let sessionPromise = null;
  let sidebarTimer = null;
  let chatMenu = null;

  function loadChatData() {
    const empty = { pins: {}, icons: {} };
    try {
      const raw = localStorage.getItem(CHAT_STORAGE);
      if (!raw) return empty;
      const data = JSON.parse(raw);
      if (!data || typeof data !== 'object') return empty;
      return {
        pins: data.pins && typeof data.pins === 'object' ? data.pins : {},
        icons: data.icons && typeof data.icons === 'object' ? data.icons : {}
      };
    } catch (error) {
      return empty;
    }
  }

  function saveChatData() {
    try {
      localStorage.setItem(CHAT_STORAGE, JSON.stringify(chatData));
    } catch (error) {}
  }

  function normalizeText(value) {
    return String(value || '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function directoryName(directory) {
    return String(directory || '')
      .replace(/[\\/]+$/, '')
      .split(/[\\/]/)
      .filter(Boolean)
      .pop() || '';
  }

  function fetchSessions(force) {
    if (!force && sessionCache) return Promise.resolve(sessionCache);
    if (sessionPromise) return sessionPromise;
    sessionPromise = fetch(location.origin + '/api/session', {
      credentials: 'same-origin',
      headers: { accept: 'application/json' }
    })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (payload) {
        const list = payload && Array.isArray(payload.data) ? payload.data : [];
        sessionCache = list;
        sessionPromise = null;
        return list;
      })
      .catch(function () {
        sessionPromise = null;
        return sessionCache || [];
      });
    return sessionPromise;
  }

  function matchSessionsForRow(row) {
    if (!sessionCache || !row) return [];
    const titleElement = row.querySelector('span[dir="auto"]');
    const title = normalizeText(titleElement ? titleElement.textContent : '');
    if (!title) return [];

    const leaves = [];
    Array.prototype.forEach.call(row.querySelectorAll('span'), function (span) {
      if (span.children.length > 0) return;
      const text = normalizeText(span.textContent);
      if (text) leaves.push(text);
    });
    const timePattern = /^(\d+\s*(s|m|h|d|w|mo|y|мин|м|ч|д|н|сейчас|now))+$/i;
    const project =
      leaves.filter(function (text) {
        return text !== title && !timePattern.test(text);
      })[0] || '';

    const matches = sessionCache.filter(function (session) {
      return (normalizeText(session.title) || 'сессия') === title;
    });
    const withProject = project
      ? matches.filter(function (session) {
          const folder = normalizeText(
            directoryName(session.location && session.location.directory)
          );
          return folder === project || folder.indexOf(project) >= 0 || project.indexOf(folder) >= 0;
        })
      : [];
    const pool = withProject.length ? withProject : matches;
    pool.sort(function (a, b) {
      return ((b.time && b.time.updated) || 0) - ((a.time && a.time.updated) || 0);
    });
    return pool;
  }

  function findSessionForRow(row) {
    if (!sessionCache || !row) return null;
    const assigned = row.getAttribute('data-yg-session');
    if (assigned) {
      const existing = sessionCache.find(function (session) {
        return session.id === assigned;
      });
      if (existing) return existing;
    }
    return matchSessionsForRow(row)[0] || null;
  }

  function watchSidebar() {
    if (!document.body) return;
    const observer = new MutationObserver(function (mutations) {
      let relevant = false;
      mutations.forEach(function (mutation) {
        const target = mutation.target;
        if (target && target.nodeType === 1 && target.closest && target.closest('#yagodka-pins')) {
          return;
        }
        relevant = true;
      });
      if (relevant) scheduleSidebar();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('contextmenu', function (event) {
      const row = event.target.closest('button[data-slot="sidebar-inbox-item"]');
      if (!row) return;
      event.preventDefault();
      ensureSessions(false).then(function () {
        const session = findSessionForRow(row);
        if (!session) {
          toast('Не удалось определить чат', true);
          return;
        }
        openChatMenu(session, event.clientX, event.clientY);
      });
    });
    document.addEventListener('mousedown', function (event) {
      if (chatMenu && !chatMenu.contains(event.target)) closeChatMenu();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeChatMenu();
    });
    window.addEventListener('blur', closeChatMenu);

    scheduleSidebar();
  }

  function scheduleSidebar() {
    if (sidebarTimer) return;
    sidebarTimer = window.setTimeout(function () {
      sidebarTimer = null;
      enhanceSidebar();
    }, 140);
  }

  function ensureSessions(force) {
    if (!force && sessionCache) return Promise.resolve(sessionCache);
    return fetchSessions(force).then(function (list) {
      decorateRows();
      renderPins();
      renderDuo();
      return list;
    });
  }

  function enhanceSidebar() {
    ensureSideTools();
    decorateRows();
    renderPins();
    renderDuo();
    if (!sessionCache) {
      fetchSessions(false).then(function () {
        decorateRows();
        renderPins();
        renderDuo();
      });
    }
  }

  // The market and settings live under the sidebar's Home button, matching the
  // rest of the navigation instead of floating in the titlebar.
  function ensureSideTools() {
    const home = document.querySelector('button[data-action="vertical-tabs-home"]');
    if (!home || !home.parentElement) return;
    let group = document.querySelector('.yg-side-tools');
    if (!group) {
      group = document.createElement('div');
      group.className = 'yg-side-tools';
      group.setAttribute('data-yg-side-tools', '');
      group.innerHTML =
        '<button type="button" class="yg-side-link" data-yg-side="market" title="Рынок">' +
          ICONS.market +
          '<span>Рынок</span>' +
        '</button>' +
        '<button type="button" class="yg-side-link" data-yg-side="settings" title="Настройки">' +
          ICONS.sliders +
          '<span>Настройки</span>' +
        '</button>';
    }
    // Capture at the window level so the sidebar's own handlers never treat
    // these buttons as a Home or session click.
    if (!window.__yagodkaSideToolsClick) {
      window.__yagodkaSideToolsClick = function (event) {
        const target = event.target;
        if (!target || typeof target.closest !== 'function') return;
        const button = target.closest('.yg-side-link[data-yg-side]');
        if (!button) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        if (button.getAttribute('data-yg-side') === 'market') {
          openMarket('themes');
        } else {
          openAppearance();
        }
      };
      window.addEventListener('click', window.__yagodkaSideToolsClick, true);
    }
    // The header is a horizontal row; the tools belong in the sidebar column
    // directly below it, not beside the Home button.
    const header = home.closest('[data-slot="sidebar-header"]');
    const anchor = header || home;
    if (group.previousElementSibling !== anchor) {
      anchor.insertAdjacentElement('afterend', group);
    }
  }

  function decorateRows() {
    const rows = Array.prototype.slice.call(
      document.querySelectorAll('button[data-slot="sidebar-inbox-item"]')
    );
    const used = {};
    rows.forEach(function (row) {
      let session = null;
      const assigned = row.getAttribute('data-yg-session');
      if (assigned && sessionCache) {
        session =
          sessionCache.find(function (item) {
            return item.id === assigned;
          }) || null;
        if (session && used[session.id]) session = null;
      }
      if (!session) {
        const candidates = matchSessionsForRow(row);
        session =
          candidates.find(function (item) {
            return !used[item.id];
          }) || null;
      }
      if (!session) {
        row.removeAttribute('data-yg-session');
        return;
      }
      used[session.id] = true;
      row.setAttribute('data-yg-session', session.id);

      const icon = chatData.icons[session.id];
      let iconElement = row.querySelector('.yg-chat-icon');
      if (icon) {
        if (!iconElement) {
          iconElement = document.createElement('span');
          iconElement.className = 'yg-chat-icon';
          const titleElement = row.querySelector('span[dir="auto"]');
          const holder = titleElement && titleElement.parentElement;
          if (holder) holder.insertBefore(iconElement, titleElement);
        }
        iconElement.textContent = icon;
      } else if (iconElement) {
        iconElement.remove();
      }

      let pin = row.querySelector('.yg-chat-pin');
      if (!pin) {
        pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'yg-chat-pin';
        pin.addEventListener('mousedown', function (event) {
          event.stopPropagation();
        });
        pin.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopPropagation();
          const current = findSessionForRow(row);
          if (current) togglePin(current);
        });
        row.appendChild(pin);
      }
      const pinned = !!chatData.pins[session.id];
      pin.classList.toggle('pinned', pinned);
      pin.innerHTML = pinned ? ICONS.unpin : ICONS.pin;
      pin.setAttribute('title', pinned ? 'Открепить чат' : 'Закрепить чат');
      pin.setAttribute('aria-label', pinned ? 'Открепить чат' : 'Закрепить чат');
      row.classList.toggle('yg-pinned-row', pinned);
    });
  }

  function renderPins() {
    const scroll = document.querySelector('[data-slot="sidebar-inbox-scroll"]');
    if (!scroll) return;
    const pins = Object.keys(chatData.pins)
      .map(function (id) {
        return chatData.pins[id];
      })
      .filter(function (pin) {
        return pin && typeof pin === 'object';
      })
      .sort(function (a, b) {
        return (b.at || 0) - (a.at || 0);
      });

    let group = document.getElementById('yagodka-pins');
    if (!pins.length) {
      if (group) group.remove();
      return;
    }
    if (!group) {
      group = document.createElement('div');
      group.id = 'yagodka-pins';
      group.className = 'yg-pins';
      scroll.insertBefore(group, scroll.firstChild);
    } else if (group.parentElement !== scroll) {
      scroll.insertBefore(group, scroll.firstChild);
    }

    const signature = pins
      .map(function (pin) {
        return (
          pin.id + '|' + (chatData.icons[pin.id] || '') + '|' + (pin.title || '') + '|' + (pin.dir || '')
        );
      })
      .join('~');
    if (group.getAttribute('data-signature') === signature) return;
    group.setAttribute('data-signature', signature);
    group.textContent = '';

    const head = document.createElement('div');
    head.className = 'yg-pins-head';
    const headLabel = document.createElement('span');
    headLabel.textContent = 'Закреплённые';
    head.appendChild(headLabel);
    group.appendChild(head);

    pins.forEach(function (pin) {
      const row = document.createElement('div');
      row.className = 'yg-pins-row';
      row.setAttribute('role', 'button');
      row.setAttribute('tabindex', '0');
      row.setAttribute('title', pin.title || '');

      const icon = document.createElement('span');
      icon.className = 'yg-pins-icon';
      icon.textContent = chatData.icons[pin.id] || '📌';

      const copy = document.createElement('span');
      copy.className = 'yg-pins-copy';
      const title = document.createElement('span');
      title.className = 'yg-pins-title';
      title.textContent = pin.title || 'Чат';
      const project = document.createElement('span');
      project.className = 'yg-pins-project';
      project.textContent = pin.dir || '';
      copy.appendChild(title);
      if (pin.dir) copy.appendChild(project);

      const unpin = document.createElement('button');
      unpin.type = 'button';
      unpin.className = 'yg-pins-unpin';
      unpin.setAttribute('title', 'Открепить');
      unpin.setAttribute('aria-label', 'Открепить');
      unpin.innerHTML = ICONS.unpin;
      unpin.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        unpinSession(pin.id);
      });

      row.addEventListener('click', function () {
        navigateToSession(pin.id);
      });
      row.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          navigateToSession(pin.id);
        }
      });

      row.appendChild(icon);
      row.appendChild(copy);
      row.appendChild(unpin);
      group.appendChild(row);
    });
  }

  function togglePin(session) {
    if (chatData.pins[session.id]) {
      unpinSession(session.id);
      return;
    }
    chatData.pins[session.id] = {
      id: session.id,
      title: session.title || 'Чат',
      dir: directoryName(session.location && session.location.directory),
      at: Date.now()
    };
    saveChatData();
    decorateRows();
    renderPins();
    toast('Чат закреплён');
  }

  function unpinSession(id) {
    if (!chatData.pins[id]) return;
    delete chatData.pins[id];
    saveChatData();
    decorateRows();
    renderPins();
    toast('Чат откреплён');
  }

  function openChatMenu(session, x, y) {
    closeChatMenu();
    chatMenu = document.createElement('div');
    chatMenu.className = 'yg-chat-menu';
    chatMenu.setAttribute('role', 'menu');

    const title = document.createElement('div');
    title.className = 'yg-chat-menu-title';
    title.textContent = session.title || 'Чат';
    chatMenu.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'yg-chat-menu-grid';
    CHAT_EMOJIS.forEach(function (emoji) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'yg-chat-emoji';
      button.textContent = emoji;
      button.addEventListener('click', function () {
        chatData.icons[session.id] = emoji;
        saveChatData();
        decorateRows();
        renderPins();
        closeChatMenu();
        toast('Иконка чата обновлена');
      });
      grid.appendChild(button);
    });
    chatMenu.appendChild(grid);

    const actions = document.createElement('div');
    actions.className = 'yg-chat-menu-actions';

    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'yg-chat-menu-action';
    clear.textContent = 'Без иконки';
    clear.addEventListener('click', function () {
      delete chatData.icons[session.id];
      saveChatData();
      decorateRows();
      renderPins();
      closeChatMenu();
    });

    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'yg-chat-menu-action';
    const pinned = !!chatData.pins[session.id];
    pin.textContent = pinned ? 'Открепить чат' : 'Закрепить чат';
    pin.addEventListener('click', function () {
      togglePin(session);
      closeChatMenu();
    });

    actions.appendChild(clear);
    actions.appendChild(pin);
    chatMenu.appendChild(actions);

    document.body.appendChild(chatMenu);
    const rect = chatMenu.getBoundingClientRect();
    const left = Math.min(Math.max(8, x), window.innerWidth - rect.width - 8);
    const top = Math.min(Math.max(8, y), window.innerHeight - rect.height - 8);
    chatMenu.style.left = left + 'px';
    chatMenu.style.top = top + 'px';
  }

  function closeChatMenu() {
    if (chatMenu) {
      chatMenu.remove();
      chatMenu = null;
    }
  }

  function navigateToSession(id) {
    const marker = location.pathname.indexOf('/session/');
    const prefix =
      marker >= 0
        ? location.pathname.slice(0, marker)
        : '/server/' + btoa(location.origin).replace(/=+$/, '');
    location.assign(prefix + '/session/' + encodeURIComponent(id));
  }

  // ------------------------------------------------------------------- duo
  // A duo is one ordinary OpenCode session that switches between two fixed
  // agents: a designer (style interview + 21st.dev references) and a coder.
  // Both roles have their own model. The choice appears when the user starts a
  // new chat; the titlebar pill hands the brief over and back.

  const DUO_STORAGE = 'yagodka.duo.v1';
  const DUO_MODELS_STORAGE = 'yagodka.duoModels.v1';
  const DUO_DESIGNER = 'fat-racoon-designer';
  const DUO_CODER = 'fat-racoon-coder';
  const DUO_ICON_SINGLE =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M4.5 5.5h15v10.2H9.2L4.5 19V5.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M8 9.2h8M8 12.3h5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
    '</svg>';
  const DUO_ICON_PAIR =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<circle cx="9" cy="8.2" r="3" stroke="currentColor" stroke-width="1.5"/>' +
      '<path d="M3.6 19c.3-3 2.5-5 5.4-5s5.1 2 5.4 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
      '<circle cx="17.2" cy="9.4" r="2.2" stroke="currentColor" stroke-width="1.4"/>' +
      '<path d="M15.4 14.6c2.7 0 4.7 1.7 5 4.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>' +
    '</svg>';

  let duoRecords = loadDuoRecords();
  let duoModal = null;
  let duoPill = null;
  let duoStep = 'choice';
  let duoCatalog = null;
  let duoInfo = { id: null, at: 0, agent: null, model: null };
  let duoBusy = false;
  let duoSwitching = false;
  let duoCreating = false;

  function loadDuoRecords() {
    try {
      const raw = localStorage.getItem(DUO_STORAGE);
      const data = raw ? JSON.parse(raw) : null;
      return data && typeof data === 'object' ? data : {};
    } catch (error) {
      return {};
    }
  }

  function saveDuoRecords() {
    try {
      const keys = Object.keys(duoRecords);
      if (keys.length > 30) {
        keys
          .sort(function (a, b) {
            return (duoRecords[b].createdAt || 0) - (duoRecords[a].createdAt || 0);
          })
          .slice(30)
          .forEach(function (key) {
            delete duoRecords[key];
          });
      }
      localStorage.setItem(DUO_STORAGE, JSON.stringify(duoRecords));
    } catch (error) {}
  }

  function duoRecord(id) {
    return id && duoRecords[id] ? duoRecords[id] : null;
  }

  function savedDuoModels() {
    try {
      const raw = localStorage.getItem(DUO_MODELS_STORAGE);
      const data = raw ? JSON.parse(raw) : null;
      if (!data || !data.designer || !data.coder) return null;
      return data;
    } catch (error) {
      return null;
    }
  }

  function duoFetch(path, options) {
    const init = options || {};
    init.credentials = 'same-origin';
    init.headers = Object.assign({ accept: 'application/json' }, init.headers || {});
    return fetch(path, init);
  }

  function duoPost(path, body) {
    return duoFetch(path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body)
    });
  }

  function duoJson(response) {
    return response.text().then(function (text) {
      let payload = null;
      try {
        payload = text ? JSON.parse(text) : null;
      } catch (error) {}
      if (!response.ok) {
        const detail =
          payload && payload.error && payload.error.message
            ? payload.error.message
            : payload && payload.message
              ? payload.message
              : 'HTTP ' + response.status;
        throw new Error(detail);
      }
      return payload;
    });
  }

  function duoLocation() {
    const id = currentSessionId();
    const session =
      sessionCache &&
      sessionCache.find(function (item) {
        return item.id === id;
      });
    if (session && session.location && session.location.directory) {
      return Promise.resolve(session.location.directory);
    }
    return duoFetch('/api/session')
      .then(duoJson)
      .then(function (payload) {
        const list = payload && payload.data ? payload.data : [];
        if (list.length && list[0].location && list[0].location.directory) {
          return list[0].location.directory;
        }
        return duoFetch('/api/location')
          .then(duoJson)
          .then(function (location) {
            if (location && location.directory) return location.directory;
            throw new Error('Не удалось определить папку проекта');
          });
      });
  }

  function currentSessionModel() {
    const id = currentSessionId();
    if (!id) return null;
    const session =
      sessionCache &&
      sessionCache.find(function (item) {
        return item.id === id;
      });
    if (session && session.model) return session.model;
    if (duoInfo.id === id && duoInfo.model) return duoInfo.model;
    return null;
  }

  function variantId(variant) {
    return typeof variant === 'string' ? variant : variant && variant.id ? variant.id : '';
  }

  function buildDuoCatalog() {
    if (duoCatalog) return Promise.resolve(duoCatalog);
    return Promise.all([
      duoFetch('/api/model').then(duoJson),
      duoFetch('/api/provider')
        .then(duoJson)
        .catch(function () {
          return null;
        })
    ]).then(function (results) {
      const models = (results[0] && results[0].data ? results[0].data : []).filter(
        function (model) {
          return (
            model &&
            model.type === 'chat' &&
            (!model.capabilities || model.capabilities.tools !== false)
          );
        }
      );
      const providers = {};
      const providerList = results[1] && results[1].data ? results[1].data : [];
      providerList.forEach(function (provider) {
        if (provider && provider.id) providers[provider.id] = provider.name || provider.id;
      });
      const choices = [];
      models.forEach(function (model) {
        const variants = Array.isArray(model.variants)
          ? model.variants
              .map(variantId)
              .filter(function (id) {
                return id && id !== 'none';
              })
          : [];
        if (!variants.length) {
          choices.push({
            ref: { providerID: model.providerID, id: model.id },
            model: model,
            variant: ''
          });
        } else {
          variants.forEach(function (id) {
            choices.push({
              ref: { providerID: model.providerID, id: model.id, variant: id },
              model: model,
              variant: id
            });
          });
        }
      });
      choices.sort(function (a, b) {
        const aFree = /free/i.test(a.model.name || '') ? 0 : 1;
        const bFree = /free/i.test(b.model.name || '') ? 0 : 1;
        if (aFree !== bFree) return aFree - bFree;
        const aProvider = (providers[a.ref.providerID] || a.ref.providerID).toLowerCase();
        const bProvider = (providers[b.ref.providerID] || b.ref.providerID).toLowerCase();
        if (aProvider !== bProvider) return aProvider < bProvider ? -1 : 1;
        const aName = (a.model.name || '').toLowerCase();
        const bName = (b.model.name || '').toLowerCase();
        if (aName !== bName) return aName < bName ? -1 : 1;
        return String(a.variant).localeCompare(String(b.variant));
      });
      duoCatalog = { models: models, providers: providers, choices: choices };
      return duoCatalog;
    });
  }

  function duoModelLabel(ref) {
    if (!ref || !ref.id) return 'модель не выбрана';
    if (duoCatalog) {
      const choice = duoCatalog.choices.find(function (item) {
        return item.ref.providerID === ref.providerID && item.ref.id === ref.id;
      });
      if (choice) {
        return choice.model.name + (ref.variant ? ' · ' + ref.variant : '');
      }
    }
    return ref.id + (ref.variant ? ' · ' + ref.variant : '');
  }

  function duoDefaults() {
    const saved = savedDuoModels();
    if (saved) return saved;
    const current = currentSessionModel();
    const ref =
      current && current.providerID && current.id
        ? {
            providerID: current.providerID,
            id: current.id,
            variant: current.variant || ''
          }
        : null;
    const fallback = duoCatalog && duoCatalog.choices.length ? duoCatalog.choices[0].ref : null;
    return { designer: ref || fallback, coder: ref || fallback };
  }

  function duoRefFromSelect(select) {
    if (!select || !select.value) return null;
    try {
      const ref = JSON.parse(select.value);
      if (!ref || !ref.providerID || !ref.id) return null;
      return ref;
    } catch (error) {
      return null;
    }
  }

  function fillDuoModels() {
    if (!duoModal || !duoCatalog) return;
    const defaults = duoDefaults();
    ['designer', 'coder'].forEach(function (role) {
      const select = duoModal.querySelector('[data-duo-model="' + role + '"]');
      if (!select) return;
      select.textContent = '';
      duoCatalog.choices.forEach(function (choice) {
        const option = document.createElement('option');
        option.value = JSON.stringify(choice.ref);
        const provider = duoCatalog.providers[choice.ref.providerID] || choice.ref.providerID;
        option.textContent =
          provider +
          ' · ' +
          choice.model.name +
          (choice.variant ? ' · ' + choice.variant : '');
        select.appendChild(option);
      });
      const target = defaults[role];
      let index = -1;
      if (target) {
        index = duoCatalog.choices.findIndex(function (choice) {
          return (
            choice.ref.providerID === target.providerID &&
            choice.ref.id === target.id &&
            (choice.ref.variant || '') === (target.variant || '')
          );
        });
        if (index < 0) {
          index = duoCatalog.choices.findIndex(function (choice) {
            return choice.ref.providerID === target.providerID && choice.ref.id === target.id;
          });
        }
      }
      if (index < 0) index = 0;
      if (index >= 0) select.selectedIndex = index;
    });
  }

  function setDuoError(message) {
    if (!duoModal) return;
    const error = duoModal.querySelector('[data-duo-error]');
    if (!error) return;
    error.hidden = !message;
    error.textContent = message || '';
  }

  function updateDuoStart() {
    if (!duoModal) return;
    const start = duoModal.querySelector('[data-duo-start]');
    if (!start) return;
    start.disabled = duoCreating || !duoCatalog || !duoCatalog.choices.length;
    start.textContent = duoCreating ? 'Создаём…' : 'Начать дуэт';
  }

  function showDuoStep(step) {
    if (!duoModal) return;
    duoStep = step === 'setup' ? 'setup' : 'choice';
    Array.prototype.forEach.call(
      duoModal.querySelectorAll('[data-duo-step]'),
      function (element) {
        element.hidden = element.getAttribute('data-duo-step') !== duoStep;
      }
    );
    const title = duoModal.querySelector('[data-duo-title]');
    const sub = duoModal.querySelector('[data-duo-sub]');
    if (title) {
      title.textContent = duoStep === 'setup' ? 'Настрой дуэт' : 'Как работаем?';
    }
    if (sub) {
      sub.textContent =
        duoStep === 'setup'
          ? 'Выбери модели для дизайнера и кодера. Потом опиши задачу в чате.'
          : 'Один ИИ или пара: дизайнер придумает стиль, кодер реализует.';
    }
    if (duoStep === 'setup') {
      setDuoError('');
      updateDuoStart();
      buildDuoCatalog()
        .then(function () {
          fillDuoModels();
          updateDuoStart();
          const first = duoModal.querySelector('[data-duo-model="designer"]');
          if (first) first.focus();
        })
        .catch(function (error) {
          setDuoError(
            'Не удалось загрузить модели: ' +
              (error && error.message ? error.message : 'ошибка')
          );
          updateDuoStart();
        });
    }
  }

  function openDuoModal() {
    ensureDuo();
    if (!duoModal || !uiHost) return;
    duoCreating = false;
    duoSwitching = false;
    setDuoError('');
    showDuoStep('choice');
    uiHost.classList.add('duo-open');
    duoModal.setAttribute('aria-hidden', 'false');
    browserOverlayQueuedCheck();
    const first = duoModal.querySelector('[data-duo-mode="single"]');
    if (first) {
      window.setTimeout(function () {
        try {
          first.focus();
        } catch (error) {}
      }, 40);
    }
  }

  function closeDuoModal() {
    if (!uiHost || !duoModal) return;
    uiHost.classList.remove('duo-open');
    duoModal.setAttribute('aria-hidden', 'true');
    browserOverlayQueuedCheck();
    if (!duoCreating) showDuoStep('choice');
  }

  function createDuoSession(mode) {
    if (duoCreating) return;
    if (mode === 'duo' && (!duoCatalog || !duoCatalog.choices.length)) {
      setDuoError('Модели ещё загружаются. Подожди секунду.');
      return;
    }
    const designerSelect = duoModal.querySelector('[data-duo-model="designer"]');
    const coderSelect = duoModal.querySelector('[data-duo-model="coder"]');
    const designerRef = mode === 'duo' ? duoRefFromSelect(designerSelect) : null;
    const coderRef = mode === 'duo' ? duoRefFromSelect(coderSelect) : null;
    if (mode === 'duo' && (!designerRef || !coderRef)) {
      setDuoError('Выбери обе модели.');
      return;
    }
    duoCreating = true;
    setDuoError('');
    updateDuoStart();
    duoLocation()
      .then(function (directory) {
        if (!directory) throw new Error('Не удалось определить папку проекта');
        const body = { location: { directory: directory } };
        if (mode === 'duo') {
          body.agent = DUO_DESIGNER;
          body.model = designerRef;
          body.title = 'Дуэт';
        } else {
          const id = currentSessionId();
          const session =
            sessionCache &&
            sessionCache.find(function (item) {
              return item.id === id;
            });
          const agent = session && session.agent;
          const model = currentSessionModel();
          if (agent && agent.indexOf('fat-racoon-') !== 0) body.agent = agent;
          if (model) body.model = model;
        }
        return duoPost('/api/session', body)
          .then(duoJson)
          .then(function (payload) {
            const session = payload && payload.data ? payload.data : payload;
            if (!session || !session.id) throw new Error('Сервер не вернул id сессии');
            if (mode === 'duo') {
              duoRecords[session.id] = {
                designer: designerRef,
                coder: coderRef,
                pass: 0,
                createdAt: Date.now()
              };
              saveDuoRecords();
              try {
                localStorage.setItem(
                  DUO_MODELS_STORAGE,
                  JSON.stringify({ designer: designerRef, coder: coderRef })
                );
              } catch (error) {}
            }
            duoCreating = false;
            closeDuoModal();
            navigateToSession(session.id);
          });
      })
      .catch(function (error) {
        duoCreating = false;
        updateDuoStart();
        const message = error && error.message ? error.message : 'Не удалось создать сессию';
        setDuoError(message);
        toast('Не удалось создать сессию');
      });
  }

  function isSessionActive(payload, id) {
    const data = payload && payload.data;
    if (!data) return false;
    if (Array.isArray(data)) {
      return data.some(function (item) {
        return item && (item.id === id || item.sessionID === id);
      });
    }
    return !!data[id];
  }

  function paintDuoPill(id, record) {
    if (!duoPill) return;
    const agent = duoInfo.agent;
    const role =
      agent === DUO_CODER ? 'coder' : agent === DUO_DESIGNER ? 'designer' : 'duo';
    const model =
      duoInfo.model || (role === 'coder' ? record.coder : record.designer);
    duoPill.classList.toggle('coder', role === 'coder');
    duoPill.classList.toggle('busy', duoBusy);
    const roleElement = duoPill.querySelector('[data-duo-role]');
    const modelElement = duoPill.querySelector('[data-duo-model]');
    const action = duoPill.querySelector('[data-duo-handoff]');
    if (roleElement) {
      roleElement.textContent =
        role === 'coder' ? 'Кодер' : role === 'designer' ? 'Дизайнер' : 'Дуэт';
    }
    if (modelElement) modelElement.textContent = duoModelLabel(model);
    if (action) {
      const known = role === 'coder' || role === 'designer';
      action.textContent = role === 'coder' ? 'Дизайнеру →' : 'Кодеру →';
      action.disabled = !known || duoBusy || duoSwitching;
      action.title = !known
        ? 'Определяем роль…'
        : duoBusy
          ? 'Агент ещё работает'
          : role === 'coder'
            ? 'Отдать дизайнеру на одну правку'
            : 'Передать бриф кодеру';
    }
  }

  function renderDuo(force) {
    if (!duoPill) return;
    const id = currentSessionId();
    const record = duoRecord(id);
    if (!id || !record) {
      duoPill.classList.remove('on');
      duoPill.setAttribute('aria-hidden', 'true');
      return;
    }
    duoPill.classList.add('on');
    duoPill.setAttribute('aria-hidden', 'false');
    const now = Date.now();
    if (force || duoInfo.id !== id || now - duoInfo.at > 3500) {
      if (duoInfo.id !== id) {
        duoInfo.agent = null;
        duoInfo.model = null;
        duoBusy = false;
      }
      duoInfo.id = id;
      duoInfo.at = now;
      Promise.all([
        duoFetch('/api/session/' + encodeURIComponent(id))
          .then(duoJson)
          .catch(function () {
            return null;
          }),
        duoFetch('/api/session/active')
          .then(duoJson)
          .catch(function () {
            return null;
          })
      ]).then(function (results) {
        if (currentSessionId() !== id) return;
        const session =
          results[0] && results[0].data ? results[0].data : results[0];
        if (session && session.agent) {
          duoInfo.agent = session.agent;
          duoInfo.model = session.model || null;
        }
        duoBusy = isSessionActive(results[1], id);
        duoInfo.at = Date.now();
        paintDuoPill(id, record);
      });
    } else {
      paintDuoPill(id, record);
    }
  }

  function duoHandoff() {
    const id = currentSessionId();
    const record = duoRecord(id);
    if (!id || !record || duoBusy || duoSwitching) return;
    const toCoder = duoInfo.agent !== DUO_CODER;
    const targetAgent = toCoder ? DUO_CODER : DUO_DESIGNER;
    const targetModel = toCoder ? record.coder : record.designer;
    const prompt = toCoder
      ? record.pass
        ? 'Кодер, внеси одну правку по последнему замечанию дизайнера. Не начинай новый рефакторинг.'
        : 'Кодер, реализуй задачу из этого чата по брифу дизайнера. Если пользователь ещё не выбрал направление, выбери лучшее из предложенных и коротко скажи почему. Работай в проекте, запусти проверки и покажи, что изменил.'
      : 'Дизайнер, посмотри результат кодера в этом чате. Дай одно конкретное замечание по выбранному направлению: что исправить и почему. Не переписывай код и не начинай новый стилевой опрос.';
    duoSwitching = true;
    paintDuoPill(id, record);
    duoPost('/api/session/' + encodeURIComponent(id) + '/agent', {
      agent: targetAgent
    })
      .then(duoJson)
      .then(function () {
        return duoPost('/api/session/' + encodeURIComponent(id) + '/model', {
          model: targetModel
        });
      })
      .then(duoJson)
      .then(function () {
        return duoPost('/api/session/' + encodeURIComponent(id) + '/prompt', {
          text: prompt
        });
      })
      .then(duoJson)
      .then(function () {
        duoInfo.agent = targetAgent;
        duoInfo.model = targetModel;
        duoInfo.at = Date.now();
        duoBusy = true;
        if (toCoder) {
          record.pass = (record.pass || 0) + 1;
          saveDuoRecords();
        }
        duoSwitching = false;
        paintDuoPill(id, record);
        toast(toCoder ? 'Бриф передан кодеру' : 'Дизайнер смотрит результат');
      })
      .catch(function (error) {
        duoSwitching = false;
        paintDuoPill(id, record);
        toast(
          'Не удалось переключить роль: ' +
            (error && error.message ? error.message : 'ошибка')
        );
      });
  }

  function ensureDuo() {
    if (!shadow) return;
    if (duoModal && shadow.contains(duoModal)) return;
    duoModal = document.createElement('div');
    duoModal.className = 'duo-modal';
    duoModal.setAttribute('aria-hidden', 'true');
    duoModal.innerHTML =
      '<div class="duo-scrim" data-duo-scrim></div>' +
      '<div class="duo-card" role="dialog" aria-modal="true" aria-labelledby="duo-title">' +
        '<button type="button" class="duo-close" data-duo-close aria-label="Закрыть">×</button>' +
        '<div class="duo-eyebrow">Новая сессия</div>' +
        '<h2 class="duo-title" id="duo-title" data-duo-title>Как работаем?</h2>' +
        '<p class="duo-sub" data-duo-sub>Один ИИ или пара: дизайнер придумает стиль, кодер реализует.</p>' +
        '<div class="duo-choice" data-duo-step="choice">' +
          '<button type="button" class="duo-option" data-duo-mode="single">' +
            '<span class="duo-option-icon">' + DUO_ICON_SINGLE + '</span>' +
            '<span class="duo-option-copy"><b>Один ИИ</b><small>Обычный чат с текущей моделью и агентом.</small></span>' +
          '</button>' +
          '<button type="button" class="duo-option" data-duo-mode="duo">' +
            '<span class="duo-option-icon pair">' + DUO_ICON_PAIR + '</span>' +
            '<span class="duo-option-copy"><b>Дуэт</b><small>Дизайнер спросит стиль и найдёт референсы, кодер реализует.</small></span>' +
          '</button>' +
        '</div>' +
        '<div class="duo-hint" data-duo-step="choice">Shift+клик по «Новая сессия» — сразу обычный чат.</div>' +
        '<div class="duo-setup" data-duo-step="setup" hidden>' +
          '<div class="duo-models">' +
            '<label class="duo-field">Модель дизайнера<select data-duo-model="designer"></select></label>' +
            '<label class="duo-field">Модель кодера<select data-duo-model="coder"></select></label>' +
          '</div>' +
          '<p class="duo-note">Дизайнер не правит файлы. Кодер получает бриф и работает в проекте. Модели можно сменить позже в композере.</p>' +
          '<div class="duo-error" data-duo-error hidden></div>' +
          '<div class="duo-actions">' +
            '<button type="button" class="duo-back" data-duo-back>Назад</button>' +
            '<button type="button" class="duo-start" data-duo-start>Начать дуэт</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    shadow.appendChild(duoModal);

    duoPill = document.createElement('div');
    duoPill.className = 'duo-pill';
    duoPill.setAttribute('aria-hidden', 'true');
    duoPill.innerHTML =
      '<span class="duo-pill-dot" aria-hidden="true"></span>' +
      '<span class="duo-pill-role" data-duo-role>Дизайнер</span>' +
      '<span class="duo-pill-sep" aria-hidden="true">·</span>' +
      '<span class="duo-pill-model" data-duo-model>—</span>' +
      '<button type="button" class="duo-pill-action" data-duo-handoff>Кодеру →</button>';
    const titlebar = shadow.querySelector('.tb');
    if (titlebar) {
      const actions = titlebar.querySelector('.tb-actions');
      if (actions) titlebar.insertBefore(duoPill, actions);
      else titlebar.appendChild(duoPill);
    }

    duoModal.addEventListener('click', function (event) {
      if (event.target === duoModal || event.target === duoModal.querySelector('[data-duo-scrim]')) {
        closeDuoModal();
      }
    });
    const close = duoModal.querySelector('[data-duo-close]');
    if (close) close.addEventListener('click', closeDuoModal);
    const back = duoModal.querySelector('[data-duo-back]');
    if (back) {
      back.addEventListener('click', function () {
        showDuoStep('choice');
      });
    }
    Array.prototype.forEach.call(
      duoModal.querySelectorAll('[data-duo-mode]'),
      function (button) {
        button.addEventListener('click', function () {
          const mode = button.getAttribute('data-duo-mode');
          if (mode === 'duo') {
            showDuoStep('setup');
          } else {
            createDuoSession('single');
          }
        });
      }
    );
    const start = duoModal.querySelector('[data-duo-start]');
    if (start) {
      start.addEventListener('click', function () {
        createDuoSession('duo');
      });
    }
    const handoff = duoPill.querySelector('[data-duo-handoff]');
    if (handoff) handoff.addEventListener('click', duoHandoff);

    window.addEventListener(
      'keydown',
      function (event) {
        if (event.key !== 'Escape' || !uiHost || !uiHost.classList.contains('duo-open')) {
          return;
        }
        event.preventDefault();
        closeDuoModal();
      },
      true
    );
  }

  function watchDuo() {
    document.addEventListener(
      'click',
      function (event) {
        const target = event.target;
        if (!target || !target.closest) return;
        const button = target.closest('button[data-action="vertical-tabs-new-session"]');
        if (!button || event.shiftKey) return;
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        openDuoModal();
      },
      true
    );
    document.addEventListener(
      'click',
      function (event) {
        const target = event.target;
        if (!target || !target.closest) return;
        if (target.closest('button[data-slot="sidebar-inbox-item"]')) {
          window.setTimeout(renderDuo, 120);
        }
      },
      true
    );
    window.addEventListener(
      'keydown',
      function (event) {
        if (
          !event.ctrlKey ||
          event.altKey ||
          event.metaKey ||
          event.shiftKey ||
          event.repeat
        ) {
          return;
        }
        if (String(event.key).toLowerCase() !== 't') return;
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        openDuoModal();
      },
      true
    );
    window.addEventListener('popstate', function () {
      window.setTimeout(renderDuo, 80);
    });
    ['pushState', 'replaceState'].forEach(function (name) {
      const original = history[name];
      if (typeof original !== 'function' || original.__yagodkaDuo) return;
      const wrapped = function () {
        const result = original.apply(this, arguments);
        window.setTimeout(renderDuo, 80);
        return result;
      };
      wrapped.__yagodkaDuo = true;
      history[name] = wrapped;
    });
    window.setInterval(function () {
      renderDuo(false);
    }, 4000);
    buildDuoCatalog()
      .then(function () {
        renderDuo(false);
      })
      .catch(function () {});
    renderDuo(true);
  }

  // --------------------------------------------------- secret auto-continue

  const LIMIT_SELECTOR =
    '[data-kind="session-error-card"], [data-component="session-error"], [data-slot="session-error"]';
  let limitObserver = null;

  function currentSessionId() {
    const match = location.pathname.match(/\/session\/([^/?#]+)/);
    return match ? decodeURIComponent(match[1]) : null;
  }

  function lastKnownSessionId() {
    const current = currentSessionId();
    if (current) {
      try {
        if (localStorage.getItem('yagodka.lastSession') !== current) {
          localStorage.setItem('yagodka.lastSession', current);
        }
      } catch (error) {}
      return current;
    }
    try {
      return localStorage.getItem('yagodka.lastSession') || null;
    } catch (error) {
      return null;
    }
  }

  function isLimitMessage(text) {
    if (!text) return false;
    const lower = String(text).toLowerCase();
    if (/context|контекст/.test(lower)) return false;
    return /(rate.?limit|usage.?limit|quota|too many requests|limit reached|лимит|исчерпан|\b429\b)/.test(
      lower
    );
  }

  function freeResumeState() {
    try {
      const raw = JSON.parse(localStorage.getItem(FREE_RESUME_KEY) || 'null');
      if (!raw || !raw.id) return null;
      const resetAt = Number(raw.resetAt);
      if (!Number.isFinite(resetAt) || resetAt <= 0) return null;
      return {
        id: String(raw.id),
        resetAt: resetAt,
        armedAt: Number(raw.armedAt) || 0,
        attempts: Number(raw.attempts) || 0,
        nextAt: Number(raw.nextAt) || 0,
        sendingAt: Number(raw.sendingAt) || 0,
        dryRun: raw.dryRun === true
      };
    } catch (error) {
      return null;
    }
  }

  function saveFreeResume(pending) {
    try {
      localStorage.setItem(FREE_RESUME_KEY, JSON.stringify(pending));
    } catch (error) {}
  }

  function clearFreeResume() {
    try {
      localStorage.removeItem(FREE_RESUME_KEY);
    } catch (error) {}
  }

  function stopFreeResumeWatch() {
    if (!freeResumeTimer) return;
    window.clearInterval(freeResumeTimer);
    freeResumeTimer = null;
  }

  function startFreeResumeWatch() {
    if (freeResumeTimer) return;
    freeResumeTimer = window.setInterval(checkFreeResume, 5000);
    checkFreeResume();
  }

  function armFreeResume(sessionId, resetAt, source, dryRun) {
    const now = Date.now();
    let at = Number(resetAt);
    if (!Number.isFinite(at) || at <= 0) return;
    if (at > now + FREE_LIMIT_MAX_MS) return;
    // A reset time in the past would fire immediately and could loop on a
    // provider that keeps refusing; give it a short grace period instead.
    if (at <= now) at = now + 30 * 1000;
    // Fallback timestamps drift on every scan; keep the first one.
    if (
      Number.isFinite(freeLimitResetAt) &&
      freeLimitResetAt > now &&
      Math.abs(at - freeLimitResetAt) < 5000
    ) {
      at = freeLimitResetAt;
    }
    const id = sessionId ? String(sessionId) : '';
    const existing = freeResumeState();
    // A test must never turn into a real send, even if a panel or SSE event
    // arrives with a different reset time while the test is pending.
    if (existing && existing.dryRun && !dryRun) return;
    const same =
      existing &&
      existing.id === id &&
      Math.abs(existing.resetAt - at) < 5000 &&
      existing.dryRun === !!dryRun;
    // The mutation watcher calls this on every DOM change. Returning early
    // here keeps HUD writes from feeding the observer forever.
    if (same) return;

    const changed = freeLimitResetAt !== at;
    freeLimitResetAt = at;
    if (changed) {
      updateHudDetails();
      updateFreeResetPanel();
    }

    if (!state.autoContinue) return;
    if (!id) return;

    const pending = {
      id: id,
      resetAt: at,
      armedAt: now,
      attempts: 0,
      nextAt: 0,
      sendingAt: 0,
      dryRun: !!dryRun
    };
    saveFreeResume(pending);
    startFreeResumeWatch();

    if (changed || now - freeResumeToastAt > 15000) {
      freeResumeToastAt = now;
      toast(
        'Free-лимит: сброс ' + freeResetPhrase(at) + ' — продолжу сам',
        'notify'
      );
    }
  }

  function checkFreeResume() {
    const pending = freeResumeState();
    if (!pending) {
      stopFreeResumeWatch();
      return;
    }
    if (!state.autoContinue) {
      clearFreeResume();
      stopFreeResumeWatch();
      updateFreeResetPanel();
      return;
    }
    const now = Date.now();
    const stored = readStoredFreeReset();
    if (stored && stored > pending.resetAt + 5000) {
      pending.resetAt = stored;
      pending.attempts = 0;
      pending.nextAt = 0;
      pending.sendingAt = 0;
      saveFreeResume(pending);
      updateHudDetails();
      return;
    }
    if (now < pending.resetAt + 5000) return;
    if (pending.nextAt && now < pending.nextAt) return;
    if (pending.sendingAt && now - pending.sendingAt < 60000) return;
    if (pending.attempts >= FREE_RESUME_MAX_ATTEMPTS) {
      clearFreeResume();
      stopFreeResumeWatch();
      toast('Free-лимит не отпустил — автопродолжение остановлено', 'error');
      updateFreeResetPanel();
      return;
    }
    if (pending.dryRun) {
      clearFreeResume();
      stopFreeResumeWatch();
      try {
        localStorage.setItem(FREE_TEST_GUARD_KEY, String(now));
      } catch (error) {}
      toast('Тест пройден: FatRacoon отправил бы «продолжи»', 'success');
      updateFreeResetPanel();
      return;
    }
    // The app still shows the free-limit panel, so the allowance has not
    // actually returned yet. Sending now only makes the app recall the
    // prompt again, which looks like spam.
    if (document.querySelector('[data-component="session-free-limit"]')) {
      pending.nextAt = now + 30000;
      saveFreeResume(pending);
      updateFreeResetPanel();
      return;
    }
    const lastSend = Number(localStorage.getItem(FREE_SEND_GUARD_KEY)) || 0;
    if (now - lastSend < FREE_SEND_COOLDOWN_MS) {
      pending.nextAt = lastSend + FREE_SEND_COOLDOWN_MS;
      saveFreeResume(pending);
      updateFreeResetPanel();
      return;
    }
    try {
      localStorage.setItem(FREE_SEND_GUARD_KEY, String(now));
    } catch (error) {}
    pending.attempts += 1;
    pending.sendingAt = now;
    pending.nextAt = now + 45000;
    saveFreeResume(pending);
    sendFreeContinue(pending);
  }

  function sendFreeContinue(pending) {
    if (pending.dryRun) return;
    if (document.querySelector('[data-component="session-free-limit"]')) {
      const current = freeResumeState();
      if (current && current.sendingAt === pending.sendingAt) {
        current.sendingAt = 0;
        current.nextAt = Date.now() + 60000;
        saveFreeResume(current);
      }
      return;
    }
    fetch(location.origin + '/api/session/' + encodeURIComponent(pending.id) + '/prompt', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json'
      },
      body: JSON.stringify({ text: 'продолжи' })
    })
      .then(function (response) {
        if (!response.ok) throw new Error('status ' + response.status);
        const current = freeResumeState();
        if (current && current.sendingAt === pending.sendingAt) clearFreeResume();
        stopFreeResumeWatch();
        toast('Free-лимит сброшен — FatRacoon продолжил диалог', 'success');
        updateHudDetails();
      })
      .catch(function () {
        const current = freeResumeState();
        if (!current || current.sendingAt !== pending.sendingAt) return;
        current.sendingAt = 0;
        current.nextAt = Date.now() + 60000;
        saveFreeResume(current);
        toast('Пока не получилось — попробую ещё раз', 'notify');
      });
  }

  function resumeFreeLimit() {
    const pending = freeResumeState();
    if (!pending) return;
    if (!state.autoContinue) {
      clearFreeResume();
      return;
    }
    const now = Date.now();
    if (now - pending.armedAt > 48 * 60 * 60 * 1000) {
      clearFreeResume();
      return;
    }
    // Never fire an overdue resume in the first seconds after launch: give
    // the page time to settle and the user a chance to cancel.
    if (pending.resetAt <= now && !pending.nextAt) {
      pending.nextAt = now + 30 * 1000;
      saveFreeResume(pending);
    }
    freeLimitResetAt = pending.resetAt;
    startFreeResumeWatch();
    updateHudDetails();
    updateFreeResetPanel();
  }

  function watchLimitEvents() {
    if (typeof EventSource !== 'function' || limitEvents) return;
    try {
      limitEvents = new EventSource(
        location.origin +
          '/api/event?types=session.step.failed&types=session.inbox.enqueued'
      );
    } catch (error) {
      limitEvents = null;
      return;
    }
    limitEvents.onmessage = function (message) {
      let event = null;
      try {
        event = JSON.parse(message.data);
      } catch (error) {
        return;
      }
      if (!event || !event.type) return;
      if (event.type === 'session.step.failed') {
        const error = event.data && event.data.error;
        if (!error || error.type !== 'provider.free-limit') return;
        const created = Number(event.created);
        const retry = Number(error.retryAfterMs);
        const base = Number.isFinite(created) && created > 0 ? created : Date.now();
        // A zero delay is not a real reset time: the provider would refuse
        // again at once. Fall back to the same hour the app uses.
        const delay = Number.isFinite(retry) && retry > 0 ? retry : FREE_LIMIT_FALLBACK_MS;
        const at = base + delay;
        freeLimitResetAt = at;
        const sessionId =
          event.data && event.data.sessionID ? String(event.data.sessionID) : null;
        if (state.autoContinue && sessionId && sessionId === currentSessionId()) {
          armFreeResume(sessionId, at, 'event', false);
        } else {
          updateHudDetails();
          updateFreeResetPanel();
        }
        return;
      }
      if (event.type !== 'session.inbox.enqueued') return;
      const pending = freeResumeState();
      if (!pending) return;
      const item = event.data && event.data.item;
      if (!item || item.type !== 'user') return;
      if (String((event.data && event.data.sessionID) || '') !== pending.id) return;
      if (pending.sendingAt && Date.now() - pending.sendingAt < 20000) return;
      clearFreeResume();
      stopFreeResumeWatch();
      toast('Вы написали сами — автопродолжение отменено', 'info');
      updateFreeResetPanel();
    };
  }

  function watchLimits() {
    if (!document.body) return;
    const scan = function () {
      if (!state.autoContinue) return;
      if (freeResumeState()) return;
      const testAt = Number(localStorage.getItem(FREE_TEST_GUARD_KEY)) || 0;
      if (testAt && Date.now() - testAt < FREE_TEST_GUARD_MS) return;
      const freePanel = document.querySelector('[data-component="session-free-limit"]');
      if (freePanel) {
        const stored = readStoredFreeReset();
        const at =
          stored && stored >= Date.now() - 60 * 1000
            ? stored
            : Date.now() + FREE_LIMIT_FALLBACK_MS;
        armFreeResume(currentSessionId(), at, 'panel', false);
        return;
      }
      const freeAt = freeResetValue();
      if (freeAt !== null && freeAt >= Date.now() - 60 * 1000) {
        armFreeResume(currentSessionId(), freeAt, 'stored', false);
        return;
      }
      const cards = document.querySelectorAll(LIMIT_SELECTOR);
      for (let index = 0; index < cards.length; index += 1) {
        const card = cards[index];
        if (card.hasAttribute('data-yg-limit')) continue;
        if (!isLimitMessage(card.textContent)) continue;
        card.setAttribute('data-yg-limit', '');
        triggerAutoContinue();
        break;
      }
    };
    if (limitObserver) {
      scan();
      return;
    }
    limitObserver = new MutationObserver(scan);
    limitObserver.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
    scan();
  }

  function limitTracker() {
    try {
      const raw = JSON.parse(sessionStorage.getItem('yagodka.limit') || 'null');
      if (!raw || raw.launch !== boot.launchId) {
        return { launch: boot.launchId, count: 0, firstAt: 0 };
      }
      return raw;
    } catch (error) {
      return { launch: boot.launchId, count: 0, firstAt: 0 };
    }
  }

  function triggerAutoContinue() {
    const sessionId = currentSessionId();
    if (!sessionId) return;
    const tracker = limitTracker();
    const now = Date.now();
    if (!tracker.firstAt || now - tracker.firstAt > 10 * 60 * 1000) {
      tracker.firstAt = now;
      tracker.count = 0;
    }
    if (tracker.count >= 3) {
      toast('Лимит не проходит — FatRacoon остановил автопродолжение', true);
      return;
    }
    tracker.count += 1;
    try {
      sessionStorage.setItem('yagodka.limit', JSON.stringify(tracker));
      sessionStorage.setItem(
        'yagodka.continue',
        JSON.stringify({ id: sessionId, at: now })
      );
    } catch (error) {}

    toast('Лимит: перезапускаю OpenCode и продолжу чат…');
    window.setTimeout(function () {
      location.reload();
    }, 2200);
  }

  function cancelScheduledContinue() {
    autoContinueScheduled = false;
    if (autoContinueTimer) {
      window.clearTimeout(autoContinueTimer);
      autoContinueTimer = null;
    }
    try {
      sessionStorage.removeItem('yagodka.continue');
    } catch (error) {}
  }

  function resumeAutoContinue() {
    let pending = null;
    try {
      pending = JSON.parse(sessionStorage.getItem('yagodka.continue') || 'null');
    } catch (error) {
      pending = null;
    }
    if (!pending || !pending.id || Date.now() - pending.at > 2 * 60 * 1000) {
      cancelScheduledContinue();
      return;
    }
    if (!state.autoContinue) {
      cancelScheduledContinue();
      return;
    }
    if (autoContinueScheduled) return;
    if (document.querySelector('[data-component="session-free-limit"]')) {
      cancelScheduledContinue();
      return;
    }
    autoContinueScheduled = true;
    autoContinueTimer = window.setTimeout(function () {
      autoContinueTimer = null;
      autoContinueScheduled = false;
      sendContinue(pending.id, 0);
    }, 1800);
  }

  function sendContinue(sessionId, attempt) {
    if (!state.autoContinue) {
      cancelScheduledContinue();
      return;
    }
    // The free-limit panel is the app's own "allowance is gone" signal.
    // Do not fight it with a generic retry.
    if (document.querySelector('[data-component="session-free-limit"]')) {
      cancelScheduledContinue();
      return;
    }
    fetch(location.origin + '/api/session/' + encodeURIComponent(sessionId) + '/prompt', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json'
      },
      body: JSON.stringify({ text: 'продолжи' })
    })
      .then(function (response) {
        if (!response.ok) throw new Error('status ' + response.status);
        try {
          sessionStorage.removeItem('yagodka.continue');
        } catch (error) {}
        toast('FatRacoon продолжил диалог');
      })
      .catch(function () {
        if (attempt < 4) {
          window.setTimeout(function () {
            sendContinue(sessionId, attempt + 1);
          }, 5000);
          return;
        }
        try {
          sessionStorage.removeItem('yagodka.continue');
        } catch (error) {}
        toast('Не удалось продолжить чат автоматически', true);
      });
  }

  function scheduleIntroClose(delay) {
    if (introTimer) window.clearTimeout(introTimer);
    introTimer = window.setTimeout(closeIntro, delay);
  }

  function attachIntroVideo() {
    if (!uiHost || !els || !els.intro || !introVideoData) return;
    const video = els.introVideo;
    if (!video) return;
    if (video.getAttribute('src') !== introVideoData) {
      video.setAttribute('src', introVideoData);
    }
    els.intro.classList.add('video-mode', 'has-custom-bg');
    video.muted = !state.introSound;
    video.volume = 1;
    const attempt = video.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(function () {
        video.muted = true;
        const retry = video.play();
        if (retry && typeof retry.catch === 'function') retry.catch(function () {});
        if (els.introSound) {
          els.introSound.hidden = false;
          els.introSound.textContent = 'Включить звук';
        }
      });
    }
    if (state.introSound) {
      window.setTimeout(function () {
        if (!uiHost || !uiHost.classList.contains('intro-open')) return;
        video.muted = false;
        const retry = video.play();
        if (retry && typeof retry.catch === 'function') {
          retry.catch(function () {
            video.muted = true;
            if (els.introSound) {
              els.introSound.hidden = false;
              els.introSound.textContent = 'Включить звук';
            }
          });
        }
      }, 260);
    }
    if (els.introSound) {
      els.introSound.hidden = !video.muted;
      els.introSound.textContent = video.muted ? 'Включить звук' : 'Без звука';
    }
    const seconds =
      isFinite(video.duration) && video.duration > 0 ? video.duration : 5;
    scheduleIntroClose(Math.min(9000, Math.max(2400, seconds * 1000 + 250)));
  }

  function toggleIntroSound() {
    if (!els || !els.introVideo) return;
    const video = els.introVideo;
    video.muted = !video.muted;
    if (!video.muted) {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(function () {});
    }
    if (els.introSound) {
      els.introSound.textContent = video.muted ? 'Включить звук' : 'Без звука';
    }
  }

  function playIntro() {
    if (!uiHost || !els || !els.intro || !state.intro) return;
    const token = String(boot.launchId || '');
    try {
      if (token && localStorage.getItem('yagodka.intro') === token) return;
      if (token) localStorage.setItem('yagodka.intro', token);
    } catch (error) {}
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    uiHost.classList.add('intro-open');
    els.intro.setAttribute('aria-hidden', 'false');
    els.intro.classList.remove('video-mode');
    els.intro.classList.toggle('has-custom-bg', !!introVideo);
    if (els.introSound) els.introSound.hidden = true;
    scheduleIntroClose(1800);
    if (introVideo) {
      const startVideo = function () {
        if (!uiHost || !uiHost.classList.contains('intro-open')) return;
        attachIntroVideo();
      };
      if (introVideoData) {
        startVideo();
      } else {
        loadIntroVideo().then(startVideo);
      }
    }
  }

  function closeIntro() {
    if (!uiHost || !els || !els.intro) return;
    if (introTimer) {
      window.clearTimeout(introTimer);
      introTimer = null;
    }
    if (els.introVideo) {
      els.introVideo.pause();
      try {
        els.introVideo.currentTime = 0;
      } catch (error) {}
    }
    uiHost.classList.remove('intro-open');
    els.intro.setAttribute('aria-hidden', 'true');
  }

  window.__yagodkaPlayIntro = function () {
    try {
      localStorage.removeItem('yagodka.intro');
    } catch (error) {}
    if (uiHost) uiHost.classList.remove('intro-open');
    playIntro();
  };

  // The appearance controls live inside OpenCode's Settings → Appearance page.
  // Watch for that page, then mount the FatRacoon panel at the end of its body.
  function watchSettings() {
    const check = function () {
      try {
        mountSettingsPanel();
      } catch (error) {
        console.warn('FatRacoon appearance panel failed', error);
      }
    };
    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true });
    check();
  }

  function mountSettingsPanel() {
    const marker = document.querySelector(
      '.settings-tab-body [data-action="settings-color-scheme"]'
    );
    if (!marker) return;
    const body = marker.closest('.settings-tab-body');
    if (!body) return;
    if (panelHost && body.contains(panelHost)) return;
    if (!panelHost) buildSettingsPanel();
    body.appendChild(panelHost);
    syncPanel();
    syncFreeModels(false);
  }

  function loadServerInfo() {
    if (!els) return;
    els.footMeta.textContent = 'OpenCode · ' + location.host;
    fetch(location.origin + '/api/info', {
      headers: { accept: 'application/json' },
      credentials: 'same-origin'
    })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (info) {
        if (!info) return;
        const version = info.version ? 'OpenCode ' + info.version : 'OpenCode';
        els.footMeta.textContent = version + ' · ' + location.host;
      })
      .catch(function () {});
  }

  // ---------------------------------------------------------------- browser
  // The panel chrome is HTML; the page itself is a native WebView2 child that
  // Rust positions under #browser-viewport. An iframe is impossible here: the
  // OpenCode UI CSP only allows frame-src 'self' blob:.

  const BROWSER_URL_KEY = 'yagodka.browser.url';
  let browserOpen = false;
  let browserSuspended = false;
  let browserFrame = 0;
  let browserLastRect = null;
  let browserObserver = null;
  let browserOverlayObserver = null;
  let browserOverlayQueued = false;
  let browserWindowBound = false;
  let browserDockMode = false;
  let browserDockTimer = 0;
  let browserDockObserver = null;
  let browserDockQueued = false;
  let browserDockTab = null;
  let browserDockStyle = null;
  let browserDockOpening = 0;
  let browserDockPointerBound = false;
  let browserDockActive = false;
  let browserShown = false;
  let browserState = {
    url: '',
    title: '',
    loading: false,
    canBack: false,
    canForward: false,
    error: ''
  };

  function browserUI() {
    return els && els.browser && els.browserAddress ? els : null;
  }

  function browserStorageGet() {
    try {
      return window.localStorage.getItem(BROWSER_URL_KEY) || '';
    } catch (error) {
      return '';
    }
  }

  function browserStorageSet(value) {
    try {
      window.localStorage.setItem(BROWSER_URL_KEY, value);
    } catch (error) {}
  }

  function browserNormalize(raw) {
    let value = String(raw == null ? '' : raw).trim();
    if (!value) return '';
    if (/^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)(:\d+)?([/?#]|$)/i.test(value)) {
      return 'http://' + value;
    }
    if (/^\d{1,3}(\.\d{1,3}){3}(:\d+)?([/?#]|$)/.test(value)) {
      return 'http://' + value;
    }
    if (/^https?:\/\//i.test(value)) return value;
    if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return value;
    if (!/\s/.test(value) && /^[^\s/]+\.[^\s/]+/.test(value)) {
      return 'https://' + value;
    }
    return 'https://duckduckgo.com/?q=' + encodeURIComponent(value);
  }

  function browserSend(action, extra) {
    const payload = { type: 'browser', action: action };
    if (extra) {
      Object.keys(extra).forEach(function (key) {
        if (extra[key] !== undefined && extra[key] !== null) payload[key] = extra[key];
      });
    }
    send(payload);
  }

  function browserRect() {
    if (!els || !els.browserViewport) return null;
    const rect = els.browserViewport.getBoundingClientRect();
    if (!rect || rect.width < 1 || rect.height < 1) return null;
    const dpr = window.devicePixelRatio || 1;
    return {
      x: Math.round(rect.left * dpr),
      y: Math.round(rect.top * dpr),
      width: Math.round(rect.width * dpr),
      height: Math.round(rect.height * dpr)
    };
  }

  function browserSameRect(a, b) {
    return !!a && !!b && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
  }

  // The app's right-hand side region (the one «Переключить обзор» opens). The
  // browser is docked under its tab strip, so the app's own tabs stay usable.
  function browserSidePanelRoot() {
    const root = document.querySelector('[data-slot="session-review-content"]');
    if (!root || !root.isConnected) return null;
    return root;
  }

  function browserSidePanelOpen(root) {
    if (!root || !root.isConnected) return false;
    const presence = root.closest('[data-slot="session-side-panel-presence"]');
    if (presence) {
      const pr = presence.getBoundingClientRect();
      if (pr.width < 80) return false;
    }
    const rect = root.getBoundingClientRect();
    if (rect.width < 160 || rect.height < 120) return false;
    return rect.left < window.innerWidth - 120 && rect.right <= window.innerWidth + 4;
  }

  function browserSidePanelArea() {
    const root = browserSidePanelRoot();
    if (!root) return null;
    const rect = root.getBoundingClientRect();
    const bar = root.querySelector('.session-review-v2-tabs-bar');
    const barRect = bar ? bar.getBoundingClientRect() : null;
    const top = barRect && barRect.height > 4 ? barRect.bottom : rect.top + 49;
    const area = {
      left: Math.round(rect.left),
      top: Math.round(top),
      width: Math.round(rect.right - rect.left),
      height: Math.round(rect.bottom - top)
    };
    if (area.width < 160 || area.height < 120) return null;
    if (area.left >= window.innerWidth - 80) return null;
    return area;
  }

  function browserToggleExpanded() {
    const toggle = document.querySelector('[data-slot="session-review-toggle"] button');
    return !!toggle && toggle.getAttribute('aria-expanded') === 'true';
  }

  function browserDockStyleNode() {
    if (browserDockStyle && browserDockStyle.isConnected) return;
    browserDockStyle = document.getElementById('yagodka-browser-tab-style');
    if (browserDockStyle) return;
    browserDockStyle = document.createElement('style');
    browserDockStyle.id = 'yagodka-browser-tab-style';
    browserDockStyle.textContent = [
      '[data-yg-browser-tab] [data-slot="tabs-trigger-close-button"] { display: flex; opacity: 1; }',
      '[data-yg-browser-tab] [data-slot="tabs-trigger-wrapper"] { max-width: 280px; }',
      '[data-yg-browser-tab] svg { width: 16px; height: 16px; display: block; }',
      '[data-yg-browser-tab] [data-yg-browser-tab-label] { display: block; max-width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
      '[data-yg-browser-active] [data-slot="tabs-trigger"][data-selected]:not(#yg-side-browser-tab-trigger) { color: var(--v2-text-text-muted) !important; }',
      '[data-yg-browser-active] [data-slot="tabs-trigger-wrapper"]:has([data-selected]:not(#yg-side-browser-tab-trigger)) { background-color: transparent !important; }'
    ].join('\n');
    if (document.head) document.head.appendChild(browserDockStyle);
  }

  function browserDockBuildTab() {
    const wrap = document.createElement('div');
    wrap.className = 'h-full flex items-center';
    wrap.setAttribute('data-yg-browser-tab', '');
    wrap.innerHTML =
      '<div data-slot="tabs-trigger-wrapper" data-yg-browser-tab-inner class="group">' +
        '<button id="yg-side-browser-tab-trigger" type="button" role="tab" data-slot="tabs-trigger" aria-selected="false" tabindex="0">' +
          '<div class="flex items-center gap-x-2 min-w-0">' +
            '<span class="relative inline-flex size-4 shrink-0" aria-hidden="true">' + ICONS.browser + '</span>' +
            '<span class="font-sans font-medium truncate" data-yg-browser-tab-label>Браузер</span>' +
          '</div>' +
        '</button>' +
        '<div data-slot="tabs-trigger-close-button">' +
          '<button type="button" aria-label="Закрыть вкладку" data-component="icon-button-v2" data-size="small" data-variant="ghost-muted" data-yg-browser-tab-close>' +
            '<svg data-slot="icon-svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';
    wrap.addEventListener('pointerdown', function (event) {
      event.stopPropagation();
    });
    const button = wrap.querySelector('#yg-side-browser-tab-trigger');
    if (button) {
      button.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        browserActivateDock();
      });
    }
    const close = wrap.querySelector('[data-yg-browser-tab-close]');
    if (close) {
      close.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        browserClosePanel();
      });
    }
    return wrap;
  }

  function browserDockSelect(active) {
    if (!browserDockTab) return;
    const button = browserDockTab.querySelector('#yg-side-browser-tab-trigger');
    if (button) {
      if (active) {
        button.setAttribute('data-selected', '');
        button.setAttribute('aria-selected', 'true');
      } else {
        button.removeAttribute('data-selected');
        button.setAttribute('aria-selected', 'false');
      }
    }
    const root = browserSidePanelRoot();
    if (root) {
      if (active) root.setAttribute('data-yg-browser-active', '');
      else root.removeAttribute('data-yg-browser-active');
    }
  }

  function browserDockEnsureTab() {
    if (!browserDockMode || !browserOpen) return;
    const root = browserSidePanelRoot();
    if (!root) return;
    const list = root.querySelector('[data-slot="tabs-list"]');
    if (!list) return;
    browserDockStyleNode();
    if (!browserDockTab || !browserDockTab.isConnected) {
      browserDockTab = browserDockBuildTab();
    }
    const sticky = Array.prototype.find.call(list.children, function (child) {
      return child.classList && child.classList.contains('sticky');
    });
    if (browserDockTab.parentElement !== list || (sticky && browserDockTab.nextElementSibling !== sticky)) {
      list.insertBefore(browserDockTab, sticky || null);
    }
    browserDockSelect(browserDockActive);
    browserDockUpdateTab();
  }

  function browserDockRemoveTab() {
    const root = browserSidePanelRoot();
    if (root) root.removeAttribute('data-yg-browser-active');
    if (browserDockTab && browserDockTab.parentElement) {
      browserDockTab.parentElement.removeChild(browserDockTab);
    }
    browserDockTab = null;
  }

  function browserDockUpdateTab() {
    if (!browserDockTab) return;
    const label = browserDockTab.querySelector('[data-yg-browser-tab-label]');
    if (!label) return;
    const title = String(browserState.title || '').replace(/\s+/g, ' ').trim();
    const text = title || 'Браузер';
    if (label.textContent !== text) label.textContent = text;
    label.title = text;
  }

  function browserDockApply(area) {
    if (!els.browser) return;
    const style = els.browser.style;
    if (style.left !== area.left + 'px') style.left = area.left + 'px';
    if (style.top !== area.top + 'px') style.top = area.top + 'px';
    if (style.width !== area.width + 'px') style.width = area.width + 'px';
    if (style.height !== area.height + 'px') style.height = area.height + 'px';
  }

  function browserDockCheck(force) {
    if (!browserOpen || !browserDockMode) return;
    const root = browserSidePanelRoot();
    if (!root || !browserSidePanelOpen(root)) {
      if (!force) browserClosePanel();
      return;
    }
    const area = browserSidePanelArea();
    if (!area) {
      if (!force) browserClosePanel();
      return;
    }
    browserDockEnsureTab();
    if (!browserDockActive) return;
    browserDockApply(area);
    if (!browserSuspended) browserScheduleBounds();
  }

  function browserDockPointer(event) {
    if (!browserOpen || !browserDockMode) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('#yagodka-ui')) return;
    if (target.closest('[data-yg-browser-tab]')) return;
    if (target.closest('[data-slot="session-review-toggle"]')) {
      browserClosePanel();
      return;
    }
    if (
      target.closest('[data-slot="tabs-trigger"]') ||
      target.closest('[aria-label="Добавить вкладку"]') ||
      target.closest('[aria-label="Закрыть вкладку"]')
    ) {
      browserDeactivateDock();
    }
  }

  function browserDockQueueCheck() {
    if (browserDockQueued) return;
    browserDockQueued = true;
    window.requestAnimationFrame(function () {
      browserDockQueued = false;
      browserDockCheck();
    });
  }

  function browserStartDockWatch() {
    browserStopDockWatch();
    const root = browserSidePanelRoot();
    if (root && typeof window.ResizeObserver === 'function') {
      browserDockObserver = new ResizeObserver(function () {
        browserDockQueueCheck();
      });
      browserDockObserver.observe(root);
      const bar = root.querySelector('.session-review-v2-tabs-bar');
      if (bar) browserDockObserver.observe(bar);
      const presence = root.closest('[data-slot="session-side-panel-presence"]');
      if (presence) browserDockObserver.observe(presence);
    }
    if (!browserDockPointerBound) {
      browserDockPointerBound = true;
      document.addEventListener('pointerdown', browserDockPointer, true);
    }
    browserDockTimer = window.setInterval(function () {
      browserDockCheck();
    }, 200);
  }

  function browserStopDockWatch() {
    if (browserDockTimer) {
      window.clearInterval(browserDockTimer);
      browserDockTimer = 0;
    }
    if (browserDockObserver) {
      browserDockObserver.disconnect();
      browserDockObserver = null;
    }
    if (browserDockPointerBound) {
      browserDockPointerBound = false;
      document.removeEventListener('pointerdown', browserDockPointer, true);
    }
  }

  function browserUpdateUI() {
    if (!browserUI()) return;
    els.browserBack.disabled = !browserState.canBack;
    els.browserForward.disabled = !browserState.canForward;
    els.browserProgress.classList.toggle('on', !!browserState.loading);
    els.browserPage.textContent = browserState.title || '';
    els.browserPage.title = browserState.title || '';
    if (shadow.activeElement !== els.browserAddress) {
      els.browserAddress.value = browserState.url || '';
    }
    const error = browserState.error || '';
    const showEmpty = !browserState.url || !!error;
    els.browserEmpty.hidden = !showEmpty;
    if (error) {
      els.browserEmptyText.textContent = error;
      els.browserEmptyText.classList.add('error');
    } else {
      els.browserEmptyText.textContent = browserState.url
        ? 'Загрузка страницы…'
        : 'Введи адрес сайта или локального превью.';
      els.browserEmptyText.classList.remove('error');
    }
    if (browserState.url) {
      els.browserAddress.title = browserState.title || browserState.url;
    } else {
      els.browserAddress.title = '';
    }
    browserDockUpdateTab();
  }

  function browserEmitBounds() {
    if (!browserOpen || browserSuspended) return;
    if (browserDockMode && !browserDockActive) return;
    const rect = browserRect();
    if (!rect || browserSameRect(rect, browserLastRect)) return;
    browserLastRect = rect;
    browserSend('bounds', { rect: rect });
  }

  function browserScheduleBounds() {
    if (!browserOpen || browserSuspended || browserFrame) return;
    if (browserDockMode && !browserDockActive) return;
    browserFrame = window.requestAnimationFrame(function () {
      browserFrame = 0;
      browserEmitBounds();
    });
  }

  function browserStartWatch() {
    if (!browserObserver && typeof window.ResizeObserver === 'function') {
      browserObserver = new ResizeObserver(function () {
        browserScheduleBounds();
      });
    }
    if (browserObserver && els && els.browserViewport) {
      browserObserver.observe(els.browserViewport);
    }
    if (!browserWindowBound) {
      browserWindowBound = true;
      window.addEventListener('resize', browserScheduleBounds);
    }
    browserScheduleBounds();
  }

  function browserStopWatch() {
    if (browserObserver) browserObserver.disconnect();
    if (browserFrame) {
      window.cancelAnimationFrame(browserFrame);
      browserFrame = 0;
    }
    browserLastRect = null;
    if (browserOverlayObserver) browserOverlayObserver.disconnect();
    browserOverlayQueued = false;
  }

  function browserDialogVisible() {
    if (!document.body) return false;
    const nodes = document.querySelectorAll(
      '[aria-modal="true"], [role="dialog"], [data-slot="dialog-content"]'
    );
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (node.closest('#yagodka-ui')) continue;
      if (node.hidden) continue;
      const style = window.getComputedStyle(node);
      if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
        continue;
      }
      const rect = node.getBoundingClientRect();
      if (rect.width > 60 && rect.height > 60) return true;
    }
    return false;
  }

  function browserOverlayQueuedCheck() {
    if (!browserOpen || browserOverlayQueued) return;
    browserOverlayQueued = true;
    window.requestAnimationFrame(function () {
      browserOverlayQueued = false;
      syncBrowserSuspension();
    });
  }

  function browserStartOverlayWatch() {
    if (
      !browserOverlayObserver &&
      typeof window.MutationObserver === 'function' &&
      document.body
    ) {
      browserOverlayObserver = new MutationObserver(function () {
        browserOverlayQueuedCheck();
      });
    }
    if (browserOverlayObserver && document.body) {
      browserOverlayObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style', 'hidden', 'aria-hidden', 'data-state']
      });
    }
    browserOverlayQueuedCheck();
  }

  function syncBrowserSuspension(force) {
    if (!browserOpen || !els || !uiHost) return;
    const overlay =
      isDrawerOpen() ||
      (els.market && els.market.classList.contains('open')) ||
      uiHost.classList.contains('duo-open') ||
      browserDialogVisible();
    if (!force && overlay === browserSuspended) return;
    browserSuspended = overlay;
    browserSend(overlay ? 'suspend' : 'resume');
    if (!overlay) browserScheduleBounds();
  }

  function browserFocusAddress() {
    if (!browserUI()) return;
    try {
      els.browserAddress.focus({ preventScroll: true });
      els.browserAddress.select();
    } catch (error) {}
  }

  function browserPrepare(target) {
    if (target) {
      browserState.url = target;
      browserStorageSet(target);
    }
    browserOpen = true;
    browserShown = false;
    browserDockActive = false;
    browserState.error = '';
    browserLastRect = null;
    els.openBrowser.classList.add('active');
    if (uiHost) uiHost.classList.add('browser-open');
    browserUpdateUI();
  }

  function browserShowDocked(target) {
    if (!browserOpen || browserShown) return;
    const area = browserSidePanelArea();
    if (!area) {
      browserShowStandalone(target);
      return;
    }
    browserShown = true;
    browserDockMode = true;
    browserDockActive = true;
    els.browser.hidden = false;
    els.browser.setAttribute('aria-hidden', 'false');
    els.browser.classList.add('browser-docked');
    browserDockApply(area);
    browserDockEnsureTab();
    const rect = browserRect();
    browserLastRect = rect;
    browserSend('show', { rect: rect, url: target || undefined });
    browserStartDockWatch();
    browserStartWatch();
    browserStartOverlayWatch();
    syncBrowserSuspension(true);
    browserDockCheck(true);
    if (!browserState.url) {
      window.setTimeout(browserFocusAddress, 80);
    }
  }

  function browserShowStandalone(target) {
    if (!browserOpen || browserShown) return;
    browserShown = true;
    browserDockMode = false;
    browserDockActive = false;
    browserStopDockWatch();
    browserDockRemoveTab();
    els.browser.hidden = false;
    els.browser.setAttribute('aria-hidden', 'false');
    els.browser.classList.remove('browser-docked');
    els.browser.style.left = '';
    els.browser.style.top = '';
    els.browser.style.width = '';
    els.browser.style.height = '';
    const rect = browserRect();
    browserLastRect = rect;
    browserSend('show', { rect: rect, url: target || undefined });
    browserStartWatch();
    browserStartOverlayWatch();
    syncBrowserSuspension(true);
    if (!browserState.url) {
      window.setTimeout(browserFocusAddress, 60);
    }
  }

  function browserWaitForDock(gen, target) {
    const started = performance.now();
    const tick = function () {
      if (gen !== browserDockOpening || !browserOpen) return;
      const root = browserSidePanelRoot();
      if (root && browserSidePanelOpen(root)) {
        browserShowDocked(target);
        return;
      }
      if (performance.now() - started > 1500) {
        browserShowStandalone(target);
        return;
      }
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  }

  function browserOpenPanel(initialUrl) {
    if (!browserUI()) return;
    const target = browserNormalize(
      initialUrl || browserState.url || browserStorageGet()
    );
    browserPrepare(target);
    const root = browserSidePanelRoot();
    if (root && browserSidePanelOpen(root)) {
      browserShowDocked(target);
      return;
    }
    const toggle = document.querySelector('[data-slot="session-review-toggle"] button');
    if (root && toggle) {
      browserDockOpening += 1;
      if (toggle.getAttribute('aria-expanded') !== 'true') toggle.click();
      browserWaitForDock(browserDockOpening, target);
      return;
    }
    browserShowStandalone(target);
  }

  function browserActivateDock() {
    if (!browserOpen || !browserDockMode) return false;
    const area = browserSidePanelArea();
    if (!area) return false;
    browserDockActive = true;
    browserShown = true;
    browserSuspended = false;
    browserLastRect = null;
    els.browser.hidden = false;
    els.browser.setAttribute('aria-hidden', 'false');
    browserDockApply(area);
    browserDockEnsureTab();
    const rect = browserRect();
    browserLastRect = rect;
    browserSend('show', { rect: rect });
    browserStartWatch();
    browserStartOverlayWatch();
    syncBrowserSuspension(true);
    if (!browserState.url) {
      window.setTimeout(browserFocusAddress, 80);
    }
    return true;
  }

  function browserDeactivateDock() {
    if (!browserDockMode || !browserDockActive) return;
    browserDockActive = false;
    browserShown = false;
    browserSuspended = false;
    browserLastRect = null;
    browserStopWatch();
    els.browser.hidden = true;
    els.browser.setAttribute('aria-hidden', 'true');
    browserDockSelect(false);
    browserSend('hide');
  }

  function browserClosePanel() {
    if (!browserUI()) return;
    browserOpen = false;
    browserShown = false;
    browserDockMode = false;
    browserDockActive = false;
    browserDockOpening += 1;
    browserSuspended = false;
    browserState.loading = false;
    browserState.error = '';
    browserStopWatch();
    browserStopDockWatch();
    browserDockRemoveTab();
    els.browser.classList.remove('browser-docked');
    els.browser.style.left = '';
    els.browser.style.top = '';
    els.browser.style.width = '';
    els.browser.style.height = '';
    els.browser.hidden = true;
    els.browser.setAttribute('aria-hidden', 'true');
    els.openBrowser.classList.remove('active');
    if (uiHost) uiHost.classList.remove('browser-open');
    browserUpdateUI();
    browserSend('hide');
  }

  function browserTogglePanel() {
    if (browserOpen && browserDockMode && !browserDockActive) {
      if (browserActivateDock()) return;
      browserClosePanel();
      browserOpenPanel();
      return;
    }
    if (browserOpen) browserClosePanel();
    else browserOpenPanel();
  }

  function browserNavigate(raw) {
    const url = browserNormalize(raw);
    if (!url) return;
    browserState.url = url;
    browserState.error = '';
    browserState.loading = true;
    browserStorageSet(url);
    browserUpdateUI();
    browserSend('navigate', { url: url });
  }

  function browserGo(direction) {
    if (!browserState[direction]) return;
    browserState.loading = true;
    browserUpdateUI();
    browserSend(direction === 'canBack' ? 'back' : 'forward');
  }

  function browserReload() {
    if (!browserState.url) return;
    browserState.loading = true;
    browserUpdateUI();
    browserSend('reload');
  }

  function browserOpenExternal() {
    if (!browserState.url) return;
    browserSend('open-external', { url: browserState.url });
  }

  function browserFromAddress() {
    if (!browserUI()) return;
    const url = browserNormalize(els.browserAddress.value);
    if (!url) return;
    els.browserAddress.blur();
    browserNavigate(url);
  }

  function browserHandleKey(event) {
    if (!browserUI()) return;
    if (event.ctrlKey && event.shiftKey && !event.altKey && event.code === 'KeyB') {
      event.preventDefault();
      event.stopPropagation();
      browserTogglePanel();
      return;
    }
    if (!browserOpen) return;
    if (browserDockMode && !browserDockActive) return;
    if (event.ctrlKey && !event.altKey && event.code === 'KeyL') {
      event.preventDefault();
      event.stopPropagation();
      browserFocusAddress();
      return;
    }
    if (!els.browser.contains(event.target)) return;
    if (event.key === 'Escape' && event.target === els.browserAddress) {
      event.preventDefault();
      event.stopPropagation();
      els.browserAddress.value = browserState.url || '';
      els.browserAddress.blur();
    }
  }

  window.__yagodkaBrowser = function (next) {
    if (!next || typeof next !== 'object') return;
    if (typeof next.url === 'string' && next.url && next.url !== 'about:blank') {
      browserState.url = next.url;
      browserStorageSet(next.url);
    }
    if (typeof next.title === 'string') browserState.title = next.title;
    browserState.loading = !!next.loading;
    browserState.canBack = !!next.canBack;
    browserState.canForward = !!next.canForward;
    browserState.error = typeof next.error === 'string' ? next.error : '';
    browserUpdateUI();
  };

  // ------------------------------------------------------------------- UI

  function ensureUI() {
    if (uiHost || !document.body) return;
    uiHost = document.createElement('div');
    uiHost.id = 'yagodka-ui';
    shadow = uiHost.attachShadow({ mode: 'open' });
    shadow.innerHTML = '<style>' + SHELL_CSS + GLASS_CSS + DUO_CSS + '</style>' + SHELL_HTML;
    document.body.appendChild(uiHost);

    const byId = function (id) {
      return shadow.getElementById(id);
    };
    els = {
      titlebar: shadow.querySelector('.tb'),
      maxBtn: byId('max-btn'),
      market: byId('market'),
      marketTitle: byId('market-title'),
      marketSub: byId('market-sub'),
      marketClose: byId('market-close'),
      marketGrid: byId('market-grid'),
      marketHero: byId('market-hero'),
      marketHeroKicker: byId('market-hero-kicker'),
      marketHeroTitle: byId('market-hero-title'),
      marketHeroNote: byId('market-hero-note'),
      marketHeroTags: byId('market-hero-tags'),
      marketHeroArt: byId('market-hero-art'),
      marketHeroApply: byId('market-hero-apply'),
      marketHeroShare: byId('market-hero-share'),
      marketSearch: byId('market-search'),
      marketFilters: byId('market-filters'),
      marketEmpty: byId('market-empty'),
      marketSave: byId('market-save'),
      marketSaveForm: byId('market-save-form'),
      marketSaveName: byId('market-save-name'),
      marketSaveOk: byId('market-save-ok'),
      marketSaveCancel: byId('market-save-cancel'),
      openSkills: byId('open-skills'),
      openSkillsGrid: byId('open-skills-grid'),
      openSkillsCount: byId('open-skills-count'),
      skillsInstalledCount: byId('skills-installed-count'),
      marketImport: byId('market-import'),
      marketExport: byId('market-export'),
      marketFile: byId('market-file'),
      drawer: byId('drawer'),
      scrim: byId('scrim'),
      browser: byId('browser'),
      openBrowser: byId('open-browser'),
      browserBack: byId('browser-back'),
      browserForward: byId('browser-forward'),
      browserReload: byId('browser-reload'),
      browserAddress: byId('browser-address'),
      browserPage: byId('browser-page'),
      browserExternal: byId('browser-external'),
      browserClose: byId('browser-close'),
      browserProgress: byId('browser-progress'),
      browserViewport: byId('browser-viewport'),
      browserEmpty: byId('browser-empty'),
      browserEmptyText: byId('browser-empty-text'),
      openSettings: byId('open-settings'),
      closeDrawer: byId('close-drawer'),
      done: byId('done'),
      reset: byId('reset'),
      presets: byId('presets'),
      photoTile: byId('photo-tile'),
      photoThumb: byId('photo-thumb'),
      photoState: byId('photo-state'),
      photoRemove: byId('photo-remove'),
      photoInput: byId('photo-input'),
      swatches: byId('swatches'),
      color: byId('color'),
      accentOn: byId('accent-on'),
      glassToggle: byId('glass-toggle'),
      desktopGlassToggle: byId('desktop-glass-toggle'),
      intro: byId('intro'),
      introVideo: byId('intro-video'),
      introSound: byId('intro-sound'),
      introSkip: byId('intro-skip'),
      skillsList: byId('skills-list'),
      skillsSearch: byId('skills-search'),
      skillsRefresh: byId('skills-refresh'),
      skillsUpload: byId('skills-upload'),
      skillFile: byId('skill-file'),
      skillsNote: byId('skills-note'),
      toast: byId('toast'),
      toastIcon: byId('toast-icon'),
      toastText: byId('toast-text'),
      footMeta: byId('foot-meta'),
      ranges: Array.prototype.slice.call(
        shadow.querySelectorAll('input[type="range"][data-key]')
      )
    };

    buildPresets();
    buildSwatches();
    wireUI();
    updatePhotoTile();
    renderOpenSkills();
    ensureDuo();
  }

  function buildPresets() {
    Object.keys(PRESETS).forEach(function (id) {
      const preset = PRESETS[id];
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'preset';
      button.setAttribute('data-preset', id);
      button.setAttribute('title', preset.name);
      const thumb = document.createElement('span');
      thumb.className = 'preset-thumb';
      thumb.style.backgroundImage = preset.css;
      const name = document.createElement('span');
      name.className = 'preset-name';
      name.textContent = preset.name;
      button.appendChild(thumb);
      button.appendChild(name);
      els.presets.appendChild(button);
    });
  }

  function buildSwatches() {
    ACCENTS.forEach(function (accent) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'swatch';
      button.setAttribute('data-accent', accent.value);
      button.setAttribute('title', accent.name);
      button.style.background = accent.value;
      els.swatches.appendChild(button);
    });
  }

  function wireUI() {
    els.titlebar.addEventListener('mousedown', function (event) {
      if (event.button !== 0) return;
      if (event.target.closest('button')) return;
      event.preventDefault();
      send({ type: 'win', action: 'drag' });
    });

    els.titlebar.addEventListener('dblclick', function (event) {
      if (event.target.closest('button')) return;
      send({ type: 'win', action: 'maximize' });
    });

    els.openSettings.addEventListener('click', function () {
      openAppearance();
    });
    els.openBrowser.addEventListener('click', function () {
      browserTogglePanel();
    });
    els.browserClose.addEventListener('click', function () {
      browserClosePanel();
    });
    els.browserBack.addEventListener('click', function () {
      browserGo('canBack');
    });
    els.browserForward.addEventListener('click', function () {
      browserGo('canForward');
    });
    els.browserReload.addEventListener('click', function () {
      browserReload();
    });
    els.browserExternal.addEventListener('click', function () {
      browserOpenExternal();
    });
    els.browserAddress.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        browserFromAddress();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        els.browserAddress.value = browserState.url || '';
        els.browserAddress.blur();
      }
    });
    els.browserEmpty.addEventListener('click', function (event) {
      const chip = event.target.closest('[data-browser-url]');
      if (!chip) return;
      browserNavigate(chip.getAttribute('data-browser-url'));
    });
    els.marketClose.addEventListener('click', function () {
      closeMarket();
    });
    Array.prototype.forEach.call(
      shadow.querySelectorAll('[data-market-tab]'),
      function (button) {
        button.addEventListener('click', function () {
          setMarketTab(button.getAttribute('data-market-tab'), true);
        });
      }
    );
    els.market.addEventListener('click', function (event) {
      if (event.target === els.market) closeMarket();
    });
    els.marketImport.addEventListener('click', function () {
      els.marketFile.click();
    });
    els.marketExport.addEventListener('click', function () {
      exportTheme(serialize(), 'yagodka-theme.json');
    });
    els.marketFile.addEventListener('change', function () {
      const file = els.marketFile.files && els.marketFile.files[0];
      els.marketFile.value = '';
      if (!file) return;
      importThemeFile(file);
    });
    els.marketGrid.addEventListener('click', function (event) {
      const apply = event.target.closest('[data-theme-apply]');
      if (apply) {
        applyMarketTheme(apply.getAttribute('data-theme-apply'));
        return;
      }
      const share = event.target.closest('[data-theme-share]');
      if (share) {
        shareMarketTheme(share.getAttribute('data-theme-share'));
        return;
      }
      const remove = event.target.closest('[data-theme-remove]');
      if (remove) {
        removeMarketTheme(remove.getAttribute('data-theme-remove'));
      }
    });
    els.marketHero.addEventListener('click', function (event) {
      const apply = event.target.closest('[data-theme-apply]');
      if (apply) {
        applyMarketTheme(apply.getAttribute('data-theme-apply'));
        return;
      }
      const share = event.target.closest('[data-theme-share]');
      if (share) {
        shareMarketTheme(share.getAttribute('data-theme-share'));
      }
    });
    els.marketSearch.addEventListener('input', function () {
      marketQuery = els.marketSearch.value || '';
      renderMarket();
    });
    els.marketFilters.addEventListener('click', function (event) {
      const button = event.target.closest('[data-market-filter]');
      if (!button) return;
      marketFilter = button.getAttribute('data-market-filter') || 'all';
      Array.prototype.forEach.call(
        els.marketFilters.querySelectorAll('[data-market-filter]'),
        function (item) {
          item.classList.toggle('active', item === button);
        }
      );
      renderMarket();
    });
    els.marketSave.addEventListener('click', function () {
      openMarketSaveForm();
    });
    els.marketSaveCancel.addEventListener('click', function () {
      closeMarketSaveForm();
    });
    els.marketSaveOk.addEventListener('click', function () {
      saveCurrentTheme(els.marketSaveName.value);
      closeMarketSaveForm();
    });
    els.marketSaveName.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      saveCurrentTheme(els.marketSaveName.value);
      closeMarketSaveForm();
    });
    window.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !els || !els.market) return;
      if (!els.market.classList.contains('open')) return;
      if (els.marketSaveForm && !els.marketSaveForm.hidden) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeMarketSaveForm();
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      closeMarket();
    }, true);

    els.skillsRefresh.addEventListener('click', function () {
      loadSkills();
    });
    els.skillsUpload.addEventListener('click', function () {
      els.skillFile.click();
    });
    els.skillFile.addEventListener('change', function () {
      const file = els.skillFile.files && els.skillFile.files[0];
      els.skillFile.value = '';
      if (!file) return;
      importSkillFile(file);
    });
    els.skillsSearch.addEventListener('input', function () {
      renderSkills();
    });
    els.openSkillsGrid.addEventListener('click', function (event) {
      const button = event.target.closest('[data-open-skill]');
      if (!button) return;
      installOpenSkill(button.getAttribute('data-open-skill'));
    });
    els.skillsList.addEventListener('click', function (event) {
      const retry = event.target.closest('[data-skill-retry]');
      if (retry) {
        loadSkills();
        return;
      }
      const toggle = event.target.closest('[data-skill-toggle]');
      if (toggle) {
        const card = toggle.closest('.skill-card');
        const body = card.querySelector('.skill-body');
        const open = !card.classList.contains('open');
        card.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (body) body.hidden = !open;
        return;
      }
      const copy = event.target.closest('[data-skill-copy]');
      if (copy) {
        const skill = skillById(copy.getAttribute('data-skill-copy'));
        if (!skill) return;
        copyText(skill.content || '')
          .then(function () {
            toast('Инструкции скилла скопированы', 'success');
          })
          .catch(function () {
            toast('Не удалось скопировать', 'error');
          });
      }
    });

    els.introSound.addEventListener('click', function (event) {
      event.stopPropagation();
      toggleIntroSound();
    });
    els.introSkip.addEventListener('click', function (event) {
      event.stopPropagation();
      closeIntro();
    });

    els.closeDrawer.addEventListener('click', function () {
      closeDrawer();
    });
    els.done.addEventListener('click', function () {
      closeDrawer();
    });
    els.scrim.addEventListener('click', function () {
      closeDrawer();
    });
    shadow.getElementById('min-btn').addEventListener('click', function () {
      send({ type: 'win', action: 'minimize' });
    });
    els.maxBtn.addEventListener('click', function () {
      send({ type: 'win', action: 'maximize' });
    });
    shadow.getElementById('close-btn').addEventListener('click', function () {
      send({ type: 'win', action: 'close' });
    });

    shadow.querySelectorAll('.rz').forEach(function (handle) {
      handle.addEventListener('mousedown', function (event) {
        if (event.button !== 0) return;
        event.preventDefault();
        send({
          type: 'win',
          action: 'resize',
          dir: handle.getAttribute('data-dir')
        });
      });
    });

    els.presets.addEventListener('click', function (event) {
      const button = event.target.closest('[data-preset]');
      if (!button) return;
      const id = button.getAttribute('data-preset');
      if (!PRESETS[id]) return;
      state.wallpaper = id;
      state.preset = id;
      apply();
      syncUI();
      scheduleSave();
    });

    els.photoTile.addEventListener('click', function () {
      if (!photo) {
        els.photoInput.click();
        return;
      }
      state.wallpaper = 'photo';
      apply();
      syncUI();
      scheduleSave();
    });

    els.photoInput.addEventListener('change', function () {
      const file = els.photoInput.files && els.photoInput.files[0];
      els.photoInput.value = '';
      if (!file) return;
      els.photoState.textContent = 'Готовим…';
      preparePhoto(file)
        .then(function (dataUrl) {
          photo = dataUrl;
          state.wallpaper = 'photo';
          apply();
          syncUI();
          scheduleSave();
          send({ type: 'wallpaper', action: 'save', dataUrl: dataUrl });
          toast('Обои обновлены');
        })
        .catch(function (error) {
          updatePhotoTile();
          toast(error.message || 'Не удалось загрузить фото', true);
        });
    });

    els.photoRemove.addEventListener('click', function (event) {
      event.stopPropagation();
      photo = null;
      if (state.wallpaper === 'photo') {
        state.wallpaper = PRESETS[state.preset] ? state.preset : DEFAULTS.preset;
      }
      apply();
      syncUI();
      scheduleSave();
      send({ type: 'wallpaper', action: 'clear' });
      toast('Фото убрано');
    });

    els.glassToggle.addEventListener('change', function () {
      state.glass = els.glassToggle.checked;
      if (!state.glass) state.desktopGlass = false;
      apply();
      syncUI();
      scheduleSave();
    });

    els.desktopGlassToggle.addEventListener('change', function () {
      setDesktopGlass(els.desktopGlassToggle.checked);
    });

    els.ranges.forEach(function (input) {
      input.addEventListener('input', function () {
        const key = input.getAttribute('data-key');
        state[key] = Number(input.value);
        updateRange(input);
        apply();
        scheduleSave();
      });
    });

    els.swatches.addEventListener('click', function (event) {
      const button = event.target.closest('[data-accent]');
      if (!button) return;
      state.accent = button.getAttribute('data-accent');
      state.accentOn = true;
      els.accentOn.checked = true;
      apply();
      syncUI();
      scheduleSave();
    });

    els.color.addEventListener('input', function () {
      state.accent = els.color.value;
      state.accentOn = true;
      els.accentOn.checked = true;
      apply();
      syncUI();
      scheduleSave();
    });

    els.accentOn.addEventListener('change', function () {
      state.accentOn = els.accentOn.checked;
      apply();
      syncUI();
      scheduleSave();
    });

    els.reset.addEventListener('click', function () {
      state = normalize(DEFAULTS);
      apply();
      syncUI();
      scheduleSave();
      toast('Настройки оформления сброшены');
    });

    window.addEventListener(
      'keydown',
      function (event) {
        browserHandleKey(event);
        if (
          event.key === 'F12' ||
          (event.ctrlKey &&
            event.shiftKey &&
            !event.altKey &&
            (event.code === 'KeyI' || event.key === 'I' || event.key === 'i'))
        ) {
          event.preventDefault();
          event.stopPropagation();
          send({ type: 'win', action: 'devtools' });
          return;
        }
        if (
          event.ctrlKey &&
          event.altKey &&
          !event.shiftKey &&
          (event.code === 'KeyG' || event.key === 'g' || event.key === 'G')
        ) {
          event.preventDefault();
          event.stopPropagation();
          openAppearance();
          return;
        }
        if (event.key === 'Escape' && isDrawerOpen()) {
          event.preventDefault();
          event.stopPropagation();
          closeDrawer();
        }
      },
      true
    );

    window.addEventListener('beforeunload', function () {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
        flushSave();
      }
    });
  }

  function toggleDrawer() {
    if (isDrawerOpen()) closeDrawer();
    else openDrawer();
  }

  function isDrawerOpen() {
    return !!(uiHost && uiHost.classList.contains('drawer-open'));
  }

  function openDrawer() {
    if (!uiHost) return;
    uiHost.classList.add('drawer-open');
    els.drawer.setAttribute('aria-hidden', 'false');
    els.scrim.style.pointerEvents = 'auto';
    window.setTimeout(function () {
      try {
        els.closeDrawer.focus({ preventScroll: true });
      } catch (error) {}
    }, 40);
    browserOverlayQueuedCheck();
  }

  function closeDrawer() {
    if (!uiHost) return;
    uiHost.classList.remove('drawer-open');
    els.drawer.setAttribute('aria-hidden', 'true');
    els.scrim.style.pointerEvents = 'none';
    browserOverlayQueuedCheck();
  }

  // Jump straight to OpenCode's Appearance page, where the FatRacoon panel lives.
  function openAppearance() {
    closeDrawer();
    closeMarket();
    if (panelHost && document.contains(panelHost)) {
      panelHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
      panelHost.classList.remove('yg-flash');
      void panelHost.offsetWidth;
      panelHost.classList.add('yg-flash');
      return;
    }
    const trigger = Array.prototype.find.call(
      document.querySelectorAll('[data-slot="tabs-v2-trigger"]'),
      function (element) {
        return /Внешний вид|Appearance/i.test(element.textContent || '');
      }
    );
    if (trigger) {
      trigger.click();
      return;
    }
    location.assign('/settings?tab=appearance');
  }

  // ------------------------------------------------------------ theme market
  // There is no central server behind the market yet: bundled themes ship with
  // the shell and people exchange their own themes as JSON files.

  const THEME_STORAGE = 'yagodka.themes';
  const THEME_VISUAL_KEYS = [
    'wallpaper',
    'preset',
    'palette',
    'colors',
    'dim',
    'wallpaperBlur',
    'grain',
    'glass',
    'desktopGlass',
    'blur',
    'opacity',
    'border',
    'radius',
    'accent',
    'accentOn',
    'live'
  ];

  function pickThemeAppearance(appearance) {
    const out = {};
    THEME_VISUAL_KEYS.forEach(function (key) {
      if (appearance && appearance[key] !== undefined && appearance[key] !== null) {
        out[key] = appearance[key];
      }
    });
    return out;
  }

  function loadImportedThemes() {
    try {
      const raw = localStorage.getItem(THEME_STORAGE);
      if (!raw) return [];
      const list = JSON.parse(raw);
      if (!Array.isArray(list)) return [];
      return list.filter(function (theme) {
        return (
          theme &&
          typeof theme === 'object' &&
          typeof theme.id === 'string' &&
          theme.appearance &&
          typeof theme.appearance === 'object'
        );
      });
    } catch (error) {
      return [];
    }
  }

  function saveImportedThemes(list) {
    try {
      localStorage.setItem(THEME_STORAGE, JSON.stringify(list));
    } catch (error) {
      toast('Не удалось сохранить тему', true);
    }
  }

  function allMarketThemes() {
    return MARKET_THEMES.concat(
      loadImportedThemes().map(function (theme) {
        return Object.assign({}, theme, { imported: true });
      })
    );
  }

  function themeById(id) {
    const themes = allMarketThemes();
    for (let index = 0; index < themes.length; index += 1) {
      if (themes[index].id === id) return themes[index];
    }
    return null;
  }

  function isThemeActive(theme) {
    if (!theme.appearance) return false;
    const expected = normalize(theme.appearance);
    // A custom photo or video replaces the preset wallpaper but keeps the
    // palette, so the theme is still the one the person is looking at.
    const customWallpaper =
      state.wallpaper === 'photo' ||
      state.wallpaper === 'video' ||
      state.wallpaper === 'none';
    return (
      expected.palette === state.palette &&
      String(expected.accent || '').toLowerCase() ===
        String(state.accent || '').toLowerCase() &&
      (customWallpaper || expected.wallpaper === state.wallpaper)
    );
  }

  let marketFilter = 'all';
  let marketQuery = '';

  function themeTone(theme) {
    const appearance = normalize(theme.appearance);
    return luminance(hexToRgb(appearance.colors.surface)) < 0.46 ? 'dark' : 'light';
  }

  function themeUsesLive(theme) {
    return !!(
      theme.appearance &&
      theme.appearance.live &&
      theme.appearance.live.enabled
    );
  }

  function filteredMarketThemes() {
    const query = marketQuery.trim().toLowerCase();
    return allMarketThemes().filter(function (theme) {
      const tone = themeTone(theme);
      if (marketFilter === 'dark' && tone !== 'dark') return false;
      if (marketFilter === 'light' && tone !== 'light') return false;
      if (marketFilter === 'live' && !themeUsesLive(theme)) return false;
      if (!query) return true;
      return (
        String(theme.name || '').toLowerCase().indexOf(query) >= 0 ||
        String(theme.author || '').toLowerCase().indexOf(query) >= 0 ||
        String(theme.note || '').toLowerCase().indexOf(query) >= 0
      );
    });
  }

  function themeTag(text) {
    const tag = document.createElement('span');
    tag.className = 'market-tag';
    tag.textContent = text;
    return tag;
  }

  function buildThemeArt(theme, hero) {
    const appearance = normalize(theme.appearance);
    const art = document.createElement('div');
    art.className = hero ? 'market-art market-art-hero' : 'market-art';
    const preset = PRESETS[appearance.wallpaper];
    if (preset) {
      art.style.backgroundImage = preset.css;
    } else {
      art.style.background =
        'linear-gradient(150deg, ' +
        appearance.colors.surface +
        ', ' +
        appearance.colors.panel +
        ' 55%, ' +
        appearance.colors.chrome +
        ')';
    }
    art.style.setProperty('--shot-panel', appearance.colors.panel);
    art.style.setProperty('--shot-surface', appearance.colors.surface);
    art.style.setProperty('--shot-chrome', appearance.colors.chrome);
    art.style.setProperty('--shot-text', appearance.colors.text);
    art.style.setProperty('--shot-muted', appearance.colors.muted);
    art.style.setProperty('--shot-accent', appearance.accent);
    art.innerHTML =
      '<span class="market-art-side">' +
        '<i class="market-art-logo"></i>' +
        '<i class="market-art-pill"></i>' +
        '<i></i><i></i><i></i>' +
      '</span>' +
      '<span class="market-art-main">' +
        '<span class="market-art-top"><i></i><i></i><i class="on"></i></span>' +
        '<span class="market-art-line w70"></span>' +
        '<span class="market-art-line w92"></span>' +
        '<span class="market-art-line w58"></span>' +
        '<span class="market-art-bubbles"><i></i><i></i></span>' +
        '<span class="market-art-composer"></span>' +
      '</span>';
    return art;
  }

  function renderMarketHero() {
    if (!els || !els.marketHero) return;
    const themes = allMarketThemes();
    if (!themes.length) return;
    let theme = null;
    for (let index = 0; index < themes.length; index += 1) {
      if (isThemeActive(themes[index])) {
        theme = themes[index];
        break;
      }
    }
    if (!theme) theme = themes[0];
    const active = isThemeActive(theme);
    const appearance = normalize(theme.appearance);
    els.marketHeroKicker.textContent = active ? 'СЕЙЧАС ВКЛЮЧЕНО' : 'ВЫБОР ЯГОДКИ';
    els.marketHeroTitle.textContent = theme.name || 'Без названия';
    els.marketHeroNote.textContent =
      theme.note || 'Готовая тема оформления для OpenCode.';
    els.marketHeroTags.textContent = '';
    els.marketHeroTags.appendChild(
      themeTag(themeTone(theme) === 'dark' ? 'тёмная' : 'светлая')
    );
    const palette = paletteById(appearance.palette);
    els.marketHeroTags.appendChild(themeTag(palette ? palette.name : 'своя палитра'));
    if (themeUsesLive(theme)) els.marketHeroTags.appendChild(themeTag('живой фон'));
    if (theme.imported) els.marketHeroTags.appendChild(themeTag('своя'));
    els.marketHeroArt.textContent = '';
    els.marketHeroArt.appendChild(buildThemeArt(theme, true));
    els.marketHeroApply.textContent = active ? 'Уже включена' : 'Применить';
    els.marketHeroApply.disabled = active;
    els.marketHeroApply.setAttribute('data-theme-apply', theme.id);
    els.marketHeroShare.setAttribute('data-theme-share', theme.id);
  }

  function renderMarket() {
    if (!els || !els.marketGrid) return;
    renderMarketHero();
    const grid = els.marketGrid;
    grid.textContent = '';
    const themes = filteredMarketThemes();
    if (els.marketEmpty) els.marketEmpty.hidden = themes.length > 0;

    themes.forEach(function (theme) {
      const card = document.createElement('article');
      card.className = 'market-card' + (isThemeActive(theme) ? ' active' : '');

      const appearance = normalize(theme.appearance);
      const preview = document.createElement('div');
      preview.className = 'market-preview';
      preview.appendChild(buildThemeArt(theme, false));
      const chipRow = document.createElement('span');
      chipRow.className = 'market-preview-chips';
      [appearance.colors.surface, appearance.colors.panel, appearance.accent, appearance.colors.text].forEach(
        function (color) {
          const chip = document.createElement('span');
          chip.className = 'market-chip';
          chip.style.background = color;
          chipRow.appendChild(chip);
        }
      );
      preview.appendChild(chipRow);

      const body = document.createElement('div');
      body.className = 'market-card-body';
      const name = document.createElement('div');
      name.className = 'market-card-name';
      const nameText = document.createElement('span');
      nameText.textContent = theme.name || 'Без названия';
      name.appendChild(nameText);
      if (isThemeActive(theme)) {
        const badge = document.createElement('span');
        badge.className = 'market-badge';
        badge.textContent = 'активна';
        name.appendChild(badge);
      }
      const meta = document.createElement('div');
      meta.className = 'market-card-meta';
      meta.textContent = 'by ' + (theme.author || 'неизвестно');
      const tags = document.createElement('div');
      tags.className = 'market-tags';
      tags.appendChild(themeTag(themeTone(theme) === 'dark' ? 'тёмная' : 'светлая'));
      if (themeUsesLive(theme)) tags.appendChild(themeTag('живой фон'));
      if (theme.imported) tags.appendChild(themeTag('своя'));
      const note = document.createElement('div');
      note.className = 'market-card-note';
      note.textContent = theme.note || (theme.imported ? 'Импортированная тема.' : '');
      body.appendChild(name);
      body.appendChild(meta);
      body.appendChild(tags);
      body.appendChild(note);

      const foot = document.createElement('div');
      foot.className = 'market-card-foot';
      const applyButton = document.createElement('button');
      applyButton.type = 'button';
      applyButton.className = 'market-btn';
      applyButton.setAttribute('data-theme-apply', theme.id);
      applyButton.textContent = isThemeActive(theme) ? 'Активна' : 'Применить';
      const shareButton = document.createElement('button');
      shareButton.type = 'button';
      shareButton.className = 'market-btn ghost';
      shareButton.setAttribute('data-theme-share', theme.id);
      shareButton.textContent = 'Поделиться';
      foot.appendChild(applyButton);
      foot.appendChild(shareButton);
      if (theme.imported) {
        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.className = 'market-btn danger';
        removeButton.setAttribute('data-theme-remove', theme.id);
        removeButton.textContent = 'Удалить';
        foot.appendChild(removeButton);
      }

      card.appendChild(preview);
      card.appendChild(body);
      card.appendChild(foot);
      grid.appendChild(card);
    });
  }

  function openMarket(tab) {
    if (!uiHost) return;
    closeDrawer();
    setMarketTab(tab === 'skills' ? 'skills' : 'themes', tab === 'skills');
    els.market.classList.add('open');
    els.market.setAttribute('aria-hidden', 'false');
    browserOverlayQueuedCheck();
  }

  function closeMarket() {
    if (!uiHost || !els || !els.market) return;
    els.market.classList.remove('open');
    els.market.setAttribute('aria-hidden', 'true');
    browserOverlayQueuedCheck();
  }

  function setMarketTab(tab, focusSearch) {
    if (!uiHost || !els || !els.market) return;
    const next = tab === 'skills' ? 'skills' : 'themes';
    Array.prototype.forEach.call(
      els.market.querySelectorAll('[data-market-tab]'),
      function (button) {
        const active = button.getAttribute('data-market-tab') === next;
        button.classList.toggle('active', active);
        button.setAttribute('aria-selected', active ? 'true' : 'false');
      }
    );
    Array.prototype.forEach.call(
      els.market.querySelectorAll('[data-market-view]'),
      function (view) {
        view.hidden = view.getAttribute('data-market-view') !== next;
      }
    );
    Array.prototype.forEach.call(
      els.market.querySelectorAll('[data-market-foot]'),
      function (foot) {
        foot.hidden = foot.getAttribute('data-market-foot') !== next;
      }
    );
    els.marketTitle.textContent = next === 'skills' ? 'Скиллы для ИИ' : 'Рынок';
    els.marketSub.textContent =
      next === 'skills'
        ? 'Навыки OpenCode. Загрузите файл SKILL.md — он установится и сразу появится в списке.'
        : 'Готовые оформления для OpenCode и обмен темами через JSON.';
    if (next === 'skills') {
      if (skillsCache === null && !skillsLoading) loadSkills();
      else renderSkills();
      if (focusSearch) {
        window.setTimeout(function () {
          try {
            els.skillsSearch.focus({ preventScroll: true });
          } catch (error) {}
        }, 60);
      }
    } else {
      renderMarket();
    }
  }

  // --------------------------------------------------------------- skills

  let skillsCache = null;
  let skillsLoading = false;
  let skillsError = null;
  let skillsRetried = false;
  let skillImportTimer = null;

  function skillListUrl() {
    const directory = new URLSearchParams(location.search).get('directory');
    return (
      location.origin +
      '/api/skill' +
      (directory ? '?directory=' + encodeURIComponent(directory) : '')
    );
  }

  function fetchSkillList() {
    return fetch(skillListUrl(), {
      headers: { accept: 'application/json' },
      credentials: 'same-origin',
      cache: 'no-store'
    })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (payload) {
        const list =
          payload && Array.isArray(payload.data)
            ? payload.data
            : Array.isArray(payload)
              ? payload
              : [];
        return list.filter(function (item) {
          return item && item.name;
        });
      });
  }

  function loadSkills() {
    if (skillsLoading || !els) return;
    skillsLoading = true;
    skillsError = null;
    els.skillsList.innerHTML =
      '<div class="skills-empty"><span class="skills-loader" aria-hidden="true"></span>Получаем список скиллов…</div>';
    els.skillsNote.textContent = 'Загрузка…';
    fetchSkillList()
      .then(function (list) {
        skillsCache = list;
        skillsError = null;
      })
      .catch(function (error) {
        skillsError = error;
        skillsCache = skillsCache || [];
      })
      .then(function () {
        skillsLoading = false;
        // The OpenCode server can answer the very first skills request with an
        // empty list while it warms up. Ask once more before showing "empty".
        if (!skillsError && skillsCache.length === 0 && !skillsRetried) {
          skillsRetried = true;
          loadSkills();
          return;
        }
        renderSkills();
      });
  }

  function importSkillFile(file) {
    const name = String(file.name || '').toLowerCase();
    if (!/\.(md|markdown)$/.test(name)) {
      toast('Нужен файл SKILL.md или другой Markdown', 'error');
      return;
    }
    if (file.size > 512 * 1024) {
      toast('Файл скилла слишком большой — максимум 512 КБ', 'error');
      return;
    }
    els.skillsUpload.disabled = true;
    els.skillsUpload.textContent = 'Устанавливаю…';
    if (skillImportTimer) clearTimeout(skillImportTimer);
    skillImportTimer = window.setTimeout(function () {
      skillImportTimer = null;
      resetSkillUpload();
      toast('OpenCode не ответил. Попробуйте ещё раз.', 'error');
    }, 8000);
    file
      .text()
      .then(function (text) {
        if (!text || !text.trim()) throw new Error('Файл скилла пустой');
        send({
          type: 'skill',
          action: 'import',
          filename: file.name,
          content: text
        });
      })
      .catch(function (error) {
        resetSkillUpload();
        toast(
          error && error.message ? error.message : 'Не удалось прочитать файл',
          'error'
        );
      });
  }

  function resetSkillUpload() {
    if (skillImportTimer) {
      clearTimeout(skillImportTimer);
      skillImportTimer = null;
    }
    if (!els || !els.skillsUpload) return;
    els.skillsUpload.disabled = false;
    els.skillsUpload.textContent = 'Загрузить скилл';
  }

  function pollForSkill(id, name, updated, attempt) {
    fetchSkillList()
      .then(function (list) {
        const found = id
          ? list.find(function (item) {
              return String(item.id) === id;
            })
          : null;
        if (found) {
          skillsCache = list;
          skillsError = null;
          skillsRetried = false;
          renderSkills();
          toast(
            'Скилл «' +
              (found.name || name) +
              '» ' +
              (updated ? 'обновлён' : 'добавлен'),
            'success'
          );
          return;
        }
        if (attempt < 15) {
          window.setTimeout(function () {
            pollForSkill(id, name, updated, attempt + 1);
          }, 400);
          return;
        }
        toast(
          'Скилл сохранён, но OpenCode пока не показал его в списке. Нажмите «Обновить».',
          'error'
        );
        loadSkills();
      })
      .catch(function () {
        if (attempt < 15) {
          window.setTimeout(function () {
            pollForSkill(id, name, updated, attempt + 1);
          }, 400);
          return;
        }
        toast('Скилл сохранён, но список не обновился', 'error');
      });
  }

  function escapeHtml(value) {
    return String(value === undefined || value === null ? '' : value).replace(
      /[&<>"']/g,
      function (character) {
        return {
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        }[character];
      }
    );
  }

  let openSkillBusy = false;
  let openSkillTimer = null;

  function renderOpenSkills() {
    if (!els || !els.openSkillsGrid) return;
    const query = ((els.skillsSearch && els.skillsSearch.value) || '')
      .trim()
      .toLowerCase();
    const installed = new Set(
      (skillsCache || []).map(function (skill) {
        return String(skill.name || '').trim();
      })
    );
    const list = OPEN_SKILLS.filter(function (skill) {
      if (!query) return true;
      return (
        skill.name.toLowerCase().indexOf(query) >= 0 ||
        skill.description.toLowerCase().indexOf(query) >= 0 ||
        skill.tag.toLowerCase().indexOf(query) >= 0
      );
    });
    if (els.openSkillsCount) {
      els.openSkillsCount.textContent = list.length + ' из ' + OPEN_SKILLS.length;
    }
    if (!list.length) {
      els.openSkillsGrid.innerHTML =
        '<div class="open-skills-empty">По запросу ничего не нашлось.</div>';
      return;
    }
    els.openSkillsGrid.innerHTML = list
      .map(function (skill) {
        const isInstalled = installed.has(skill.name);
        return (
          '<article class="open-skill' + (isInstalled ? ' installed' : '') + '">' +
            '<div class="open-skill-top">' +
              '<span class="open-skill-tag">' + escapeHtml(skill.tag) + '</span>' +
              (isInstalled
                ? '<span class="open-skill-state">установлен</span>'
                : '<span class="open-skill-state muted">из каталога</span>') +
            '</div>' +
            '<b>' + escapeHtml(skill.name) + '</b>' +
            '<small>' + escapeHtml(skill.description) + '</small>' +
            '<button type="button" class="market-btn open-skill-install" data-open-skill="' +
              escapeHtml(skill.id) + '">' +
              (isInstalled ? 'Обновить' : 'Установить') +
            '</button>' +
          '</article>'
        );
      })
      .join('');
  }

  function resetOpenSkillButtons() {
    openSkillBusy = false;
    if (openSkillTimer) {
      clearTimeout(openSkillTimer);
      openSkillTimer = null;
    }
    if (!els || !els.openSkillsGrid) return;
    Array.prototype.forEach.call(
      els.openSkillsGrid.querySelectorAll('[data-open-skill]'),
      function (button) {
        button.disabled = false;
      }
    );
    renderOpenSkills();
  }

  function installOpenSkill(id) {
    const skill = OPEN_SKILLS.find(function (item) {
      return item.id === id;
    });
    if (!skill || openSkillBusy) return;
    openSkillBusy = true;
    if (!els || !els.openSkillsGrid) return;
    const button = els.openSkillsGrid.querySelector(
      '[data-open-skill="' + id + '"]'
    );
    if (button) {
      button.disabled = true;
      button.textContent = 'Устанавливаю…';
    }
    send({
      type: 'skill',
      action: 'import',
      filename: skill.id + '.md',
      content: skill.content
    });
    if (openSkillTimer) clearTimeout(openSkillTimer);
    openSkillTimer = window.setTimeout(function () {
      openSkillTimer = null;
      resetOpenSkillButtons();
      toast('OpenCode не ответил. Попробуйте установить скилл ещё раз.', 'error');
    }, 12000);
  }

  function renderSkills() {
    if (!els || !els.skillsList) return;
    renderOpenSkills();
    if (els.skillsInstalledCount) {
      const count = (skillsCache || []).length;
      els.skillsInstalledCount.textContent =
        count + (count === 1 ? ' скилл' : ' скиллов');
    }
    const query = (els.skillsSearch.value || '').trim().toLowerCase();
    const list = (skillsCache || [])
      .filter(function (skill) {
        if (!query) return true;
        return (
          String(skill.name || '').toLowerCase().indexOf(query) >= 0 ||
          String(skill.description || '').toLowerCase().indexOf(query) >= 0 ||
          String(skill.content || '').toLowerCase().indexOf(query) >= 0
        );
      })
      .sort(function (left, right) {
        return String(left.name).localeCompare(String(right.name), 'ru');
      });

    if (skillsError) {
      els.skillsList.innerHTML =
        '<div class="skills-empty">' +
          'Не удалось получить скиллы: ' +
          escapeHtml(skillsError.message || 'неизвестная ошибка') +
          '<button type="button" class="yg-button yg-button-small" data-skill-retry>Повторить</button>' +
        '</div>';
      els.skillsNote.textContent = 'Ошибка загрузки';
      return;
    }
    if (!list.length) {
      els.skillsList.innerHTML =
        '<div class="skills-empty">' +
          (skillsLoading ? 'Загружаем…' : 'Скиллы не найдены. Загрузите SKILL.md кнопкой выше или добавьте их в OpenCode.') +
        '</div>';
      els.skillsNote.textContent = skillsLoading ? 'Загрузка…' : '0 скиллов';
      return;
    }

    els.skillsList.innerHTML = list
      .map(function (skill) {
        const content = String(skill.content || '');
        const preview = content.slice(0, 2600);
        return (
          '<article class="skill-card" data-skill-id="' + escapeHtml(skill.id || skill.name) + '">' +
            '<button type="button" class="skill-head" data-skill-toggle aria-expanded="false">' +
              '<span class="skill-glyph" aria-hidden="true">' + ICONS.skills + '</span>' +
              '<span class="skill-copy"><b>' + escapeHtml(skill.name) + '</b>' +
                '<small>' + escapeHtml(skill.description || 'Без описания') + '</small></span>' +
              '<span class="skill-chevron" aria-hidden="true"></span>' +
            '</button>' +
            '<div class="skill-body" hidden>' +
              '<div class="skill-path">' + escapeHtml(skill.path || 'skill://') + '</div>' +
              '<pre class="skill-content">' + escapeHtml(preview) +
                (content.length > preview.length ? '\n…' : '') + '</pre>' +
              '<div class="skill-actions">' +
                '<button type="button" class="market-btn" data-skill-copy="' +
                  escapeHtml(skill.id || skill.name) + '">Скопировать инструкции</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');
    els.skillsNote.textContent =
      list.length + (list.length === 1 ? ' скилл' : ' скиллов');
  }

  function skillById(id) {
    return (skillsCache || []).find(function (skill) {
      return String(skill.id || skill.name) === id;
    });
  }

  function openMarketSaveForm() {
    if (!els || !els.marketSaveForm) return;
    els.marketSaveForm.hidden = false;
    if (!els.marketSaveName.value) {
      const palette = paletteById(state.palette);
      els.marketSaveName.value = palette ? palette.name + ' · моя' : 'Моя тема';
    }
    window.setTimeout(function () {
      try {
        els.marketSaveName.focus({ preventScroll: true });
        els.marketSaveName.select();
      } catch (error) {}
    }, 30);
  }

  function closeMarketSaveForm() {
    if (!els || !els.marketSaveForm) return;
    els.marketSaveForm.hidden = true;
  }

  function saveCurrentTheme(name) {
    const title = String(name || '').trim().slice(0, 48) || 'Моя тема';
    const theme = {
      id:
        'custom-' +
        Date.now().toString(36) +
        '-' +
        Math.random().toString(36).slice(2, 7),
      name: title,
      author: 'dveizvlini',
      note: 'Сохранено из текущего оформления.',
      imported: true,
      appearance: pickThemeAppearance(serialize())
    };
    const list = loadImportedThemes().filter(function (item) {
      return item.name !== title;
    });
    list.push(theme);
    saveImportedThemes(list);
    marketFilter = 'all';
    marketQuery = '';
    if (els.marketSearch) els.marketSearch.value = '';
    if (els.marketFilters) {
      Array.prototype.forEach.call(
        els.marketFilters.querySelectorAll('[data-market-filter]'),
        function (item) {
          item.classList.toggle(
            'active',
            item.getAttribute('data-market-filter') === 'all'
          );
        }
      );
    }
    renderMarket();
    toast('Тема «' + title + '» сохранена в коллекцию');
  }

  function applyMarketTheme(id) {
    const theme = themeById(id);
    if (!theme) return;
    const source = serialize();
    delete source.colors;
    Object.assign(source, pickThemeAppearance(theme.appearance));
    state = normalize(source);
    apply();
    syncUI();
    syncPanel();
    scheduleSave();
    renderMarket();
    toast('Тема «' + (theme.name || 'без названия') + '» применена');
  }

  function shareMarketTheme(id) {
    const theme = themeById(id);
    if (!theme) return;
    const payload = {
      version: 1,
      name: theme.name,
      author: theme.author,
      note: theme.note,
      appearance: theme.appearance
    };
    copyText(JSON.stringify(payload, null, 2))
      .then(function () {
        toast('Тема скопирована — отправь JSON другу');
      })
      .catch(function () {
        toast('Не удалось скопировать тему', true);
      });
  }

  function importThemeFile(file) {
    if (file.size > 512 * 1024) {
      toast('Файл темы слишком большой', true);
      return;
    }
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const theme = normalizeImportedTheme(parsed);
        if (!theme) throw new Error('bad theme');
        const list = loadImportedThemes().filter(function (item) {
          return item.id !== theme.id;
        });
        list.push(theme);
        saveImportedThemes(list);
        renderMarket();
        toast('Тема «' + theme.name + '» добавлена');
      } catch (error) {
        toast('Не удалось прочитать тему', true);
      }
    };
    reader.onerror = function () {
      toast('Не удалось прочитать файл', true);
    };
    reader.readAsText(file);
  }

  function normalizeImportedTheme(input) {
    if (!input || typeof input !== 'object' || !input.appearance || typeof input.appearance !== 'object') {
      return null;
    }
    const appearance = pickThemeAppearance(normalize(input.appearance));
    const id = 'import-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
    return {
      id: id,
      name:
        typeof input.name === 'string' && input.name.trim()
          ? input.name.trim().slice(0, 48)
          : 'Импорт',
      author:
        typeof input.author === 'string' && input.author.trim()
          ? input.author.trim().slice(0, 48)
          : 'неизвестно',
      note:
        typeof input.note === 'string' && input.note.trim()
          ? input.note.trim().slice(0, 140)
          : 'Импортированная тема.',
      imported: true,
      appearance: appearance
    };
  }

  function removeMarketTheme(id) {
    const list = loadImportedThemes().filter(function (theme) {
      return theme.id !== id;
    });
    saveImportedThemes(list);
    renderMarket();
    toast('Тема удалена из коллекции');
  }

  function exportTheme(appearance, filename) {
    const payload = {
      version: 1,
      name: 'Моя тема',
      author: 'dveizvlini',
      note: 'Экспорт из FatRacoon',
      appearance: appearance
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || 'yagodka-theme.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 4000);
    toast('Тема сохранена в файл');
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      if (ok) resolve();
      else reject(new Error('copy failed'));
    });
  }

  function setWindowState(maximized) {
    if (!uiHost) return;
    uiHost.toggleAttribute('data-maximized', !!maximized);
    if (!els) return;
    els.maxBtn.innerHTML = maximized ? ICONS.restore : ICONS.max;
    els.maxBtn.setAttribute(
      'title',
      maximized ? 'Восстановить' : 'Развернуть'
    );
  }
  window.__yagodkaSetWindowState = setWindowState;

  // Re-apply persisted settings when the shell reloads the page during a run.
  window.__yagodkaApply = function (settings, wallpaper, media, maximized) {
    if (typeof media === 'boolean') {
      maximized = media;
      media = null;
    }
    if (settings && typeof settings === 'object') {
      full = settings;
      state = normalize(settings.appearance);
      modelAliases = sanitizeAliases(settings.modelAliases);
      settingsReady = true;
    }
    if (typeof wallpaper === 'string' && wallpaper) {
      photo = wallpaper;
    } else if (wallpaper === null) {
      photo = null;
    }
    if (media && typeof media === 'object') {
      setMediaState(media);
    }
    if (state.wallpaper === 'photo' && !photo) {
      state.wallpaper = PRESETS[state.preset] ? state.preset : DEFAULTS.preset;
    }
    if (state.wallpaper === 'video' && !wallpaperVideo) {
      state.wallpaper = PRESETS[state.preset] ? state.preset : DEFAULTS.preset;
    }
    apply();
    syncUI();
    setWindowState(!!maximized);
    if (settingsReady) {
      resumeAutoContinue();
      resumeFreeLimit();
      watchLimits();
      playIntro();
    }
  };

  window.__yagodkaSetWallpaper = function (url) {
    photo = typeof url === 'string' && url ? url : null;
    if (state.wallpaper === 'photo' && !photo) {
      state.wallpaper = PRESETS[state.preset] ? state.preset : DEFAULTS.preset;
    }
    apply();
    syncUI();
  };

  window.__yagodkaSetMedia = function (media) {
    setMediaState(media);
    syncUI();
    syncPanel();
  };

  window.__yagodkaSetSounds = function (sounds) {
    customSounds = sounds && typeof sounds === 'object' ? sounds : {};
    soundBufferCache.clear();
    preloadSounds();
    syncPanel();
  };

  window.__yagodkaSkillImported = function (result) {
    if (!els) return;
    resetSkillUpload();
    resetOpenSkillButtons();
    const payload = result && typeof result === 'object' ? result : {};
    if (!payload.ok) {
      toast(
        payload.error ? String(payload.error) : 'Не удалось добавить скилл',
        'error'
      );
      return;
    }
    const id = payload.id ? String(payload.id) : '';
    const name = payload.name ? String(payload.name) : id || 'скилл';
    pollForSkill(id, name, !!payload.updated, 0);
  };

  function syncUI() {
    if (!els) return;
    els.glassToggle.checked = state.glass;
    els.desktopGlassToggle.checked = state.desktopGlass;
    els.accentOn.checked = state.accentOn;
    els.color.value = state.accent;

    Array.prototype.forEach.call(
      els.presets.querySelectorAll('[data-preset]'),
      function (button) {
        button.classList.toggle(
          'active',
          state.wallpaper === button.getAttribute('data-preset')
        );
      }
    );

    Array.prototype.forEach.call(
      els.swatches.querySelectorAll('[data-accent]'),
      function (button) {
        button.classList.toggle(
          'active',
          button.getAttribute('data-accent').toLowerCase() === state.accent.toLowerCase()
        );
      }
    );

    syncControls();
    updatePhotoTile();
    syncPanel();
  }

  function syncControls() {
    if (!els) return;
    els.ranges.forEach(function (input) {
      const key = input.getAttribute('data-key');
      input.value = state[key];
      input.disabled = !state.glass && (key === 'blur' || key === 'opacity' || key === 'border' || key === 'radius');
      updateRange(input);
    });
    applyPaletteAttributes();
  }

  function updateRange(input) {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const value = Number(input.value);
    const percentage = max > min ? ((value - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--pct', percentage + '%');
    const key = input.getAttribute('data-key');
    const output = shadow.querySelector('[data-out="' + key + '"]');
    if (!output) return;
    const unit = input.getAttribute('data-unit') || '';
    output.textContent = value + unit;
  }

  function updatePhotoTile() {
    if (!els) return;
    const active = state.wallpaper === 'photo' && !!photo;
    els.photoTile.classList.toggle('active', active);
    els.photoState.textContent = photo ? (active ? 'Активно' : 'Выбрать') : 'Загрузить';
    if (photo) {
      els.photoThumb.style.backgroundImage = 'url("' + photo + '")';
      els.photoThumb.classList.add('has-image');
      els.photoRemove.style.display = 'grid';
    } else {
      els.photoThumb.style.backgroundImage = '';
      els.photoThumb.classList.remove('has-image');
      els.photoRemove.style.display = 'none';
    }
  }

  // ------------------------------------------------- OpenCode settings page

  function buildSettingsPanel() {
    panelHost = document.createElement('section');
    panelHost.className = 'settings-section yagodka-section';
    panelHost.setAttribute('data-yagodka-appearance', '');
    panelHost.innerHTML =
      '<div class="settings-section-title yagodka-title">' +
        '<span class="yagodka-title-dot" aria-hidden="true"></span>' +
        '<span>FatRacoon</span>' +
        '<span class="yagodka-title-note">оформление приложения</span>' +
      '</div>' +
      '<div data-component="settings-list" class="yagodka-list">' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Обои</div>' +
            '<div data-slot="settings-row-description">Фон рабочего пространства. Пресеты или своё фото.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-presets" data-yg="presets"></div>' +
            '<div class="yg-photo-row">' +
              '<button type="button" class="yg-photo" data-yg="photo">' +
                '<span class="yg-photo-thumb" data-yg="photo-thumb">' + ICONS.image + '</span>' +
                '<span class="yg-photo-copy"><b>Своё фото</b><small>JPG · PNG · WebP</small></span>' +
                '<span class="yg-photo-state" data-yg="photo-state">Загрузить</span>' +
              '</button>' +
              '<button type="button" class="yg-remove" data-yg="photo-remove" title="Убрать фото" aria-label="Убрать фото">' + ICONS.trash + '</button>' +
              '<input type="file" data-yg="photo-input" accept="image/*" hidden>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Живой фон</div>' +
            '<div data-slot="settings-row-description">Мягкие пятна, дымка и светлячки под стеклом. 30 кадров в секунду, пауза без фокуса.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-live-head">' +
              '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
                '<input data-slot="switch-input" type="checkbox" data-yg="live">' +
                '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
              '</label>' +
              '<span class="yg-live-state" data-yg="live-state">Выключен</span>' +
            '</div>' +
            '<div class="yg-live-recipes" data-yg="live-recipes"></div>' +
            '<div class="yg-live-sliders">' +
              liveSliderRow('Скорость', 'speed', 10, 100, ' %') +
              liveSliderRow('Насыщенность', 'intensity', 0, 100, ' %') +
              liveSliderRow('Зерно', 'grain', 0, 50, ' %') +
            '</div>' +
            '<div class="yg-live-foot">' +
              '<label class="yg-inline-toggle"><span>Реагирует на курсор</span>' +
                '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
                  '<input data-slot="switch-input" type="checkbox" data-yg="live-cursor">' +
                  '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
                '</label>' +
              '</label>' +
              '<button type="button" class="yg-button yg-button-small" data-yg="live-reset">Сбросить живой фон</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Палитра</div>' +
            '<div data-slot="settings-row-description">Готовая гамма для панелей, текста и акцента.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-palettes" data-yg="palettes"></div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Цвета интерфейса</div>' +
            '<div data-slot="settings-row-description">Панели, шапка, текст, вторичный текст и контуры. Меняйте каждый элемент отдельно.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-colors" data-yg="colors">' +
              colorField('surface', 'Фон') +
              colorField('chrome', 'Шапка') +
              colorField('panel', 'Карточки') +
              colorField('input', 'Поля') +
              colorField('code', 'Код') +
              colorField('text', 'Текст') +
              colorField('muted', 'Вторичный') +
              colorField('border', 'Контуры') +
              colorField('danger', 'Ошибки') +
              colorField('success', 'Успех') +
              colorField('warning', 'Внимание') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Жидкое стекло</div>' +
            '<div data-slot="settings-row-description">Полупрозрачные панели с размытием фона.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control">' +
            '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
              '<input data-slot="switch-input" type="checkbox" data-yg="glass">' +
              '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Рабочий стол сквозь окно</div>' +
            '<div data-slot="settings-row-description">Фон становится прозрачным: сквозь размытие виден рабочий стол. Обои, видео и живой фон останавливаются, размытие панелей отключается — так плавнее.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control">' +
            '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
              '<input data-slot="switch-input" type="checkbox" data-yg="desktop-glass">' +
              '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        sliderRow('Размытие стекла', 'Сила размытия подложки панелей.', 'blur', 0, 60, ' px') +
        sliderRow('Плотность стекла', 'Насколько панели перекрывают обои.', 'opacity', 16, 92, ' %') +
        sliderRow('Границы', 'Яркость внутренних контуров и бликов.', 'border', 0, 42, ' %') +
        sliderRow('Скругление', 'Радиус панелей, меню и диалогов.', 'radius', 0, 26, ' px') +
        sliderRow('Затемнение фона', 'Контраст текста поверх обоев и рабочего стола.', 'dim', 0, 85, ' %') +
        sliderRow('Размытие обоев', 'Мягкость фонового изображения.', 'wallpaperBlur', 0, 40, ' px') +
        sliderRow('Зерно', 'Плёночная текстура поверх фона.', 'grain', 0, 50, ' %') +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Акцент</div>' +
            '<div data-slot="settings-row-description">Цвет кнопок, фокуса и подсветки.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-accent">' +
              '<div class="yg-swatches" data-yg="swatches"></div>' +
              '<label class="yg-color" title="Свой цвет"><input type="color" data-yg="color" value="#e8476f"></label>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Перекрашивать интерфейс OpenCode</div>' +
            '<div data-slot="settings-row-description">Применять акцент к системным элементам.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control">' +
            '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
              '<input data-slot="switch-input" type="checkbox" data-yg="accent-on">' +
              '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Анимации сообщений</div>' +
            '<div data-slot="settings-row-description">Плавное появление ответов и карточек инструментов.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control">' +
            '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
              '<input data-slot="switch-input" type="checkbox" data-yg="animations">' +
              '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Анимация набора</div>' +
            '<div data-slot="settings-row-description">Мигающий курсор в конце печатающегося ответа.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control">' +
            '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
              '<input data-slot="switch-input" type="checkbox" data-yg="typing-anim">' +
              '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Свои имена моделей</div>' +
            '<div data-slot="settings-row-description">Подпись в строке ввода и в метаданных сообщений. Выбор модели и сами запросы остаются настоящими.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-alias-editor">' +
              '<div class="yg-alias-list" data-yg="alias-list"><span class="yg-empty">Пока без своих имён</span></div>' +
              '<div class="yg-alias-add">' +
                '<select data-yg="alias-model" aria-label="Модель для переименования"></select>' +
                '<input type="text" data-yg="alias-name" maxlength="48" placeholder="Например, Opus 5.5" aria-label="Своё имя модели" autocomplete="off" spellcheck="false">' +
                '<button type="button" class="yg-button yg-button-small" data-yg="alias-add">Добавить</button>' +
              '</div>' +
              '<div class="yg-subnote">Например, DeepSeek V4.1 Flash Free → Opus 5.5. В списке моделей останется DeepSeek.</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Плавающий контекст</div>' +
            '<div data-slot="settings-row-description">Перенесите индикатор контекста мышью в любое место экрана. Вместо кнопки в шапке, рядом можно показать сброс лимита и потраченную сумму.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-hud-editor">' +
              '<div class="yg-live-head">' +
                '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
                  '<input data-slot="switch-input" type="checkbox" data-yg="hud">' +
                  '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
                '</label>' +
                '<span class="yg-live-state" data-yg="hud-state">Выключен</span>' +
              '</div>' +
              '<div class="yg-inline-toggles">' +
                '<label class="yg-inline-toggle"><span>Сброс лимита</span>' +
                  '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
                    '<input data-slot="switch-input" type="checkbox" data-yg="hud-reset">' +
                    '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
                  '</label>' +
                '</label>' +
                '<label class="yg-inline-toggle"><span>Потрачено</span>' +
                  '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
                    '<input data-slot="switch-input" type="checkbox" data-yg="hud-spent">' +
                    '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
                  '</label>' +
                '</label>' +
              '</div>' +
              '<button type="button" class="yg-button yg-button-small" data-yg="hud-position">Вернуть в правый нижний угол</button>' +
              '<div class="yg-subnote">Если OpenCode не отдаёт данные о лимитах, сброс покажет «нет данных».</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Заставка при запуске</div>' +
            '<div data-slot="settings-row-description">Короткая минималистичная заставка при открытии оболочки.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control">' +
            '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
              '<input data-slot="switch-input" type="checkbox" data-yg="intro">' +
              '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Видео заставки</div>' +
            '<div data-slot="settings-row-description">Свой ролик вместо ягодной анимации. MP4 или WebM, до 32 МБ.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-media">' +
              '<button type="button" class="yg-media-tile" data-yg="intro-tile">' +
                '<span class="yg-media-thumb" data-yg="intro-thumb">' + ICONS.video + '</span>' +
                '<span class="yg-media-copy"><b>Видео заставки</b><small data-yg="intro-meta">MP4 · WebM · без файла</small></span>' +
                '<span class="yg-media-state" data-yg="intro-state">Загрузить</span>' +
              '</button>' +
              '<button type="button" class="yg-remove yg-remove-inline" data-yg="intro-remove" title="Убрать видео" aria-label="Убрать видео">' + ICONS.trash + '</button>' +
              '<input type="file" data-yg="intro-input" accept="video/mp4,video/webm,video/ogg" hidden>' +
            '</div>' +
            '<label class="yg-inline-toggle"><span>Звук заставки</span>' +
              '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
                '<input data-slot="switch-input" type="checkbox" data-yg="intro-sound">' +
                '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
              '</label>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Видео на фон</div>' +
            '<div data-slot="settings-row-description">Живые обои под стеклом. MP4 или WebM, до 40 МБ.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-media">' +
              '<button type="button" class="yg-media-tile" data-yg="video-tile">' +
                '<span class="yg-media-thumb" data-yg="video-thumb">' + ICONS.video + '</span>' +
                '<span class="yg-media-copy"><b>Видео-обои</b><small data-yg="video-meta">MP4 · WebM · без файла</small></span>' +
                '<span class="yg-media-state" data-yg="video-state">Загрузить</span>' +
              '</button>' +
              '<button type="button" class="yg-remove yg-remove-inline" data-yg="video-remove" title="Убрать видео" aria-label="Убрать видео">' + ICONS.trash + '</button>' +
              '<input type="file" data-yg="video-input" accept="video/mp4,video/webm,video/ogg" hidden>' +
            '</div>' +
            '<label class="yg-inline-toggle"><span>Звук видео</span>' +
              '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
                '<input data-slot="switch-input" type="checkbox" data-yg="video-sound">' +
                '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
              '</label>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Звуки интерфейса</div>' +
            '<div data-slot="settings-row-description">Мягкие сигналы успеха, ошибки и уведомлений.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control">' +
            '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
              '<input data-slot="switch-input" type="checkbox" data-yg="sound">' +
              '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        sliderRow('Громкость звуков', 'Тише или громче сигналы Ягодки.', 'soundVolume', 0, 100, ' %') +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Проверить звуки</div>' +
            '<div data-slot="settings-row-description">Послушать, как звучат события.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-sound-tests">' +
              '<button type="button" class="yg-button yg-button-small" data-yg="sound-test" data-kind="success">Успех</button>' +
              '<button type="button" class="yg-button yg-button-small" data-yg="sound-test" data-kind="error">Ошибка</button>' +
              '<button type="button" class="yg-button yg-button-small" data-yg="sound-test" data-kind="notify">Уведомление</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Свои звуки событий</div>' +
            '<div data-slot="settings-row-description">Свой аудиофайл для успеха, ошибки и уведомлений. MP3, WAV, OGG, M4A или FLAC, до 8 МБ.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-sound-events" data-yg="sound-events">' +
              soundEventRow('success', 'Успех') +
              soundEventRow('error', 'Ошибка') +
              soundEventRow('notify', 'Уведомление') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Новые бесплатные модели</div>' +
            '<div data-slot="settings-row-description">Сообщать, когда OpenCode Go добавляет бесплатную модель.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control">' +
            '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
              '<input data-slot="switch-input" type="checkbox" data-yg="auto-free">' +
              '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Секретная фича · автопродолжение</div>' +
            '<div data-slot="settings-row-description">Если ИИ упрётся в лимит, FatRacoon дождётся сброса и отправит «продолжи» в текущий чат. Для бесплатных моделей время сброса берётся из ответа OpenCode; VPN не поможет — запросы идут через сервер OpenCode.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<label data-component="switch" data-appearance="compact" class="yg-switch">' +
              '<input data-slot="switch-input" type="checkbox" data-yg="auto-continue">' +
              '<span data-slot="switch-control"><span data-slot="switch-thumb"></span></span>' +
            '</label>' +
            '<div class="yg-go">' +
              '<span class="yg-go-count" data-yg="free-reset-state">Free-сброс: нет данных</span>' +
              '<button type="button" class="yg-button yg-button-small" data-yg="free-reset-test">Тест</button>' +
              '<button type="button" class="yg-button yg-button-small" data-yg="free-reset-clear">Сбросить</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Бесплатные модели OpenCode Go</div>' +
            '<div data-slot="settings-row-description" data-yg="free-note">Следим за новыми бесплатными моделями и сообщаем о них.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control">' +
            '<div class="yg-go">' +
              '<span class="yg-go-count" data-yg="free-count">—</span>' +
              '<button type="button" class="yg-button yg-button-small" data-yg="free-refresh">Проверить</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row" data-align="start" class="yagodka-row-block">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Стелс-модели</div>' +
            '<div data-slot="settings-row-description">Бесплатные модели, которых нет в коротком списке OpenCode Go: бесплатные маршрутизаторы и модели других провайдеров. Показываем всё, что реально отдаёт сервер.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control" class="yagodka-control-block">' +
            '<div class="yg-stealth">' +
              '<div class="yg-stealth-head">' +
                '<span class="yg-go-count" data-yg="stealth-count">—</span>' +
                '<button type="button" class="yg-button yg-button-small" data-yg="stealth-refresh">Проверить</button>' +
              '</div>' +
              '<div class="yg-stealth-list" data-yg="stealth-list"><span class="yg-stealth-empty">Проверяем модели…</span></div>' +
              '<div class="yg-subnote">Список обновляется вместе с бесплатными моделями. Нажмите на строку, чтобы скопировать ID модели.</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div data-component="settings-row">' +
          '<div data-slot="settings-row-copy">' +
            '<div data-slot="settings-row-title">Сбросить оформление</div>' +
            '<div data-slot="settings-row-description">Вернуть ягодную палитру, обои, стекло и акцент.</div>' +
          '</div>' +
          '<div data-slot="settings-row-control">' +
            '<button type="button" class="yg-button" data-yg="reset">Сбросить</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="yagodka-foot">FatRacoon · by dveizvlini · изменения сохраняются автоматически.</div>';

    panelEls = {
      presets: panelHost.querySelector('[data-yg="presets"]'),
      photo: panelHost.querySelector('[data-yg="photo"]'),
      photoThumb: panelHost.querySelector('[data-yg="photo-thumb"]'),
      photoState: panelHost.querySelector('[data-yg="photo-state"]'),
      photoRemove: panelHost.querySelector('[data-yg="photo-remove"]'),
      photoInput: panelHost.querySelector('[data-yg="photo-input"]'),
      palettes: panelHost.querySelector('[data-yg="palettes"]'),
      colors: panelHost.querySelector('[data-yg="colors"]'),
      swatches: panelHost.querySelector('[data-yg="swatches"]'),
      color: panelHost.querySelector('[data-yg="color"]'),
      glass: panelHost.querySelector('[data-yg="glass"]'),
      desktopGlass: panelHost.querySelector('[data-yg="desktop-glass"]'),
      accentOn: panelHost.querySelector('[data-yg="accent-on"]'),
      animations: panelHost.querySelector('[data-yg="animations"]'),
      typing: panelHost.querySelector('[data-yg="typing-anim"]'),
      live: panelHost.querySelector('[data-yg="live"]'),
      liveState: panelHost.querySelector('[data-yg="live-state"]'),
      liveRecipes: panelHost.querySelector('[data-yg="live-recipes"]'),
      liveCursor: panelHost.querySelector('[data-yg="live-cursor"]'),
      liveReset: panelHost.querySelector('[data-yg="live-reset"]'),
      aliasList: panelHost.querySelector('[data-yg="alias-list"]'),
      aliasModel: panelHost.querySelector('[data-yg="alias-model"]'),
      aliasName: panelHost.querySelector('[data-yg="alias-name"]'),
      aliasAdd: panelHost.querySelector('[data-yg="alias-add"]'),
      hud: panelHost.querySelector('[data-yg="hud"]'),
      hudState: panelHost.querySelector('[data-yg="hud-state"]'),
      hudReset: panelHost.querySelector('[data-yg="hud-reset"]'),
      hudSpent: panelHost.querySelector('[data-yg="hud-spent"]'),
      hudPosition: panelHost.querySelector('[data-yg="hud-position"]'),
      stealthCount: panelHost.querySelector('[data-yg="stealth-count"]'),
      stealthList: panelHost.querySelector('[data-yg="stealth-list"]'),
      stealthRefresh: panelHost.querySelector('[data-yg="stealth-refresh"]'),
      intro: panelHost.querySelector('[data-yg="intro"]'),
      introSound: panelHost.querySelector('[data-yg="intro-sound"]'),
      introTile: panelHost.querySelector('[data-yg="intro-tile"]'),
      introThumb: panelHost.querySelector('[data-yg="intro-thumb"]'),
      introMeta: panelHost.querySelector('[data-yg="intro-meta"]'),
      introState: panelHost.querySelector('[data-yg="intro-state"]'),
      introRemove: panelHost.querySelector('[data-yg="intro-remove"]'),
      introInput: panelHost.querySelector('[data-yg="intro-input"]'),
      videoTile: panelHost.querySelector('[data-yg="video-tile"]'),
      videoThumb: panelHost.querySelector('[data-yg="video-thumb"]'),
      videoMeta: panelHost.querySelector('[data-yg="video-meta"]'),
      videoState: panelHost.querySelector('[data-yg="video-state"]'),
      videoRemove: panelHost.querySelector('[data-yg="video-remove"]'),
      videoInput: panelHost.querySelector('[data-yg="video-input"]'),
      videoSound: panelHost.querySelector('[data-yg="video-sound"]'),
      sound: panelHost.querySelector('[data-yg="sound"]'),
      soundEvents: panelHost.querySelector('[data-yg="sound-events"]'),
      soundTests: Array.prototype.slice.call(
        panelHost.querySelectorAll('[data-yg="sound-test"]')
      ),
      autoFree: panelHost.querySelector('[data-yg="auto-free"]'),
      autoContinue: panelHost.querySelector('[data-yg="auto-continue"]'),
      freeResetState: panelHost.querySelector('[data-yg="free-reset-state"]'),
      freeResetTest: panelHost.querySelector('[data-yg="free-reset-test"]'),
      freeResetClear: panelHost.querySelector('[data-yg="free-reset-clear"]'),
      freeNote: panelHost.querySelector('[data-yg="free-note"]'),
      freeCount: panelHost.querySelector('[data-yg="free-count"]'),
      freeRefresh: panelHost.querySelector('[data-yg="free-refresh"]'),
      reset: panelHost.querySelector('[data-yg="reset"]'),
      ranges: Array.prototype.slice.call(
        panelHost.querySelectorAll('input[type="range"][data-yg-key]')
      ),
      liveRanges: Array.prototype.slice.call(
        panelHost.querySelectorAll('input[type="range"][data-yg-live-key]')
      )
    };

    buildPanelPresets();
    buildPanelPalettes();
    buildPanelSwatches();
    buildPanelLiveRecipes();
    renderAliasPanel();
    syncStealthPanel();
    wirePanel();
  }

  function soundEventRow(event, label) {
    return (
      '<div class="yg-sound-event" data-sound-event="' + event + '">' +
        '<span class="yg-sound-event-name">' + label + '</span>' +
        '<span class="yg-sound-event-state" data-sound-state>Стандартный сигнал</span>' +
        '<span class="yg-sound-event-actions">' +
          '<button type="button" class="yg-sound-action" data-sound-play title="Послушать" aria-label="Послушать">' + ICONS.play + '</button>' +
          '<button type="button" class="yg-sound-action" data-sound-upload>Загрузить</button>' +
          '<button type="button" class="yg-sound-action danger" data-sound-remove title="Убрать звук" aria-label="Убрать звук">' + ICONS.trash + '</button>' +
        '</span>' +
        '<input type="file" data-sound-file accept="audio/*,.mp3,.wav,.ogg,.m4a,.flac,.aac,.webm" hidden>' +
      '</div>'
    );
  }

  function sliderRow(title, description, key, min, max, unit) {
    return (
      '<div data-component="settings-row" class="yagodka-slider-row">' +
        '<div data-slot="settings-row-copy">' +
          '<div data-slot="settings-row-title">' + title + '</div>' +
          '<div data-slot="settings-row-description">' + description + '</div>' +
        '</div>' +
        '<div data-slot="settings-row-control">' +
          '<div class="yg-range">' +
            '<input type="range" data-yg-key="' + key + '" data-yg-unit="' + unit +
              '" min="' + min + '" max="' + max + '" step="1">' +
            '<output data-yg-out="' + key + '"></output>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function liveSliderRow(title, key, min, max, unit) {
    return (
      '<label class="yg-live-slider">' +
        '<span class="yg-live-slider-label">' + title + '</span>' +
        '<input type="range" data-yg-live-key="' + key + '" data-yg-live-unit="' + unit +
          '" min="' + min + '" max="' + max + '" step="1">' +
        '<output data-yg-live-out="' + key + '"></output>' +
      '</label>'
    );
  }

  function colorField(key, label) {
    return (
      '<label class="yg-color-field">' +
        '<span class="yg-color-chip"><input type="color" data-yg-color="' + key + '"></span>' +
        '<span class="yg-color-label">' + label + '</span>' +
      '</label>'
    );
  }

  function buildPanelPresets() {
    Object.keys(PRESETS).forEach(function (id) {
      const preset = PRESETS[id];
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'yg-preset';
      button.setAttribute('data-preset', id);
      button.setAttribute('title', preset.name);
      const thumb = document.createElement('span');
      thumb.className = 'yg-preset-thumb';
      thumb.style.backgroundImage = preset.css;
      const name = document.createElement('span');
      name.className = 'yg-preset-name';
      name.textContent = preset.name;
      button.appendChild(thumb);
      button.appendChild(name);
      panelEls.presets.appendChild(button);
    });
  }

  function buildPanelPalettes() {
    PALETTES.forEach(function (palette) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'yg-palette';
      button.setAttribute('data-palette', palette.id);
      button.setAttribute('title', palette.name);
      const dots = document.createElement('span');
      dots.className = 'yg-palette-dots';
      [palette.colors.surface, palette.colors.chrome, palette.colors.text, palette.accent].forEach(
        function (color) {
          const dot = document.createElement('span');
          dot.className = 'yg-palette-dot';
          dot.style.background = color;
          dots.appendChild(dot);
        }
      );
      const name = document.createElement('span');
      name.className = 'yg-palette-name';
      name.textContent = palette.name;
      button.appendChild(dots);
      button.appendChild(name);
      panelEls.palettes.appendChild(button);
    });
  }

  function buildPanelSwatches() {
    ACCENTS.forEach(function (accent) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'yg-swatch';
      button.setAttribute('data-accent', accent.value);
      button.setAttribute('title', accent.name);
      button.style.background = accent.value;
      panelEls.swatches.appendChild(button);
    });
  }

  function buildPanelLiveRecipes() {
    Object.keys(LIVE_RECIPES).forEach(function (id) {
      const recipe = LIVE_RECIPES[id];
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'yg-live-recipe';
      button.setAttribute('data-live-recipe', id);
      button.setAttribute('title', recipe.note);
      const dot = document.createElement('span');
      dot.className = 'yg-live-recipe-dot';
      dot.setAttribute('data-recipe', id);
      const copy = document.createElement('span');
      copy.className = 'yg-live-recipe-copy';
      const name = document.createElement('b');
      name.textContent = recipe.name;
      const note = document.createElement('small');
      note.textContent = recipe.note;
      copy.appendChild(name);
      copy.appendChild(note);
      button.appendChild(dot);
      button.appendChild(copy);
      panelEls.liveRecipes.appendChild(button);
    });
  }

  function renderAliasPanel() {
    if (!panelEls || !panelEls.aliasList) return;
    const list = panelEls.aliasList;
    const keys = Object.keys(modelAliases || {});
    if (!keys.length) {
      list.innerHTML = '<span class="yg-empty">Пока без своих имён</span>';
    } else {
      list.innerHTML = keys
        .sort(function (left, right) {
          return left.localeCompare(right, 'ru');
        })
        .map(function (key) {
          return (
            '<span class="yg-alias-row">' +
              '<span class="yg-alias-copy"><b>' + escapeHtml(modelAliases[key]) + '</b>' +
                '<small>' + escapeHtml(key) + '</small></span>' +
              '<button type="button" class="yg-alias-remove" data-alias-remove="' +
                escapeHtml(key) + '" title="Убрать имя" aria-label="Убрать имя">×</button>' +
            '</span>'
          );
        })
        .join('');
    }
    const select = panelEls.aliasModel;
    if (!select) return;
    const current = select.value;
    if (!aliasModelOptions.length) {
      select.innerHTML = '<option value="">Модели загружаются…</option>';
      return;
    }
    select.innerHTML = aliasModelOptions
      .map(function (model) {
        return (
          '<option value="' + escapeHtml(model.name) + '">' +
            escapeHtml((model.providerID ? model.providerID + ' · ' : '') + model.name) +
          '</option>'
        );
      })
      .join('');
    if (current) {
      const exists = aliasModelOptions.some(function (model) {
        return model.name === current;
      });
      if (exists) select.value = current;
    }
  }

  function updateAliasOptions(models) {
    const seen = new Set();
    aliasModelOptions = (Array.isArray(models) ? models : [])
      .filter(function (model) {
        if (!model || !model.name) return false;
        if (seen.has(model.name)) return false;
        seen.add(model.name);
        return true;
      })
      .sort(function (left, right) {
        return String(left.name).localeCompare(String(right.name), 'ru');
      });
    renderAliasPanel();
  }

  function addModelAlias(source, alias) {
    const key = String(source || '').trim();
    const value = String(alias || '').trim();
    if (!key || !value) {
      toast('Выберите модель и введите своё имя', 'error');
      return;
    }
    if (key === value) {
      toast('Своё имя совпадает с настоящим', 'error');
      return;
    }
    modelAliases[key] = value.slice(0, 48);
    applyAliases();
    renderAliasPanel();
    scheduleSave();
    toast('Имя модели сохранено');
  }

  function syncStealthPanel() {
    if (!panelEls || !panelEls.stealthList) return;
    if (panelEls.stealthCount) {
      panelEls.stealthCount.textContent = stealthModels.length
        ? 'Найдено: ' + stealthModels.length
        : 'Нет данных';
    }
    if (!stealthModels.length) {
      panelEls.stealthList.innerHTML =
        '<span class="yg-stealth-empty">Стелс-моделей не найдено. Нажмите «Проверить».</span>';
      return;
    }
    panelEls.stealthList.innerHTML = stealthModels
      .map(function (model) {
        const context = model.limit && model.limit.context
          ? formatTokens(model.limit.context)
          : '—';
        const copy = String(model.providerID || 'unknown') + '/' + String(model.id);
        return (
          '<button type="button" class="yg-stealth-row" data-stealth-id="' +
            escapeHtml(model.id) + '" data-stealth-copy="' + escapeHtml(copy) +
            '" title="Скопировать ' + escapeHtml(copy) + '">' +
            '<b>' + escapeHtml(model.name) + '</b>' +
            '<span>' + escapeHtml(model.providerID || 'unknown') + ' · ' + context + '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function wirePanel() {
    panelEls.presets.addEventListener('click', function (event) {
      const button = event.target.closest('[data-preset]');
      if (!button) return;
      const id = button.getAttribute('data-preset');
      if (!PRESETS[id]) return;
      state.wallpaper = id;
      state.preset = id;
      apply();
      syncUI();
      scheduleSave();
    });

    panelEls.palettes.addEventListener('click', function (event) {
      const button = event.target.closest('[data-palette]');
      if (!button) return;
      const palette = paletteById(button.getAttribute('data-palette'));
      if (!palette) return;
      state.palette = palette.id;
      state.colors = paletteColors(palette);
      state.accent = palette.accent;
      state.accentOn = true;
      apply();
      syncUI();
      scheduleSave();
    });

    panelEls.colors.addEventListener('input', function (event) {
      const input = event.target.closest('[data-yg-color]');
      if (!input) return;
      const key = input.getAttribute('data-yg-color');
      if (!state.colors[key]) return;
      state.colors[key] = input.value;
      state.palette = 'custom';
      apply();
      syncPanel();
      scheduleSave();
    });

    panelEls.photo.addEventListener('click', function () {
      if (!photo) {
        panelEls.photoInput.click();
        return;
      }
      state.wallpaper = 'photo';
      apply();
      syncUI();
      scheduleSave();
    });

    panelEls.photoInput.addEventListener('change', function () {
      const file = panelEls.photoInput.files && panelEls.photoInput.files[0];
      panelEls.photoInput.value = '';
      if (!file) return;
      panelEls.photoState.textContent = 'Готовим…';
      preparePhoto(file)
        .then(function (dataUrl) {
          photo = dataUrl;
          state.wallpaper = 'photo';
          apply();
          syncUI();
          scheduleSave();
          send({ type: 'wallpaper', action: 'save', dataUrl: dataUrl });
          toast('Обои обновлены');
        })
        .catch(function (error) {
          updatePanelPhoto();
          toast(error.message || 'Не удалось загрузить фото', true);
        });
    });

    panelEls.photoRemove.addEventListener('click', function (event) {
      event.stopPropagation();
      photo = null;
      if (state.wallpaper === 'photo') {
        state.wallpaper = PRESETS[state.preset] ? state.preset : DEFAULTS.preset;
      }
      apply();
      syncUI();
      scheduleSave();
      send({ type: 'wallpaper', action: 'clear' });
      toast('Фото убрано');
    });

    panelEls.glass.addEventListener('change', function () {
      state.glass = panelEls.glass.checked;
      if (!state.glass) state.desktopGlass = false;
      apply();
      syncUI();
      scheduleSave();
    });

    panelEls.desktopGlass.addEventListener('change', function () {
      setDesktopGlass(panelEls.desktopGlass.checked);
    });

    panelEls.ranges.forEach(function (input) {
      input.addEventListener('input', function () {
        const key = input.getAttribute('data-yg-key');
        state[key] = Number(input.value);
        updatePanelRange(input);
        apply();
        scheduleSave();
      });
    });

    panelEls.swatches.addEventListener('click', function (event) {
      const button = event.target.closest('[data-accent]');
      if (!button) return;
      state.accent = button.getAttribute('data-accent');
      state.accentOn = true;
      state.palette = 'custom';
      apply();
      syncUI();
      scheduleSave();
    });

    panelEls.color.addEventListener('input', function () {
      state.accent = panelEls.color.value;
      state.accentOn = true;
      state.palette = 'custom';
      apply();
      syncUI();
      scheduleSave();
    });

    panelEls.accentOn.addEventListener('change', function () {
      state.accentOn = panelEls.accentOn.checked;
      apply();
      syncUI();
      scheduleSave();
    });

    panelEls.animations.addEventListener('change', function () {
      state.animations = panelEls.animations.checked;
      apply();
      syncUI();
      scheduleSave();
    });

    panelEls.typing.addEventListener('change', function () {
      state.typingAnim = panelEls.typing.checked;
      apply();
      syncPanel();
      scheduleSave();
    });

    panelEls.live.addEventListener('change', function () {
      state.live.enabled = panelEls.live.checked;
      apply();
      syncPanel();
      scheduleSave();
      toast(
        state.live.enabled ? 'Живой фон включён' : 'Живой фон выключен',
        'info'
      );
    });

    panelEls.liveCursor.addEventListener('change', function () {
      state.live.cursor = panelEls.liveCursor.checked;
      applyLive(document.getElementById('yagodka-wallpaper'));
      syncPanel();
      scheduleSave();
    });

    panelEls.liveRecipes.addEventListener('click', function (event) {
      const button = event.target.closest('[data-live-recipe]');
      if (!button) return;
      const id = button.getAttribute('data-live-recipe');
      if (!LIVE_RECIPES[id]) return;
      state.live.recipe = id;
      seedLive();
      applyLive(document.getElementById('yagodka-wallpaper'));
      syncPanel();
      scheduleSave();
    });

    panelEls.liveRanges.forEach(function (input) {
      input.addEventListener('input', function () {
        const key = input.getAttribute('data-yg-live-key');
        if (!state.live[key] && state.live[key] !== 0) return;
        state.live[key] = Number(input.value);
        updateLiveRange(input);
        applyLive(document.getElementById('yagodka-wallpaper'));
        scheduleSave();
      });
    });

    panelEls.liveReset.addEventListener('click', function () {
      state.live = normalizeLive(DEFAULTS.live);
      seedLive();
      apply();
      syncPanel();
      scheduleSave();
      toast(
        'Живой фон сброшен: Сок, скорость 55%, насыщенность 60%, зерно 18%. Переключатель выключен.',
        'info'
      );
    });

    panelEls.aliasAdd.addEventListener('click', function () {
      addModelAlias(panelEls.aliasModel.value, panelEls.aliasName.value);
      panelEls.aliasName.value = '';
    });

    panelEls.aliasName.addEventListener('keydown', function (event) {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      addModelAlias(panelEls.aliasModel.value, panelEls.aliasName.value);
      panelEls.aliasName.value = '';
    });

    panelEls.aliasList.addEventListener('click', function (event) {
      const remove = event.target.closest('[data-alias-remove]');
      if (!remove) return;
      const key = remove.getAttribute('data-alias-remove');
      if (!key || !modelAliases[key]) return;
      delete modelAliases[key];
      applyAliases();
      renderAliasPanel();
      scheduleSave();
      toast('Своё имя убрано', 'info');
    });

    panelEls.hud.addEventListener('change', function () {
      state.hud.enabled = panelEls.hud.checked;
      apply();
      syncPanel();
      scheduleSave();
      toast(
        state.hud.enabled
          ? 'Плавающий индикатор включён — перетащите его мышью'
          : 'Плавающий индикатор выключен',
        'info'
      );
    });

    panelEls.hudReset.addEventListener('change', function () {
      state.hud.showReset = panelEls.hudReset.checked;
      applyHud();
      syncPanel();
      scheduleSave();
    });

    panelEls.hudSpent.addEventListener('change', function () {
      state.hud.showSpent = panelEls.hudSpent.checked;
      applyHud();
      syncPanel();
      scheduleSave();
    });

    panelEls.hudPosition.addEventListener('click', resetHudPosition);

    panelEls.stealthRefresh.addEventListener('click', function () {
      syncFreeModels(true);
    });

    panelEls.stealthList.addEventListener('click', function (event) {
      const row = event.target.closest('[data-stealth-copy]');
      if (!row) return;
      const id = row.getAttribute('data-stealth-copy');
      if (!id) return;
      copyText(id)
        .then(function () {
          toast('ID модели скопирован: ' + id, 'success');
        })
        .catch(function () {
          toast('Не удалось скопировать ID', 'error');
        });
    });

    panelEls.intro.addEventListener('change', function () {
      state.intro = panelEls.intro.checked;
      syncPanel();
      scheduleSave();
      toast(state.intro ? 'Заставка включена' : 'Заставка выключена');
    });

    panelEls.introSound.addEventListener('change', function () {
      state.introSound = panelEls.introSound.checked;
      syncPanel();
      scheduleSave();
      toast(
        state.introSound ? 'Звук заставки включён' : 'Звук заставки выключен',
        'info'
      );
    });

    panelEls.introTile.addEventListener('click', function () {
      if (!introVideo) {
        panelEls.introInput.click();
        return;
      }
      if (introVideoData) {
        window.__yagodkaPlayIntro();
      } else {
        loadIntroVideo().then(function () {
          window.__yagodkaPlayIntro();
        });
      }
    });

    panelEls.introInput.addEventListener('change', function () {
      const file = panelEls.introInput.files && panelEls.introInput.files[0];
      panelEls.introInput.value = '';
      if (!file) return;
      panelEls.introState.textContent = 'Готовим…';
      prepareVideo(file, 32)
        .then(function (dataUrl) {
          introVideo = 'https://yagodka.localhost/intro-video';
          introVideoData = dataUrl;
          introVideoPromise = null;
          send({ type: 'intro', action: 'save-video', dataUrl: dataUrl });
          updatePanelMedia();
          toast('Видео заставки добавлено', 'success');
        })
        .catch(function (error) {
          updatePanelMedia();
          toast(error.message || 'Не удалось загрузить видео', 'error');
        });
    });

    panelEls.introRemove.addEventListener('click', function (event) {
      event.stopPropagation();
      introVideo = null;
      introVideoData = null;
      introVideoPromise = null;
      if (els && els.intro) els.intro.classList.remove('video-mode', 'has-custom-bg');
      send({ type: 'intro', action: 'clear-video' });
      updatePanelMedia();
      toast('Видео заставки убрано', 'info');
    });

    panelEls.videoSound.addEventListener('change', function () {
      state.videoSound = panelEls.videoSound.checked;
      applyWallpaper();
      syncPanel();
      scheduleSave();
    });

    panelEls.videoTile.addEventListener('click', function () {
      if (!wallpaperVideo) {
        panelEls.videoInput.click();
        return;
      }
      state.wallpaper = 'video';
      apply();
      syncUI();
      scheduleSave();
      toast('Видео-обои включены', 'success');
    });

    panelEls.videoInput.addEventListener('change', function () {
      const file = panelEls.videoInput.files && panelEls.videoInput.files[0];
      panelEls.videoInput.value = '';
      if (!file) return;
      panelEls.videoState.textContent = 'Готовим…';
      prepareVideo(file, 40)
        .then(function (dataUrl) {
          wallpaperVideo = 'https://yagodka.localhost/wallpaper-video';
          wallpaperVideoData = dataUrl;
          wallpaperVideoPromise = null;
          state.wallpaper = 'video';
          send({ type: 'wallpaper', action: 'save-video', dataUrl: dataUrl });
          apply();
          syncUI();
          scheduleSave();
          updatePanelMedia();
          toast('Видео-обои включены', 'success');
        })
        .catch(function (error) {
          updatePanelMedia();
          toast(error.message || 'Не удалось загрузить видео', 'error');
        });
    });

    panelEls.videoRemove.addEventListener('click', function (event) {
      event.stopPropagation();
      wallpaperVideo = null;
      wallpaperVideoData = null;
      wallpaperVideoPromise = null;
      if (state.wallpaper === 'video') {
        state.wallpaper = PRESETS[state.preset] ? state.preset : DEFAULTS.preset;
      }
      send({ type: 'wallpaper', action: 'clear-video' });
      apply();
      syncUI();
      scheduleSave();
      updatePanelMedia();
      toast('Видео-обои убраны', 'info');
    });

    panelEls.sound.addEventListener('change', function () {
      state.sound = panelEls.sound.checked;
      syncPanel();
      scheduleSave();
      if (state.sound) previewSound('success');
      toast(state.sound ? 'Звуки включены' : 'Звуки выключены', 'info');
    });

    panelEls.soundTests.forEach(function (button) {
      button.addEventListener('click', function () {
        previewSound(button.getAttribute('data-kind') || 'info');
      });
    });

    if (panelEls.soundEvents) {
      panelEls.soundEvents.addEventListener('click', function (event) {
        const row = event.target.closest('[data-sound-event]');
        if (!row) return;
        const kind = row.getAttribute('data-sound-event');
        if (event.target.closest('[data-sound-play]')) {
          previewSound(kind);
          return;
        }
        if (event.target.closest('[data-sound-upload]')) {
          const input = row.querySelector('[data-sound-file]');
          if (input) input.click();
          return;
        }
        if (event.target.closest('[data-sound-remove]')) {
          if (!customSoundEntry(kind)) return;
          customSounds[kind] = null;
          soundBufferCache.clear();
          updatePanelSounds();
          send({ type: 'sound', action: 'clear', event: kind });
          toast('Свой звук убран', 'info');
        }
      });
      panelEls.soundEvents.addEventListener('change', function (event) {
        const input = event.target.closest('[data-sound-file]');
        if (!input) return;
        const file = input.files && input.files[0];
        input.value = '';
        if (!file) return;
        const row = input.closest('[data-sound-event]');
        const kind = row && row.getAttribute('data-sound-event');
        if (kind) saveSoundFile(kind, file);
      });
    }

    panelEls.autoFree.addEventListener('change', function () {
      state.autoFree = panelEls.autoFree.checked;
      syncPanel();
      scheduleSave();
      toast(state.autoFree ? 'Слежение за моделями включено' : 'Слежение выключено');
    });

    panelEls.autoContinue.addEventListener('change', function () {
      state.autoContinue = panelEls.autoContinue.checked;
      syncPanel();
      scheduleSave();
      toast(
        state.autoContinue
          ? 'Автопродолжение включено'
          : 'Автопродолжение выключено'
      );
      if (state.autoContinue) {
        resumeAutoContinue();
        resumeFreeLimit();
        watchLimits();
        watchLimitEvents();
      } else {
        cancelScheduledContinue();
        clearFreeResume();
        stopFreeResumeWatch();
        updateFreeResetPanel();
      }
    });

    if (panelEls.freeResetTest) {
      panelEls.freeResetTest.addEventListener('click', function () {
        const sessionId = lastKnownSessionId();
        if (!sessionId) {
          toast('Тест: сначала откройте чат', 'error');
          return;
        }
        const at = Date.now() + 15 * 1000;
        try {
          localStorage.setItem(FREE_TEST_GUARD_KEY, String(Date.now()));
        } catch (error) {}
        armFreeResume(sessionId, at, 'test', true);
        toast('Тест: сброс через 15 сек, отправка не выполнится', 'notify');
        updateFreeResetPanel();
      });
    }

    if (panelEls.freeResetClear) {
      panelEls.freeResetClear.addEventListener('click', function () {
        clearFreeResume();
        stopFreeResumeWatch();
        freeLimitResetAt = null;
        try {
          localStorage.removeItem(FREE_SEND_GUARD_KEY);
          localStorage.removeItem(FREE_TEST_GUARD_KEY);
          sessionStorage.removeItem('yagodka.limit');
          sessionStorage.removeItem('yagodka.continue');
        } catch (error) {}
        updateHudDetails();
        updateFreeResetPanel();
        toast('Счётчик автопродолжения сброшен', 'info');
      });
    }

    panelEls.freeRefresh.addEventListener('click', function () {
      syncFreeModels(true);
    });

    panelEls.reset.addEventListener('click', function () {
      state = normalize(DEFAULTS);
      apply();
      syncUI();
      scheduleSave();
      toast('Настройки оформления сброшены');
    });
  }

  function syncPanel() {
    if (!panelEls) return;
    [
      ['glass', state.glass],
      ['desktopGlass', state.desktopGlass],
      ['accentOn', state.accentOn],
      ['animations', state.animations],
      ['typing', state.typingAnim],
      ['intro', state.intro],
      ['introSound', state.introSound],
      ['videoSound', state.videoSound],
      ['sound', state.sound],
      ['autoFree', state.autoFree],
      ['autoContinue', state.autoContinue],
      ['live', state.live.enabled],
      ['liveCursor', state.live.cursor],
      ['hud', state.hud.enabled],
      ['hudReset', state.hud.showReset],
      ['hudSpent', state.hud.showSpent]
    ].forEach(function (entry) {
      const input = panelEls[entry[0]];
      if (!input) return;
      input.checked = entry[1];
      input.closest('[data-component="switch"]').toggleAttribute(
        'data-checked',
        entry[1]
      );
    });
    panelEls.color.value = state.accent;

    if (panelEls.liveState) {
      panelEls.liveState.textContent = state.live.enabled ? 'Включён' : 'Выключен';
    }
    if (panelEls.hudState) {
      panelEls.hudState.textContent = state.hud.enabled ? 'Включён' : 'Выключен';
    }

    Array.prototype.forEach.call(
      panelEls.liveRecipes.querySelectorAll('[data-live-recipe]'),
      function (button) {
        button.classList.toggle(
          'active',
          state.live.recipe === button.getAttribute('data-live-recipe')
        );
      }
    );

    panelEls.liveRanges.forEach(function (input) {
      const key = input.getAttribute('data-yg-live-key');
      input.value = state.live[key];
      updateLiveRange(input);
    });

    renderAliasPanel();

    Array.prototype.forEach.call(
      panelEls.colors.querySelectorAll('[data-yg-color]'),
      function (input) {
        const key = input.getAttribute('data-yg-color');
        const value = state.colors[key] || '#000000';
        input.value = value;
        const chip = input.closest('.yg-color-chip');
        if (chip) chip.style.background = value;
      }
    );

    Array.prototype.forEach.call(
      panelEls.palettes.querySelectorAll('[data-palette]'),
      function (button) {
        button.classList.toggle(
          'active',
          state.palette === button.getAttribute('data-palette')
        );
      }
    );

    Array.prototype.forEach.call(
      panelEls.presets.querySelectorAll('[data-preset]'),
      function (button) {
        button.classList.toggle(
          'active',
          state.wallpaper === button.getAttribute('data-preset')
        );
      }
    );

    Array.prototype.forEach.call(
      panelEls.swatches.querySelectorAll('[data-accent]'),
      function (button) {
        button.classList.toggle(
          'active',
          button.getAttribute('data-accent').toLowerCase() === state.accent.toLowerCase()
        );
      }
    );

    panelEls.ranges.forEach(function (input) {
      const key = input.getAttribute('data-yg-key');
      input.value = state[key];
      input.disabled = !state.glass && (key === 'blur' || key === 'opacity');
      updatePanelRange(input);
    });

    updatePanelPhoto();
    updatePanelMedia();
    updatePanelSounds();
    updateFreeResetPanel();
  }

  function updatePanelMedia() {
    if (!panelEls) return;
    const hasIntro = !!introVideo;
    const hasVideo = !!wallpaperVideo;
    const videoActive = state.wallpaper === 'video' && hasVideo;

    panelEls.introTile.classList.toggle('active', hasIntro);
    panelEls.introState.textContent = hasIntro ? 'Показать' : 'Загрузить';
    panelEls.introMeta.textContent = hasIntro
      ? 'Видео готово · нажмите для просмотра'
      : 'MP4 · WebM · до 32 МБ';
    panelEls.introRemove.style.display = hasIntro ? 'grid' : 'none';
    panelEls.introThumb.classList.toggle('has-media', hasIntro);
    panelEls.introThumb.innerHTML = hasIntro ? ICONS.play : ICONS.video;

    panelEls.videoTile.classList.toggle('active', videoActive);
    panelEls.videoState.textContent = hasVideo
      ? videoActive
        ? 'Активно'
        : 'Выбрать'
      : 'Загрузить';
    panelEls.videoMeta.textContent = hasVideo
      ? 'Видео готово · ' + (videoActive ? 'сейчас на фоне' : 'нажмите, чтобы включить')
      : 'MP4 · WebM · до 40 МБ';
    panelEls.videoRemove.style.display = hasVideo ? 'grid' : 'none';
    panelEls.videoThumb.classList.toggle('has-media', hasVideo);
    panelEls.videoThumb.innerHTML = hasVideo ? ICONS.play : ICONS.video;

    panelEls.videoSound.disabled = !hasVideo;
    panelEls.introSound.disabled = !hasIntro;
  }

  function updatePanelRange(input) {
    const key = input.getAttribute('data-yg-key');
    const output = panelHost.querySelector('[data-yg-out="' + key + '"]');
    if (output) {
      output.textContent = input.value + (input.getAttribute('data-yg-unit') || '');
    }
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const percentage = max > min ? ((Number(input.value) - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--pct', percentage + '%');
  }

  function updateLiveRange(input) {
    const key = input.getAttribute('data-yg-live-key');
    const output = panelHost.querySelector('[data-yg-live-out="' + key + '"]');
    if (output) {
      output.textContent =
        input.value + (input.getAttribute('data-yg-live-unit') || '');
    }
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const percentage = max > min ? ((Number(input.value) - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--pct', percentage + '%');
  }

  function updatePanelPhoto() {
    if (!panelEls) return;
    const active = state.wallpaper === 'photo' && !!photo;
    panelEls.photo.classList.toggle('active', active);
    panelEls.photoState.textContent = photo
      ? active
        ? 'Активно'
        : 'Выбрать'
      : 'Загрузить';
    if (photo) {
      panelEls.photoThumb.style.backgroundImage = 'url("' + photo + '")';
      panelEls.photoThumb.classList.add('has-image');
      panelEls.photoRemove.style.display = 'grid';
    } else {
      panelEls.photoThumb.style.backgroundImage = '';
      panelEls.photoThumb.classList.remove('has-image');
      panelEls.photoRemove.style.display = 'none';
    }
  }

  function zeroCostModel(model) {
    return (
      Array.isArray(model.cost) &&
      model.cost.length > 0 &&
      model.cost.every(function (tier) {
        return !tier.input && !tier.output;
      })
    );
  }

  function syncFreeModels(notify) {
    fetch(location.origin + '/api/model', {
      headers: { accept: 'application/json' },
      credentials: 'same-origin'
    })
      .then(function (response) {
        return response.ok ? response.json() : null;
      })
      .then(function (payload) {
        if (!payload || !Array.isArray(payload.data)) return;
        const active = payload.data.filter(function (model) {
          return (
            model &&
            model.status !== 'deprecated' &&
            (model.modelID || model.id) &&
            model.name
          );
        });
        updateAliasOptions(active);
        hudCatalogFromModels(active);
        const models = active.filter(function (model) {
          return model.providerID === 'opencode' && zeroCostModel(model);
        });
        const ids = models.map(function (model) {
          return model.modelID || model.id;
        });
        let known = [];
        try {
          known = JSON.parse(localStorage.getItem('yagodka.freeModels') || '[]');
        } catch (error) {}
        const fresh = ids.filter(function (id) {
          return known.indexOf(id) < 0;
        });
        try {
          localStorage.setItem('yagodka.freeModels', JSON.stringify(ids));
        } catch (error) {}

        stealthModels = active
          .filter(function (model) {
            if (!zeroCostModel(model)) return false;
            const id = String(model.modelID || model.id);
            return !(model.providerID === 'opencode' && ids.indexOf(id) >= 0);
          })
          .map(function (model) {
            const id = String(model.modelID || model.id);
            return {
              id: id,
              providerID: model.providerID || 'unknown',
              name: model.name || id,
              limit: model.limit || null
            };
          })
          .sort(function (left, right) {
            const provider = String(left.providerID).localeCompare(String(right.providerID));
            if (provider !== 0) return provider;
            return String(left.name).localeCompare(String(right.name), 'ru');
          });
        syncStealthPanel();

        if (panelEls && panelEls.freeCount) {
          panelEls.freeCount.textContent = ids.length ? 'Включено: ' + ids.length : 'Нет данных';
        }
        if (panelEls && panelEls.freeNote && ids.length) {
          panelEls.freeNote.textContent =
            'Бесплатные модели Go уже доступны: ' + ids.slice(0, 4).join(', ') +
            (ids.length > 4 ? ' и ещё ' + (ids.length - 4) : '') + '.';
        }
        if (notify) {
          toast(
            fresh.length
              ? 'Новая бесплатная модель: ' + fresh[0]
              : 'Бесплатные модели Go включены (' + ids.length + '), стелс: ' + stealthModels.length
          );
        } else if (fresh.length && state.autoFree) {
          toast('Новая бесплатная модель: ' + fresh[0]);
        }
      })
      .catch(function () {});
  }

  // ---------------------------------------------------------------- sounds
  // Every cue is synthesised with Web Audio, so the shell ships no audio
  // assets and the volume/timbre follow the active appearance.

  function rawAudio() {
    if (!audioContext) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      try {
        audioContext = new Ctor();
      } catch (error) {
        return null;
      }
    }
    return audioContext;
  }

  function audio() {
    if (!state.sound) return null;
    const context = rawAudio();
    if (!context) return null;
    if (context.state === 'suspended' && audioUnlocked) {
      context.resume().catch(function () {});
    }
    return context;
  }

  function customSoundEntry(kind) {
    const entry = customSounds && customSounds[kind];
    if (!entry || typeof entry !== 'object' || typeof entry.url !== 'string' || !entry.url) {
      return null;
    }
    return entry;
  }

  function loadSoundBuffer(entry) {
    if (!entry || !entry.url) return Promise.resolve(null);
    const cached = soundBufferCache.get(entry.url);
    if (cached) return cached;
    const context = rawAudio();
    if (!context) return Promise.resolve(null);
    const promise = fetch(entry.url, { cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) throw new Error('sound ' + response.status);
        return response.arrayBuffer();
      })
      .then(function (buffer) {
        return new Promise(function (resolve) {
          try {
            context.decodeAudioData(buffer, resolve, function () {
              resolve(null);
            });
          } catch (error) {
            resolve(null);
          }
        });
      })
      .catch(function () {
        return null;
      })
      .then(function (buffer) {
        if (!buffer) soundBufferCache.delete(entry.url);
        return buffer;
      });
    soundBufferCache.set(entry.url, promise);
    return promise;
  }

  function preloadSounds() {
    if (!state.sound) return;
    ['success', 'error', 'notify'].forEach(function (kind) {
      const entry = customSoundEntry(kind);
      if (entry) loadSoundBuffer(entry);
    });
  }

  function prepareAudio() {
    const unlock = function () {
      audioUnlocked = true;
      const context = audio();
      if (context && context.state === 'suspended') {
        context.resume().catch(function () {});
      }
      preloadSounds();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);
  }

  function tone(context, frequency, at, length, volume, type, glide) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type || 'sine';
    oscillator.frequency.setValueAtTime(frequency, at);
    if (glide) {
      oscillator.frequency.exponentialRampToValueAtTime(glide, at + length);
    }
    const peak = Math.max(0.0001, volume);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(at);
    oscillator.stop(at + length + 0.03);
  }

  function playSound(kind) {
    if (!state.sound) return;
    const context = audio();
    if (!context) return;
    const entry = customSoundEntry(kind);
    if (entry) {
      if (context.state === 'suspended' && audioUnlocked) {
        context.resume().catch(function () {});
      }
      loadSoundBuffer(entry).then(function (buffer) {
        if (!buffer || !state.sound) {
          const fallback = audio();
          if (fallback && fallback.state === 'running') synthSound(kind, fallback);
          return;
        }
        const active = audio();
        if (!active || active.state !== 'running') return;
        const source = active.createBufferSource();
        source.buffer = buffer;
        const gain = active.createGain();
        gain.gain.value = Math.min(1, (state.soundVolume / 100) * 0.9);
        source.connect(gain);
        gain.connect(active.destination);
        source.start();
      });
      return;
    }
    if (context.state !== 'running') return;
    synthSound(kind, context);
  }

  function synthSound(kind, context) {
    const now = context.currentTime + 0.012;
    const volume = (state.soundVolume / 100) * 0.24;
    if (volume <= 0.0002) return;
    if (kind === 'success') {
      tone(context, 659.25, now, 0.18, volume, 'sine');
      tone(context, 987.77, now + 0.085, 0.34, volume * 0.9, 'sine');
      tone(context, 1318.51, now + 0.085, 0.26, volume * 0.28, 'triangle');
    } else if (kind === 'error') {
      tone(context, 329.63, now, 0.22, volume, 'triangle', 246.94);
      tone(context, 196, now + 0.13, 0.38, volume * 0.78, 'sine', 174.61);
    } else if (kind === 'notify') {
      tone(context, 523.25, now, 0.18, volume * 0.8, 'sine');
      tone(context, 659.25, now + 0.09, 0.2, volume * 0.8, 'sine');
      tone(context, 783.99, now + 0.19, 0.4, volume * 0.9, 'sine');
    } else {
      tone(context, 739.99, now, 0.22, volume * 0.7, 'sine');
      tone(context, 987.77, now + 0.04, 0.16, volume * 0.24, 'triangle');
    }
  }

  function previewSound(kind) {
    audioUnlocked = true;
    const context = audio();
    if (!context) return;
    if (context.state === 'suspended') {
      context
        .resume()
        .then(function () {
          playSound(kind);
        })
        .catch(function () {});
      return;
    }
    playSound(kind);
  }

  function formatSoundSize(bytes) {
    const size = Number(bytes) || 0;
    if (size >= 1024 * 1024) return (size / (1024 * 1024)).toFixed(1) + ' МБ';
    return Math.max(1, Math.round(size / 1024)) + ' КБ';
  }

  function soundMime(file) {
    if (file && file.type && /^audio\//.test(file.type)) return file.type;
    const ext = String((file && file.name) || '')
      .split('.')
      .pop()
      .toLowerCase();
    const map = {
      mp3: 'audio/mpeg',
      wav: 'audio/wav',
      ogg: 'audio/ogg',
      oga: 'audio/ogg',
      m4a: 'audio/mp4',
      mp4: 'audio/mp4',
      aac: 'audio/aac',
      flac: 'audio/flac',
      webm: 'audio/webm'
    };
    return map[ext] || '';
  }

  function saveSoundFile(kind, file) {
    const mime = soundMime(file);
    if (!mime) {
      toast('Нужен аудиофайл: MP3, WAV, OGG, M4A или FLAC', 'error');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      toast('Звук больше 8 МБ', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onerror = function () {
      toast('Не удалось прочитать звук', 'error');
    };
    reader.onload = function () {
      let dataUrl = String(reader.result || '');
      dataUrl = dataUrl.replace(/^data:[^;,]*/, 'data:' + mime);
      if (dataUrl.indexOf('data:audio/') !== 0) {
        toast('Формат звука не поддерживается', 'error');
        return;
      }
      customSounds[kind] = {
        url: 'https://yagodka.localhost/sound/' + kind + '?v=' + Date.now(),
        mime: mime,
        size: file.size
      };
      soundBufferCache.clear();
      updatePanelSounds();
      send({ type: 'sound', action: 'save', event: kind, dataUrl: dataUrl });
      toast('Свой звук сохранён', 'info');
    };
    reader.readAsDataURL(file);
  }

  function updatePanelSounds() {
    if (!panelEls || !panelEls.soundEvents) return;
    Array.prototype.forEach.call(
      panelEls.soundEvents.querySelectorAll('[data-sound-event]'),
      function (row) {
        const kind = row.getAttribute('data-sound-event');
        const entry = customSoundEntry(kind);
        row.classList.toggle('has-file', !!entry);
        const state = row.querySelector('[data-sound-state]');
        if (state) {
          state.textContent = entry
            ? 'Свой файл · ' + formatSoundSize(entry.size)
            : 'Стандартный сигнал';
        }
        const remove = row.querySelector('[data-sound-remove]');
        if (remove) remove.disabled = !entry;
      }
    );
  }

  const TOAST_ICONS = {
    success:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle class="ti-ring" pathLength="1" cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><path class="ti-check" pathLength="1" d="M7.6 12.3l2.9 2.9 6-6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    error:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle class="ti-ring" pathLength="1" cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><path class="ti-cross" pathLength="1" d="M8.6 8.6l6.8 6.8M15.4 8.6l-6.8 6.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    info:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle class="ti-ring" pathLength="1" cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><path class="ti-stem" pathLength="1" d="M12 11v5.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle class="ti-dot" cx="12" cy="7.8" r="1.15" fill="currentColor"/></svg>',
    notify:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path class="ti-bell" pathLength="1" d="M17.6 9.3a5.6 5.6 0 00-11.2 0c0 5.3-2.2 6.4-2.2 6.4h15.6s-2.2-1.1-2.2-6.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path pathLength="1" d="M9.9 19a2.3 2.3 0 004.2 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle class="ti-dot" cx="17.6" cy="6" r="2.5" fill="currentColor"/></svg>'
  };

  function toast(message, kind) {
    if (!els) return;
    if (kind === true) kind = 'error';
    if (kind !== 'error' && kind !== 'success' && kind !== 'notify') kind = 'info';
    const node = els.toast;
    if (els.toastIcon) els.toastIcon.innerHTML = TOAST_ICONS[kind] || TOAST_ICONS.info;
    if (els.toastText) {
      els.toastText.textContent = message;
    } else {
      node.textContent = message;
    }
    node.className = 'toast show ' + kind;
    node.setAttribute('data-kind', kind);
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      node.classList.remove('show');
      node.classList.remove('success', 'error', 'notify', 'info');
    }, kind === 'error' ? 3200 : 2700);
    playSound(kind);
  }

  function preparePhoto(file) {
    if (!file.type || file.type.indexOf('image/') !== 0) {
      return Promise.reject(new Error('Выберите файл изображения'));
    }
    return loadImage(file).then(function (image) {
      const attempts = [
        [2000, 0.85],
        [1800, 0.82],
        [1500, 0.78],
        [1200, 0.75]
      ];
      let data = '';
      for (let index = 0; index < attempts.length; index += 1) {
        const maxDim = attempts[index][0];
        const quality = attempts[index][1];
        const scale = Math.min(1, maxDim / Math.max(image.width, image.height));
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        context.fillStyle = '#080a10';
        context.fillRect(0, 0, width, height);
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';
        context.drawImage(image, 0, 0, width, height);
        data = canvas.toDataURL('image/jpeg', quality);
        if (data.length <= 1350000) break;
      }
      if (data.length > 2600000) {
        throw new Error('Фото слишком большое — попробуйте другое');
      }
      return data;
    });
  }

  function loadImage(file) {
    return new Promise(function (resolve, reject) {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = function () {
        URL.revokeObjectURL(url);
        resolve(image);
      };
      image.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('Не удалось прочитать изображение'));
      };
      image.src = url;
    });
  }

  // -------------------------------------------------------------- markup

  const BRAND_ICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAp4klEQVR42u29d3ycV5kv/n3Oecu8M+rVkm3ZKrZsS3acOE6M4/Q4lU0DEgiBAJeb3aXdTS7sLpeSzWX5QfbDZYHLZVkWWAIkELwkJJAe4iROseMWN7lJciTL6mVGU99yzvP7Y2akkWwH0+7uXvR8PvpoNH7rU79POcfAHM3RHM3RHM3RHM3RHM3RHM3RHM3RHM3RHM3RHM3RHM3RHM3RHM3RHM3RHM3RHP1RiP6I1xW5zwxAz7H6/x5JACAiEFGhQOQca07DrD8gCQB62bJllaOjo5cCaLcsCwBGmZkLrOJ3tSqZ+xG5H5oT4SxhCiHuBDDohEJcWlqqAGQAvCClvGqWRfw2Qp2yKiEEpJSQUhZamPiTZz4RwTCMjwLgv7/3c+Psxwa9xFDs108/lr72mqvcXCz41ooVK6zcOUaOsUbBZzlLOHmh4uKLLy4CsBHA3wL4JoCvAXjvu6avR3/Kmk/hcPgsAOprX/lyf5CeOP6Jj/758AvP/nKYmRPMqcymh350orq6igG82NTUVJrX5vzPKWIGERFqa2sXA/gqgDcNw1DLlrXy1VddyZddehEbhqEA7LZtu/FP2RKElAIAnrxg/TqXOTO+pKU5mtP4sZeef+IEs9LM7PZ1HzxSUVHhA9gM4HoAdwD4MID3A7gBwHkA6gBACoGcto81NTXyV+77Yrzr4BsjzKk4M6eYOdHXc7h7+bJWDWDrPffcY/wpCkAAQCQSWQVA7dq2JfGt//3VYQBcVBQJhBDc2Lh4+P77v7fj3bfcPNHetmJoXm1tvL6ujluamnn5suXctnwFL1vayg0LF3JZWRmbphm1THMLgJeKi4v56//4D2NBamycOa2YlR4f6pm4/3vf7nvqVw+PMLPe/srzxwUR27Z9+R8JWPyHzgMMIUSgtf5C69Ilnz10+I3R5cvOto4c7SzWWmsAXFpSgrraOjQ2NcmmRYupvq6Oi4qKAtMwmIhAIGYASgXwfF8c7+sz/s93vkVnn7XK3fTQjxMLGxeXwk0bCpT62jf+Kfnlf/iqNTo6GgEoc/TATtGyYrm7cOGSor6+vvuEEJ/TWhsAgv8sAjB+z/OVUoqI6PI7P/wBFRsZdQ8dPhIGoJe3LuP1695GS5csobKSUggh2A8CrYKAlNbS8z2wZjAYzNmLhR2HgyDga666evzhn/2ARMiuZDeN8Vgiesu736ef3/xiJQBh25Z2Xc8+1tMTtKw426ytqRJ9fX1V/xldiPH7ws66uroKy7KWDw4ND1557U21jYsa6frrrkPr0lYigFzXRSKZAIFAgijwFSmtmZmzkVYIMgwJQ0rOuC61NDWhbfmKsh/8YBOtPXclGyFrZONV1xsn+gcqLMvSSint+wEJIbiivEIDGn6gAMD/UxKAAKCEEBgfH7/E87yyb37rX/j9731v7KrLLysbGhr1U+m0lWMwpJBwPR9CCFRVVwaVlWUUDodEECg1MTGphoZGRCqdMSzLJJKCk6kkBZMKzz73Kg8ND5X5fmAC0FppDQBaa1ldVRUsaVlsIDPpjo+NCwB9fyoCEAB0S0tLSWdn572e573/Q3fcPnLfl+51qurmByoVp+GRcf/hh5+SrucZBHDG83Xj4gVYc0471dXXkGWaIgs7IZiJ4/G4OnK0x3vjjQPGxHjUtG2LQrYFrTUaFjaYn/nrT/MDP32QX9+5A7ZlkdaaN2xY75dUzbcP7d2VGBgcJCnlHqVUvvb0fyN2FmbiPCum6jOtfxm/g9tRxcXFrZ2dnY8ualjY+uMffm9iw8Ubw/BiPrx0mdas62qriurmVenOrl4mIl6/7my+8JK3SRihbHxUmkEgaE1+OmM5IRvnrV2lVq5s9ba//kZ6x859tu96Rihks+e5LKXEf7njg1RaWkrPPv9rAqDed9utApDi2V9vNpVS42vXLtuxffsh/BELf/lSiCYiDUCd7sBs1SV77G9SCPptmX/HHXeE7r///oPXv/26ukd/+XD84P599ve/d7+zd2/HxLLWlspP/+1dXF1VHfz4gYfR1zdgbNiwVly8caPu6zrkb37xZf9o5zEzCHxRXl6uzlq5Qpx33hpRVlMlvMm4VEqzEwnrwYFh/5lnt2BgYNhynBC0UmAAJcUl+Ncf3Y9UJp7evvUlS5qW97b1lzhbt21/nJlvJCIjFwv4Dwy1Ke9yiQhKqXkAzgawCkAzgIrcMeMA9gJ4HEB3AY/59xWAASBYsWKF1dHRcf+CBfOvefihB3sffuSxmkcf/WWFVlo4YUee6B/Qn7r747EP3PFe8zvfedBpaKgX77v95vQ/fvOfgwd+9FNnIhqVAFgIQVprSClRX18X3HzT9ekPfuA9ZnFZmZOYiMJxHNbMwUtbtmHnzv3SMg0iQWAGSymx98C+ifvuu8cYHxlVS9vPrSgpKdkYj8d/zcx57csX6/TvYRF5N6OklFBK1eSSx5tN0zy/qKioQvk+BAlYlgnbDoGZEU/EEYvHEwD+D4DPFlgK/y4CELkT2TTNVb7vf7u5qbHtmiuv6t67Z0/rkc4uJ51JKxKC59fO00op46KLLxy9/NLLI0ePdkeuuuqSEw899FDZT372sFNbU02GNNj3fU2CyDQM0pqRzmQomUxyU1Oj+9d/fZd35bUbHW9y0gqU4nAkrPfvO8LPPvsSKa3JMAxIKXU0FjOO9XbHh4aH8MSTTzsAfg3gdQCvRSKRXel0emiWMOitXMbprJ2IwMxLAHwUwHvOOXt1zRWXXo41a85BaWlpEItGVU9PDx040IHDhw8jmUxyKBTitOuaXce6ZTqTeQTALQU9Ef5tBCABqHe9611y06ZNfwXg3kULF0YaGxpGJqKx6lh8Ug8OD6ny0jJKZzLkeS4WL1yEa6+51m9bvsIkQXrv/r19v3j0sUWVFeWYiEYxMDTEmYzLAJPjOKirrUVpcQlAoEwmI9Jp13/3rTcnPvOZT1lOyI4kJuO6qLgI/f1D6le/+rWYmIiRHbJgWTaPjo7SF778RZpXO49Xta8Snd2dGBwaxGQ8PgZgO4BfhUKhX3me15PNCbOo9wwsQgJQFRUVJePj458Jh8MfuWrjxqKbrr8B7W1tvjQNpFMpoXMKYRgGVKBwov8EXn75FWx5+WWkkkm2bds9cPhQOJ3J3APgf+ave6YCyJvvWgD/6DjOBQvr61V5WZl2XdcEoDIZl4kIQgpmZp3KpOGEHGNB/QIqLy/XFeUV4rWtrwrTNHkiFg16jx+XpSWlXBSJQGuFiViM44kEFtbPR3VVlQAYRETRiShaW1sTX/nKF9TyVe0lybFxEQrZOpXK4PEnN6Onpw+WaaKoqIj3dxygb377W7j743+llja38EB/vxgYHTGOdh5Fx6GDGBganATwNIB/EkJszgnirYKjASAwDOPCIAi+M7++ftn7brtNX7B+vR8KhQzDNMlxHBhSwvU8+J6XlZiUsC0LlmXhxIl+PPLoo9i2datKZzLo7u3xTa3bXeBYAV9P25ChgoP+WgjxQP28usVNDYt8IaQRjU0KFWhtWZZfXFxEA8PDpMHDZeVlg2vPPUdd//ZrMzfddK2qratJJ5OTcmB4ZHR4aNhKJBLGgvp6UT9vHkIhG44T5urKKhJCiKHhYVRXVhFA0JoRiYQxMjoa+vnDj6EoHImdu+48oX3fJGJua1uKVDqj+voGhe971LBwIRjgH/z4h1jV1i4rq6qpvKxMty9fodaevUY1NzU5ALWNjI3eoZRaD6CbiHoL3r1QCAYRBaZp/hdm/bP5dXW1DfMXeF1dXfTUU0+JF196kXbs2InOzk6kUimUlpZweXk5GYaBIAgQKAXX9VBaWoJ155+PktJS0X2sO5iYmHDSQZAE0fMFwj+tAPLM//9s27q3edFi7dghDoKAm5obU3/2Z9dmPvj+28SnPv3JVGf3sWDziy86yWQy0td3onrP3n0lTz79bLikqEh9+rP3Fl++cYP80O236csuu1CUlJYm+/oGvKHhYYtAwjAktGYqLipCWVkpCTFdxNSaYVmmJpD51FPPhY4cOpK84IK3+cXlZbabSlNrazNCIYuPHetDJpOmlW3tNBGdwHMvbqZzVp0N0zQokUwKEiRqqmr4nNWrVfvyNg5UsOTEQP8HmbmmqanplYmJiXRO43WBe/gLrfV36mvn6cqy8sD3fVMIQbZtk9aMeDyO3t5e7N69C9te3059fSdQXlaO+nnzQARoraC1hut6aGtrQ3NTM297fbuYiEWr1qxZ8y8DAwNqtteRp2D+SiHEg40NDX6kqIiv3Hhp6nOf+xvvEx+907j4ikuclsYGI1JWE977xi7vuV9vtoQg0przHPQ//KE7kmef1RqKj09IgJ36+nrz4ssvM95143VeTU1t4sjRTj00PGLbti2ISAshKFv8nzZBzUxEQCQcpo6Dh8OP/fKpYH7dvOTy1e1Se75ZX1+D+vpaHDt2nCdjcaqoKKc39u7RO3bvQnNjExVHiqAVQwUBeZ4nSkqK6ZxVq4MlzS3cPziwrqen53rHcXYEQXAcgE1EvpTy7YZhPPDOG2702tvayLJtSQAlk0mk02kIKWHbNizThGmZcF0X3d3d2LptKwYGB9HQ0ICqqkq4rgchCKlUGosaGmjRokX66WefrRoaGnpEaz1YAGxOEoDMJRi3lJaUXNu0uDH9xXs/4//FJ/4yXF9dGfE9z3KTKfJ9H9pL4bzzztXbd+x2Ozu7TcdxEhuvuDT5w+9/273hHTeWpycnpWmYzGD2PI/dVFKGnZBzzrq1oXfceJ0fdpz07t17OZVK2bZt8ew0kgoSmpDjcCqZtB997Anzze7exJpzV3vF5eV2eUlELl3aFMSik7rj4GHave8NMRGNoqaqmhYvXIRAKQgikCAoX8F1XVFTXS3WnXuel06n67qOdb9XSnkYwL6Kior6ZDL5xN988pPOf7/rLm5rb5MXXrCB1q9/G9pXtqO4uBjj4xOYGB/PllZy7VDbtkEgdHZ1Yeu2bQiFQli6dCmUVmACMpkMtTQ1Bc+/+II5NDy8XQixm5lnuKEZFpATwDpDGlf/97s+lr7l9lvDidEx0w98DSKWMtu90kpzuLzCXlA3L73llVeDQ3tf9z5854ciCxfUl6Sik8g2aCjf1oIUAkprnY4nRCQSsc6/cANffeVlXnfXsdShw0dDtm1KKQ3WzFlLoJlZpTQkO05I7N13IPTYL5/U4VAotqq9jZywE1qytFE1NTUlvLRvdXZ1GW3LVnBNTQ2YGMRZXSMikCR4rg8GyzWrz/ZDjmMfONhxq+M4+ycnJz982SWXXPSpu+/2B4YGDa0UNGtYloXa2lqcvXo1zjt/LUpLStHX14doLAbbtsHMYAChkI3A9/H69u0YHx/H6tVnQQiJIAhQXBThHTt3yaOdnd1CiKeZeUYgLuwg5RXxcDKdog0XrDN0JmNIKVVe4jx9EEH5PDo2agaBsiuqqpxULBZKRCeVkGLm5ZihtWbf80VxdQM/8ujj8YYFze7ihfOd79//z+F7/+7TMWakE4mEMAwj15bMtSeJAAJYM7RmLisp4VQyFbrnni9W3PiO23X/wFCStbbOWrW0/Nvf/278A+9/38gDm35K3W8eg21a0DkG5R9ZSAFmjWg0Zlx24cXqvbe8W6XT6X+LhMMf/NhffiQIAmWUlpYiHHay/tT3kU6nMZmIw3EcXH/99fj85z6HCzdsQCKRgNZZK1NKQ0iJkpJibH5hM77+9a+zUgGklGAQLVy4ELmM+aSE7KTu0XnntYycODF+xxWXX2KtOKvd8lJplkLQDDERSArpffpzX0hv376TystKxi687NqIZM9QQQClNbTWxMwkhKBQcbGwi2q8xx7ZFL3ltvfbf/PJu7z1G9Y56cnJ0Jr151tXXHpRquPgYa+rq9uyLFsYhlHAOpoOEJxV52Qyheamxambb7jWiVRUk+d50S99+Uvu/T96wLn2iqutthUr4HvBVI+ZRH5OKXs9EkAmnaGW5haEQiHdcagDw4PDOHBgPwYHBklKiaqqKjiOgyCYvk4mk0Y4HMa6detQWVmJffv2w/N9mKYJZg0wEHbCeLOnlwYGB3De2rWwLAs9vb3ixS1bYoLou8z8lnNBcmAgmmHmkgMdB6/8yF/cOQGtIlopLYjyzw9BAoHvyxtv/DO9amUbf+Tjd5eNDA2kV599lqqYV6Mtp5SscHFgOmGtA0+9/Oq22F9+5GO4777/ZfzTN7/qfuLuvyrNxGOWEEK5qRTNq61x3vmOG7QTjiR27tzNsVjMNE1DSGlwQYcefhAI27b9j3/szvSXvvJlwyCWDz74s+jtd9ypnnvuhZqb3n5DaO2aczmTzkwxXQiasqop36YBkoR0OkPLly6j0bEx2vLaK0Saaf+BA9i27XUcPHgQhmGioWEhTMOA7/kQUkJpBddzsWxZK1qXLOU9e/ZSMpmEZVrIZ9+O46C7qxue52P9+vXc1dUlnnv++fhDDz307U2bNulCJ0unyANozZo1oZ07d756yztvXvbQpk2uHx8p8TxPScOgwvqrlFKYRUX61ZdejX7sv33SPHTkqG5pasTiRQ1GoFQyGouFenp6zVgs7l939RXBfV+8Vy5uXVKcHBslaRg8DT01hBAiVFqi+o71JP/lX36Ix594WkajUcc0TRJCKKWUWL5iWfQTH//I6FntrQv37T3kHOg44u/etYeKiiJGw6JFGpqRybiQhkChouU1OKt905bFmkGCIKXEV/731xD4PpYtWcKu55HrulBKoa1tBd59y61oampEPJEACZGtayiF4qIinOjvx1f+11cRnZiAZdtgrcHZgIpkKoX/8bef1ulM2vivH/nLzpaWlvbOzk63sEBHp8uCa2pqmoaHhze/46Yb6x/80XddKxKOZKJR1qxZkMj65qx/R6SkREDIzJ6du4IXtryCrq5jSmsVKistS6xdew5dtP5tdnndfAuZuJlMprU05ClLuCpQcMKOkOFiPz42knzmmV/7Tz612RkdGY04jsN1dXWqoqwcYJDWWpiWRUWRCAdKsed5xGAIIoABzvnKUxSLpyv2AtCK4YQdHD56GN/+/nexcvkKOKFQ9mwipJJJWJaFW2+5BRs3XoFUKjUl1EApFEUiON7Xh/vu+wdkMhkYhgHNDCEI6VQaTU1N+oqNVxifuPvurkWLFrX39PRkfpMApoRQV1fXMDAw8KPGxYvO//u//3zixuuuLgk7jgwCH0GgChvDEETkRMIEy9GAzEdggvZEkEoh47oshOCppCvPpKxfh2FImKaJIAgwPDxOJ/oG6M2eE+7gwIhUKhAAwfc8yiIlYpGtjua1OsftWf0Rzn3SDIiCf9MzxaG1RlFRBP/8g++ip7cXZ7W1w8uVGYQQCJRCKpXCdddcg9tuew8ymUz2vjkhlBYXY9fuN/D1b3wDlmVOWR/lsrOaujrzqWefOay1bs8NDEwJ4HQjHAzATCaTEwBurq6sXnHkUBcN9A9TJFIkhBBwnFA+IGcHq0DwPI+9VBJeOkF+OkFeOgnfdZmZWUoJAk0xnQTBNA3Ytg0pBGKxBA4e7MSWLa/jlZdfx4EDR/XY6LihlCKtNQI/AGeZDyIUvGRuggsEVlwQs2n6cz4YnywfIBfupWGgtKQUr2x7DeXZ8RjSnH9WgZBtY9/+/Uil0lhzzhr4gT81KpnJZNDU2IhEIoGOAx2wQ6F8PGBpGLr7WLeMTk72ENG3z3Q4VxJRwMyfW1A//y/+20c+5q1qa7cCX8ldu/ajoqKMmxoXUiFCyL7sKabdclpJORhoWSYsywYAPT4ew8GDXcErr+7Eyy9vF/v3HkJ0IgqCgB2yyDAMkMgjmXxAxaw+R/47npHJUUGIm0JAuZwAOTdFBTFCKYWqykocPHwIk/E4lRQVzeymMMMJhbD/wAFYpoGVK1cik3EhBGVBiQrQ0tyMXbt3I5lIwJDZcVZDSj2ZSMjJeHw3ET04uwYlT9cDsG27GcADH7jtdlFaUiKSiST5fkBnnd3mXXXlRdL3fZp6mdN1caQk2wnBtC0IQZxMpun48QHs2XOQt2x5nV59ZScOdRyR42MxwcgmPoZhTCHOGVpLudRuxggjTfkZLmA8neRcaQacnbKK3DWJCFpphCNhjIyNIuO7uOTCi9HR0aEdx6H8wzAzbCtrCc3NTZg/fz48P1t6UEGA0tIy+J6Pnbt36ZwVkBBCjY6PG8lU6gkienp2Qe5UPWESQmjXdT91/rlrw0tblnixWMxgBsory4Krr7pIZjF+VitPinU8DVUnonH/+PF+DAwMm8NDI3p8PIZ0Kk3MTKZlQhoSTtiB1gxWDE36tL2paZbnmTg9T8SFNz7lI+VcVy4s5XMMLiiNEQGu62JlWzte2fYqNm68Akor2rx5M4qLi6G1nnKdJAQeePAn/NnPfoYMKaFzbiqTSWPNuefg8SceJ9dzSQgB1hrpdBoADp12tHCWqqiioqIK27bfuXrlWRxPxCWRADPjqqsu9ooijuH7wZRrOCWQzdosfN8X8XhS+r7PTtgRVVXlVFldDiccggoCuGkXvhfM6r2d3K3IFTVyQ1wMTLNwhvsjLjyNZl5G81TpALm/SU7fk4SA7weYV1MLgLC/owN/fued1NjYiEwmk0VX2Qk+tm2be3t76aUXXkTYcaC1zuYpvo/qqmo0NzeT63qQQsLzfZnOZBjA7lwS9paZsCQidl33GscJfWDB/PnBgrp64fk+LVxcn7r80gtCqXRaCClxWpSXe2MGUFpSRE0tDbR8xRKsbFuCtvZWtLctxdLWJsxfUAfLshBPJBCPJ2FIA1LOxO+FGB75OlHBTWa6KZrpr2ZA3FnHFfi2qRjN2XJyOBLGnn17YdkWrrxiI2pqarB167YpkefyURJEGB4dxbp16wrcJiMUsjE4NIQDBzrgOI6ejE8aI2NjbwL4/KlGJk+ygJyUznddjxsXNXIkUoTOY92qqXkBQYjpAEKnhteF+M/zfaQSKaQSSaTTLlQQwLJM1NZW4ezVK3DTTVfigx+6hTdeeSHbIYvTyXS25qQ5Cx1nVp9mCedkRHRaPEfTSpFFJzloqvPt++ngLoVAdVUVnzhxQqcSCV6ypAUXX3wRUqkUpiE0w7JtDAwMoKPjIEKhUNYKsqV01NbU5nvAwUQsxgCeJ6LMKZpAJwkgj9ObW1uW0uKFC+loVycd7z+uzlt7rnDTuYfgUzB+BsSbDnBTiEhkNVRrDd8PkEpnkE67iETCtGHDefTBD93KrSuWcCqZ4twEBKDzzOWTeDrlihgFFdSC0ltO26dOn+HeePrN9QxzA2vm8rJyjI2PUaAUXM/DJZdcgqKiIuQGv2Ykj/v27ZtZvdUakUiETNNEOpMWE9EoAdjEp9EScRo9Lp1fXw/bsvHYE4/zhevXmXZxOBQEeaB9Csaf5LdPNxGTRR2CskLRSiGVTCESDslbb307n/+2NSqVSoMkzZQzz2zaZOMSZhnkdMkh/8J5K5nxmKcZVsk+LlNROIJkMkVKa/L9APPq6rB0yZJsLMhZQX6spqenB+l09vu8YpimCRAwNDJqBkHQsSK7HuKUAwGnW9DglZaU4ODRQ+gfHOAN69cDrsuUK0H8ZhdU8OcpBTQDvkBIgSBQnEm78pprLqH29tZUJp2hbKDnmXAU0zA0l4QV+Hk+hcD55MfLAwhR+HlaeJZlIlCBDlSQh9NYvmzZlJvJX0tKiYnoBBLxBISUYGYYpsnj4+M8ORnXE7EoAfjHDsA7lfs5lQDyf3fFEwneuXu3Xli/AJUV5dBKvyXD33r+63S4cjqSZ90Oc+D75pVXXyQiRRFPKUXQVODjczo6q6h2EqPziCfn76eO1wXnCZrWx1zMydd/QMRaczaNJEBphfoF8zGjaZQTgOf5SKaSkLlO2fDQMHUe7VTjExNGJpM5CuCB/IDXGbmgnOk+vmP3Ttq55w1qXdrKhbnMKQdaTs2LUw1NzvpMJyEez/d1aWmJvXr1CnieDyHpLaQ+83LTLinPXJ5Z+xGF3xcwvyAQE4h9zyetNcXjcRjSgNYaJcXFME2DtdacRWDZu+UhqNaM3p7jGOgfQM/xXkwm4kJKeReA9Fup52wBqFzL7LmR0dEXJycnrfl1dToeT0DMiDSnQBl8JuNeVCCswtrZFPdAIKhAiaWtzYGUMtBTWWiB+5kVHGbGN5oKzqxzP8j9VlzgxrJM56mYwFM6kc6kEbJsDPYPYGxsjAURhxwHpmnSVGqXXeOgtdZ6Ymycjxw6jMnJSSilgldee80C8D2t9eOnG8h6qxhAAJRpmn9lGNKzDFNMTMS0yi2oAM/KlugtLOJUVz4pJhTgxJxPV4HiiopSu7S0SARekHMdJxvR7PtOpQyzn2NKwFzgovJYNqvM+XoPCUHRyRhFIhEY0uDjvcf5ze43eWxklIPAZ601gkAhCAJKplJgALHoJDIZF+VlZf4DP/upNTo+tmvdunUfn92AP1MBcK4fOs4M3wxZcnBwmFKpNAspz8QbnNIC6EwOznEl2xA3RVFxETHrGQEyz0Qu0Pyp+loO35MASJ6iTFUQsAmAChTFE3EIQ+YrddBKYXR0FNXV1UxZyE2JRBJdXd0cjcaQSqU4lU7D9X1yXVeUlpSKiooKKiqKBP/64x/az7/wQnd5efmNW7duTZ8itz9zAQAItFI+a03RaBw9Pf2wzWyzYUZxBmfkos8wPk+rMCE7TTF1K80nQ8mpnKAgpEz5ecr69RkSypefGVJKdPccA2UpPxYC13MxHp1A/bw6Yq0JYDJNA9FYDIFSlFuTy4IEgiDAsqVL4Tgh/5+++x3rqWeeOVpSUnLVxMTE8VNNwZ2pAAAALS0tYwyMTcYnYUiJHTv2Qmlmeqt53lOFGj7Nd6dyTQVl5Wzv1Zs+/CS8VtCoBxeEFJ6BbE66MRGccAgdhw7CdV2Ul5VB+QHAgDQNxCYnEU8ksLihgZVSuQCrRV9fH4mCMmwQ+KiurlZV1dX67774BfvlV199sbKy8pLJycnO3+T3z8QCRHd3twvgSF9/P8JhR/cc66X9+w9rx7FJa1XgWwt+n7HfPzn4FnawpBBIJlOITyZgGOaMqqZWs+Ckng7uM7LnQoyP7GgLEcG0DBzo6ED/QD9aW5ZA5Tp7DMA0TfT1n4BhGJg/fz55vg8pDSQSSfT09pBhmtBasxRCMaBik5PmN771TePg4cNfu+eee64YGxvr/22Y/1YWkP/+5c7uLmjWbFk2nt/8mhyfiAWWlV2/dZI68+ki5Wl80En9BM5lkgaGhkZVKpmCNESO4bnsGdOMnn7SrFuZxvIF/j53Tcs2ESiF3Xv24EjnUSxfthyO40ArDZJZ0zWkRGd3F2pralBSXIxMJs22beNo51GMj49r27J8rbWaiMXMvoF+81jPm1sTyeSlQoi77r333uCt8P5vK4DcOms81nO8NzgxMCDDEQepRAqPPvos+X4A0zCgpoRwmgSg0DLeKkcoOC6XlumDB7s0c24Vd643G08mp1qBM6qbudLCDHQaaLBiSGnANE0MDg9h++4d6D1+HE2NjaibNw+e62eZr7Mxxw8CHOk8ymvPWaPKy8pUZWVVoLUOXt26lV3fMwZHhu3eE33W0Mjwdtd1b2fm9UT0gtZanuHagzNepKez7yz2B0Gw+bVtWzfecvM7PNMyjBPH+8XPH35Sv/Md18BxQkY6ldYi1+/NRkwGuLBpy2ewECergTpXBhgYHKYjR7oNy7SYOfu9Y9vYtfcN2KbFZ686i9LpDPKZKguewvhTZQJDgoTARHQCb/b0YGRkBIEKUF9fj9aWVihfZc/NJWamlRXS6NiYTGcy8ueP/gLDIyPoPtaNo52d0MzdAJ4FsAnA8wA4pwjyt9X6M10lSawZUsqvbNuxfeNFF2yg0pJSWDbQ3dUjf/zjX3jXvP3S5PzFC4vTEzGhtNJSGicnBjP4zydjw1nVTkNIbNmynXzXQ8gJgZXOzocKgWg0qjVrnCvX0FSpQU8NgEIIgpQGlFYYHR/Hif4+jIyMQufS17LSMlq1vD2nqgwikW0nKoZl23zoyGEw8/jjTz25E0AUwAkAhwHsArCPQGme2c5Vvw/zf5MAFIMFMz+TcTNPPv70k9d86PY7/FjMlSHb5pGRMetLX/yGWrm6dfTPP/pfS+AHoURskkkQSyFPo/R02oK91grhogjv3L5XHzpwROaZX0ijY6MUiUSybcHc0C/lShWBUkikkhgbG8PQ8DCisVjW95smGCxCts2rV66CYcps4C1QBCEFNGu1Z99eC8A3pZT35Ffy58dWcvFEFniI34vxZ7zTlNaaiouL79q15w13++6dsqS0mINAQQrBLU1N4UceeaLikouvTu/Y9Ua0qKrWjxQXC82aVBBA66z2vjU0zU4khMNhHDt2nJ99ZgtZlpXT7GkDCpRCX38/lZeVk+/52nUzmIhG0XfiBDoOHeLXd2zH69u349CRw4jGYpBSTsUpKSSval9JISeEIFAgElM9Yq0ZdshGV3e37O077lqW9YBSSmitTaW1kdv8QxYs9FN/yGWwv2lrFwZg+L4/Yprmm4ePHr2pdclSXVpSIpTSCALFbStW0PDQSPizf/c/sWf37szChfMzjc1NZBUVC1OQUEqJIAigWWc355gWCLNmYtaIFEfQ8+YJ/PzfnqAguw8ECutqpmVieHgYz7+4GTWV1Tw8PIye4710ov8EBoeGMBGNwvM8yo3FsCCi3Mghg1lXV1eJRQ0NCHyV6+1mdZtkNlbZdkj98qnHjYHBgV8y87dy9bCgoHPA/15bFRCAoKGhIdTT07M0CAJ14OBB1F06D57ngUggPhnHZRddrJsaG+0Hf/bT0KafP+qtXXuO+55b3pm58rKLzbYVyxRKi8yssH0J3yeogLRmIYgYgnjvnoN4+qkXEfg+DNPIlr4534bUcBwHezv2QTOzbduIJ+ICRCyy26TlXZLODYhpANr3fRGdjFmDw0OytrZWCZEf4cj1NDg7yGWFbPT2Hae9+/bCMIyvB0HwH2avCAKA0tLS8p6enl8sb1120fXXvD2oqqykTDqDfF1ICoHJyTgW1M/n9737NrVz9y5j1543jLs/9WlXCJFqaW6qPGvVSrS3LeeW5ia/YeF8VFSUB5FwxHNd19m/74i5f+9BWJYFaRrZ6TdBU1msMCQymTS2bn9dNy9u5Eg4rN1MZqo2pJlJKSVc15UZ16VkKonY5CSisSiSqVQPM6dNKZe2NDezKQ3KWyARQTPDtqzg6eeesQKlnhRCvPi7YPk/lgAEEalYLPYPa1afc9EH3vu+tOu6tue6U41zEsjtYihgZKedWUojQ4LCoZD15UzG+9cjRzs3HDnauXrTzx9pA7AQQKWUUlqWJdLpdOTGt9+ASzZciHQqhRl901y7sjhcjC2vvqInolGDmfHSqy9PM19rBCqA7wfa9/2o0moQwBEAuwFssyyr1/O8fwURAt9nQxiUr98zGBXl5fqVba+JfR0Hgkgk8jfJZJL+o+yWQgDU5z//eXHvvfduXNXWDkkkDEMGtl0CIDvJHChFfuCTl0mJYz3H5Lbt2+WRrk4znoi/jOxGewkhxE+I6Ce5uRlRUVFRPDEx0ZJOp/9tReuy6rZly7TneZSrPGbjBGlmxRRyHCSSSe+Z558LEdHXorHYU5jel0EDSAFIABgFMARglIjUVHPH8/7tovUbzrv91vdkUqmkwQwtDclCSGatedvO7damXzxMQoiPp1Kpfb8vpscfeMuy/FqmT5im+aW6mtpwOBJBfhLM93y4notUOoVUKqVS6fQogKMAngTwjRxj5KwynRZCMDP/YsO69Te85523+Bk3I30/u5cQiNgQEoZhaCLieCLOP3roJ3bHoYP71qxZs2bnzp0+nWIUctbEgQQg1qxZg507d3Zcc8WVLc2Lm+AFHjzfRzwex9jEOHp6e3Gs582J3LzON/89mP/bbNaxCMBKANUAinLfpQDEcto3XFpaOjA5OTlRwJBT9slaWlqszs7O3ve885aa1StXBVppkCC4rkee74lkKklDIyN4s+dNHDjYgcl4fJtt2+91XbcLgJlTitmFDZ71Oa88FwL4DHI7MeaeeQzZnUx2OsBz6WyyJf4j728tCnetPdVen7P2+zR+w7oDALgNQHdRJOJWVlRwZUUFFxcXa9uyUgD6AWxDdreR6+655x7x+2wwWPiMhe9Q8MzyP8OuieI0heXZY0+/DV4O5SyrPHf9JIBJAGNCiMlZ8z2/q4bOHr+iWTu7639vzad/R6vSs/05z5w/kW+1zQvm/v+AP8i96Tf48zmaozmaozmaozmaozmaozmaozmaozn6f4r+f1gmu5BGsjZvAAAAAElFTkSuQmCC';

  const ICONS = {
    star:
      '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.4c.5 4.6 4.3 8.4 9.6 9.6-5.3 1.2-9.1 5-9.6 9.6-.5-4.6-4.3-8.4-9.6-9.6 5.3-1.2 9.1-5 9.6-9.6Z" fill="currentColor"/></svg>',
    sliders:
      '<svg viewBox="0 0 16 16" fill="none"><path d="M3 4.5h10M6.2 3.2v2.6M3 8h10M9.8 6.7v2.6M3 11.5h10M5.2 10.2v2.6" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>',
    min:
      '<svg viewBox="0 0 12 12" fill="none"><path d="M2 6.5h8" stroke="currentColor" stroke-width="1.1"/></svg>',
    max:
      '<svg viewBox="0 0 12 12" fill="none"><rect x="2.2" y="2.2" width="7.6" height="7.6" rx="1.1" stroke="currentColor" stroke-width="1.1"/></svg>',
    restore:
      '<svg viewBox="0 0 12 12" fill="none"><rect x="2" y="3.6" width="6.4" height="6.4" rx="1" stroke="currentColor" stroke-width="1.05"/><path d="M4.4 3.6V2.4c0-.55.45-1 1-1H9.6c.55 0 1 .45 1 1V6c0 .55-.45 1-1 1H8.4" stroke="currentColor" stroke-width="1.05"/></svg>',
    close:
      '<svg viewBox="0 0 12 12" fill="none"><path d="M2.2 2.2l7.6 7.6M9.8 2.2l-7.6 7.6" stroke="currentColor" stroke-width="1.1"/></svg>',
    image:
      '<svg viewBox="0 0 16 16" fill="none"><rect x="2" y="2.5" width="12" height="11" rx="2" stroke="currentColor" stroke-width="1.15"/><circle cx="6" cy="6.2" r="1.1" fill="currentColor"/><path d="M3.2 12l3.1-3.2 2.1 2.1 1.7-1.8 2.7 2.9" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trash:
      '<svg viewBox="0 0 16 16" fill="none"><path d="M3.5 4.5h9M6.2 4.5V3.2c0-.4.3-.7.7-.7h2.2c.4 0 .7.3.7.7v1.3M4.6 4.5l.5 8.1c0 .55.45 1 1 1h3.8c.55 0 1-.45 1-1l.5-8.1M6.8 7v4M9.2 7v4" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>',
    market:
      '<svg viewBox="0 0 16 16" fill="none"><path d="M2.5 6.2 3.7 2.8h8.6l1.2 3.4M2.5 6.2h11M3.2 6.2v6.4c0 .4.3.7.7.7h8.2c.4 0 .7-.3.7-.7V6.2M6.4 13.3V9.4h3.2v3.9" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.5 6.2c0 1 .7 1.7 1.6 1.7s1.55-.7 1.55-1.7c0 1 .7 1.7 1.6 1.7s1.55-.7 1.55-1.7c0 1 .7 1.7 1.6 1.7s1.55-.7 1.55-1.7" stroke="currentColor" stroke-width="1.05" stroke-linecap="round"/></svg>',
    browser:
      '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.6" stroke="currentColor" stroke-width="1.1"/><path d="M2.6 8h10.8M8 2.4c1.5 1.55 2.25 3.4 2.25 5.6S9.5 12.05 8 13.6C6.5 12.05 5.75 10.2 5.75 8S6.5 3.95 8 2.4Z" stroke="currentColor" stroke-width="1.05" stroke-linecap="round"/></svg>',
    back:
      '<svg viewBox="0 0 16 16" fill="none"><path d="M9.8 3.2 5 8l4.8 4.8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    forward:
      '<svg viewBox="0 0 16 16" fill="none"><path d="M6.2 3.2 11 8l-4.8 4.8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    external:
      '<svg viewBox="0 0 16 16" fill="none"><path d="M6.4 3.2H3.4c-.55 0-1 .45-1 1v8.4c0 .55.45 1 1 1h8.4c.55 0 1-.45 1-1v-3M9.2 2.4h4.4v4.4M13.4 2.6 7.6 8.4" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pin:
      '<svg viewBox="0 0 14 14" fill="none"><path d="M8.6 1.8 12.2 5.4l-1.9.7-2.5 2.5.1 2.2-1 1-3.4-3.4 1-1 2.2.1L9.2 5l.6-1.9Z" stroke="currentColor" stroke-width="1.05" stroke-linejoin="round"/><path d="M4.4 9.6 2.2 11.8" stroke="currentColor" stroke-width="1.05" stroke-linecap="round"/></svg>',
    unpin:
      '<svg viewBox="0 0 14 14" fill="none"><path d="M8.6 1.8 12.2 5.4l-1.9.7-2.5 2.5.1 2.2-1 1-3.4-3.4 1-1 2.2.1L9.2 5l.6-1.9Z" stroke="currentColor" stroke-width="1.05" stroke-linejoin="round"/><path d="M4.4 9.6 2.2 11.8M2.2 2.2l9.6 9.6" stroke="currentColor" stroke-width="1.05" stroke-linecap="round"/></svg>',
    skills:
      '<svg viewBox="0 0 16 16" fill="none"><path d="M8 1.9 13.2 8 8 14.1 2.8 8 8 1.9Z" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round"/><path d="M5.4 8 8 10.7 10.6 8 8 5.3 5.4 8Z" stroke="currentColor" stroke-width="1.05" stroke-linejoin="round" opacity=".55"/></svg>',
    refresh:
      '<svg viewBox="0 0 16 16" fill="none"><path d="M13.1 8a5.1 5.1 0 1 1-1.6-3.7" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><path d="M13.2 2.6v3.2H10" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play:
      '<svg viewBox="0 0 14 14" fill="none"><path d="M4.4 2.6 11 7l-6.6 4.4V2.6Z" fill="currentColor"/></svg>',
    video:
      '<svg viewBox="0 0 16 16" fill="none"><rect x="1.8" y="3.4" width="9.2" height="9.2" rx="2" stroke="currentColor" stroke-width="1.15"/><path d="m11 6.4 3.2-1.8v6.8L11 9.6" stroke="currentColor" stroke-width="1.15" stroke-linejon="round" stroke-linejoin="round"/></svg>'
  };

  const SHELL_HTML =
    '<div class="tb" role="toolbar" aria-label="Окно FatRacoon">' +
      '<div class="brand" aria-hidden="true">' +
        '<span class="brand-mark"><img src="' + BRAND_ICON + '" alt=""></span>' +
        '<span class="brand-name">FatRacoon</span>' +
        '<span class="brand-sub">by dveizvlini</span>' +
      '</div>' +
      '<div class="tb-drag" id="drag-area"></div>' +
      '<div class="tb-actions">' +
        '<button type="button" class="tb-btn" id="open-browser" title="Браузер (Ctrl+Shift+B)" aria-label="Браузер">' + ICONS.browser + '</button>' +
        '<button type="button" class="tb-btn" id="open-settings" title="Оформление (Ctrl+Alt+G)" aria-label="Оформление">' + ICONS.sliders + '</button>' +
        '<span class="tb-sep"></span>' +
        '<button type="button" class="tb-btn win" id="min-btn" title="Свернуть" aria-label="Свернуть">' + ICONS.min + '</button>' +
        '<button type="button" class="tb-btn win" id="max-btn" title="Развернуть" aria-label="Развернуть">' + ICONS.max + '</button>' +
        '<button type="button" class="tb-btn win close" id="close-btn" title="Закрыть" aria-label="Закрыть">' + ICONS.close + '</button>' +
      '</div>' +
    '</div>' +

    '<div class="intro" id="intro" aria-hidden="true">' +
      '<video class="intro-video" id="intro-video" playsinline loop muted></video>' +
      '<div class="intro-shade"></div>' +
      '<div class="intro-stage">' +
        '<div class="intro-mark"><img src="' + BRAND_ICON + '" alt=""></div>' +
        '<div class="intro-word">FatRacoon</div>' +
        '<div class="intro-line"><span></span></div>' +
        '<div class="intro-credit">by dveizvlini</div>' +
      '</div>' +
      '<button type="button" class="intro-sound" id="intro-sound" hidden>Включить звук</button>' +
      '<button type="button" class="intro-skip" id="intro-skip">Пропустить</button>' +
    '</div>' +

    '<div class="scrim" id="scrim"></div>' +

    '<section class="browser" id="browser" aria-label="Браузер" aria-hidden="true" hidden>' +
      '<div class="browser-shell">' +
        '<div class="browser-bar">' +
          '<div class="browser-nav">' +
            '<button type="button" class="browser-btn" id="browser-back" title="Назад" aria-label="Назад" disabled>' + ICONS.back + '</button>' +
            '<button type="button" class="browser-btn" id="browser-forward" title="Вперёд" aria-label="Вперёд" disabled>' + ICONS.forward + '</button>' +
            '<button type="button" class="browser-btn" id="browser-reload" title="Обновить" aria-label="Обновить">' + ICONS.refresh + '</button>' +
          '</div>' +
          '<label class="browser-address" for="browser-address">' +
            '<input id="browser-address" type="text" placeholder="Адрес сайта или поиск" spellcheck="false" autocomplete="off" aria-label="Адрес сайта или поиск">' +
          '</label>' +
          '<span class="browser-page" id="browser-page"></span>' +
          '<button type="button" class="browser-btn" id="browser-external" title="Открыть в системном браузере" aria-label="Открыть в системном браузере">' + ICONS.external + '</button>' +
          '<button type="button" class="browser-btn close" id="browser-close" title="Закрыть браузер" aria-label="Закрыть браузер">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="browser-progress" id="browser-progress"></div>' +
        '<div class="browser-viewport" id="browser-viewport">' +
          '<div class="browser-empty" id="browser-empty">' +
            '<img class="browser-empty-mark" src="' + BRAND_ICON + '" alt="">' +
            '<div class="browser-empty-title">Браузер</div>' +
            '<div class="browser-empty-text" id="browser-empty-text">Введи адрес сайта или локального превью.</div>' +
            '<div class="browser-chips">' +
              '<button type="button" data-browser-url="http://localhost:3000">localhost:3000</button>' +
              '<button type="button" data-browser-url="http://localhost:5173">localhost:5173</button>' +
              '<button type="button" data-browser-url="http://localhost:8080">localhost:8080</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<div class="market" id="market" aria-hidden="true">' +
      '<div class="market-shell" role="dialog" aria-modal="true" aria-label="Рынок">' +
        '<div class="market-head">' +
          '<div class="market-head-copy">' +
            '<div class="eyebrow">FATRACOON MARKET</div>' +
            '<div class="market-title" id="market-title">Рынок</div>' +
            '<div class="market-sub" id="market-sub">Готовые оформления для OpenCode и обмен темами через JSON.</div>' +
          '</div>' +
          '<button type="button" class="icon-btn" id="market-close" title="Закрыть" aria-label="Закрыть">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="yg-market-tabs" role="tablist" aria-label="Разделы рынка">' +
          '<button type="button" class="yg-market-tab active" data-market-tab="themes" role="tab" aria-selected="true">Темы</button>' +
          '<button type="button" class="yg-market-tab" data-market-tab="skills" role="tab" aria-selected="false">Скиллы для ИИ</button>' +
        '</div>' +
        '<div class="market-view" data-market-view="themes">' +
          '<div class="market-hero" id="market-hero">' +
            '<div class="market-hero-copy">' +
              '<div class="market-hero-kicker" id="market-hero-kicker">ВЫБОР ОФОРМЛЕНИЯ</div>' +
              '<div class="market-hero-title" id="market-hero-title">Ягода</div>' +
              '<div class="market-hero-note" id="market-hero-note"></div>' +
              '<div class="market-hero-tags" id="market-hero-tags"></div>' +
              '<div class="market-hero-actions">' +
                '<button type="button" class="market-btn" id="market-hero-apply">Применить</button>' +
                '<button type="button" class="market-btn ghost" id="market-hero-share">Поделиться</button>' +
              '</div>' +
            '</div>' +
            '<div class="market-hero-art" id="market-hero-art" aria-hidden="true"></div>' +
          '</div>' +
          '<div class="market-toolbar">' +
            '<div class="market-toolbar-row">' +
              '<input type="search" id="market-search" placeholder="Найти тему по названию, автору или настроению" autocomplete="off" spellcheck="false">' +
              '<button type="button" class="market-btn market-save" id="market-save">Сохранить текущую</button>' +
            '</div>' +
            '<div class="market-filters" id="market-filters" role="group" aria-label="Фильтр тем">' +
              '<button type="button" class="market-filter active" data-market-filter="all">Все</button>' +
              '<button type="button" class="market-filter" data-market-filter="dark">Тёмные</button>' +
              '<button type="button" class="market-filter" data-market-filter="light">Светлые</button>' +
              '<button type="button" class="market-filter" data-market-filter="live">Живой фон</button>' +
            '</div>' +
            '<div class="market-save-form" id="market-save-form" hidden>' +
              '<input type="text" id="market-save-name" maxlength="48" placeholder="Название новой темы" autocomplete="off" spellcheck="false">' +
              '<button type="button" class="market-btn" id="market-save-ok">Сохранить в коллекцию</button>' +
              '<button type="button" class="market-btn ghost" id="market-save-cancel">Отмена</button>' +
            '</div>' +
          '</div>' +
          '<div class="market-body"><div class="market-grid" id="market-grid"></div><div class="market-empty" id="market-empty" hidden>Ничего не нашлось. Попробуйте другой запрос или фильтр.</div></div>' +
        '</div>' +
        '<div class="market-view" data-market-view="skills" hidden>' +
          '<div class="skills-toolbar">' +
            '<input type="search" id="skills-search" placeholder="Поиск по названию или описанию" autocomplete="off" spellcheck="false">' +
            '<button type="button" class="market-btn skill-upload" id="skills-upload" title="Установить SKILL.md в OpenCode">Загрузить скилл</button>' +
            '<button type="button" class="icon-btn" id="skills-refresh" title="Обновить" aria-label="Обновить">' + ICONS.refresh + '</button>' +
          '</div>' +
          '<div class="market-body skills-body">' +
            '<section class="open-skills" id="open-skills">' +
              '<div class="open-skills-head">' +
                '<div>' +
                  '<div class="open-skills-kicker">ОТКРЫТЫЙ КАТАЛОГ · ЛОКАЛЬНАЯ УСТАНОВКА</div>' +
                  '<div class="open-skills-title">Скиллы от FatRacoon</div>' +
                  '<div class="open-skills-sub">Готовые инструкции для частых задач. Устанавливаются в OpenCode одной кнопкой.</div>' +
                '</div>' +
                '<span class="open-skills-count" id="open-skills-count">—</span>' +
              '</div>' +
              '<div class="open-skills-grid" id="open-skills-grid"></div>' +
              '<div class="open-skills-note">Это встроенный каталог: файлы лежат в приложении и ставятся локально. Общего сервера публикации пока нет — своим скиллом можно поделиться файлом SKILL.md.</div>' +
            '</section>' +
            '<div class="skills-section-head"><span>Установленные в OpenCode</span><span id="skills-installed-count"></span></div>' +
            '<div class="skills-list" id="skills-list"></div>' +
          '</div>' +
        '</div>' +
        '<div class="market-foot" data-market-foot="themes">' +
          '<button type="button" class="ghost" id="market-import">Импорт темы</button>' +
          '<button type="button" class="ghost" id="market-export">Экспорт текущей</button>' +
          '<span class="market-foot-note">Локальная коллекция · by dveizvlini</span>' +
        '</div>' +
        '<div class="market-foot" data-market-foot="skills" hidden>' +
          '<span class="market-foot-note" id="skills-note">Загрузка…</span>' +
          '<span class="market-foot-note">by dveizvlini</span>' +
        '</div>' +
        '<input type="file" id="market-file" accept="application/json,.json" hidden>' +
        '<input type="file" id="skill-file" accept=".md,.markdown,text/markdown" hidden>' +
      '</div>' +
    '</div>' +

    '<aside class="drawer" id="drawer" aria-label="Оформление" aria-hidden="true">' +
      '<div class="drawer-head">' +
        '<div>' +
          '<div class="eyebrow">FATRACOON</div>' +
          '<div class="drawer-title">Оформление</div>' +
          '<div class="drawer-sub">Стекло, обои и акцент — вживую</div>' +
        '</div>' +
        '<button type="button" class="icon-btn" id="close-drawer" title="Закрыть" aria-label="Закрыть">' + ICONS.close + '</button>' +
      '</div>' +
      '<div class="drawer-body">' +
        '<section class="sec">' +
          '<div class="sec-head"><span>Обои</span><span class="sec-note">фон приложения</span></div>' +
          '<div class="preset-grid" id="presets"></div>' +
          '<div class="photo-row">' +
            '<button type="button" class="photo-tile" id="photo-tile">' +
              '<span class="photo-thumb" id="photo-thumb">' + ICONS.image + '</span>' +
              '<span class="photo-copy"><b>Своё фото</b><small>JPG · PNG · WebP</small></span>' +
              '<span class="photo-state" id="photo-state">Загрузить</span>' +
            '</button>' +
            '<button type="button" class="mini-btn" id="photo-remove" title="Убрать фото" aria-label="Убрать фото">' + ICONS.trash + '</button>' +
            '<input type="file" id="photo-input" accept="image/*" hidden>' +
          '</div>' +
        '</section>' +

        '<section class="sec">' +
          '<div class="sec-head"><span>Стекло</span>' +
            '<label class="switch"><input type="checkbox" id="glass-toggle"><span class="track"></span><span class="lbl">Жидкое</span></label>' +
          '</div>' +
          '<div class="slider-row">' +
            '<div class="slider-meta"><span>Размытие</span><output data-out="blur">26 px</output></div>' +
            '<input type="range" data-key="blur" data-unit=" px" min="0" max="60" step="1" value="26">' +
          '</div>' +
          '<div class="slider-row">' +
            '<div class="slider-meta"><span>Плотность</span><output data-out="opacity">46 %</output></div>' +
            '<input type="range" data-key="opacity" data-unit=" %" min="16" max="92" step="1" value="46">' +
          '</div>' +
          '<div class="slider-row">' +
            '<div class="slider-meta"><span>Границы</span><output data-out="border">16 %</output></div>' +
            '<input type="range" data-key="border" data-unit=" %" min="0" max="42" step="1" value="16">' +
          '</div>' +
          '<div class="slider-row">' +
            '<div class="slider-meta"><span>Радиус</span><output data-out="radius">14 px</output></div>' +
            '<input type="range" data-key="radius" data-unit=" px" min="0" max="26" step="1" value="14">' +
          '</div>' +
          '<label class="toggle-row"><span>Рабочий стол сквозь окно</span>' +
            '<span class="switch"><input type="checkbox" id="desktop-glass-toggle"><span class="track"></span></span>' +
          '</label>' +
        '</section>' +

        '<section class="sec">' +
          '<div class="sec-head"><span>Фон</span><span class="sec-note">читаемость</span></div>' +
          '<div class="slider-row">' +
            '<div class="slider-meta"><span>Затемнение</span><output data-out="dim">38 %</output></div>' +
            '<input type="range" data-key="dim" data-unit=" %" min="0" max="85" step="1" value="38">' +
          '</div>' +
          '<div class="slider-row">' +
            '<div class="slider-meta"><span>Размытие обоев</span><output data-out="wallpaperBlur">0 px</output></div>' +
            '<input type="range" data-key="wallpaperBlur" data-unit=" px" min="0" max="40" step="1" value="0">' +
          '</div>' +
          '<div class="slider-row">' +
            '<div class="slider-meta"><span>Зерно</span><output data-out="grain">18 %</output></div>' +
            '<input type="range" data-key="grain" data-unit=" %" min="0" max="50" step="1" value="18">' +
          '</div>' +
        '</section>' +

        '<section class="sec">' +
          '<div class="sec-head"><span>Акцент</span><span class="sec-note">кнопки и фокус</span></div>' +
          '<div class="accent-row">' +
            '<div class="swatches" id="swatches"></div>' +
            '<label class="color-wrap" title="Свой цвет"><input type="color" id="color" value="#7c8cff"></label>' +
          '</div>' +
          '<label class="toggle-row"><span>Перекрашивать акцент OpenCode</span>' +
            '<span class="switch"><input type="checkbox" id="accent-on"><span class="track"></span></span>' +
          '</label>' +
        '</section>' +
      '</div>' +

      '<div class="drawer-foot">' +
        '<div class="foot-meta" id="foot-meta">OpenCode · подключение…</div>' +
        '<div class="foot-actions">' +
          '<button type="button" class="ghost" id="reset">Сбросить</button>' +
          '<button type="button" class="primary" id="done">Готово</button>' +
        '</div>' +
      '</div>' +
    '</aside>' +

    '<div class="toast-wrap"><div class="toast" id="toast" data-kind="info">' +
      '<span class="toast-icon" id="toast-icon" aria-hidden="true"></span>' +
      '<span class="toast-text" id="toast-text"></span>' +
    '</div></div>' +

    '<div class="rz n" data-dir="n"></div>' +
    '<div class="rz s" data-dir="s"></div>' +
    '<div class="rz e" data-dir="e"></div>' +
    '<div class="rz w" data-dir="w"></div>' +
    '<div class="rz ne" data-dir="ne"></div>' +
    '<div class="rz nw" data-dir="nw"></div>' +
    '<div class="rz se" data-dir="se"></div>' +
    '<div class="rz sw" data-dir="sw"></div>';

  const GLASS_CSS = `
    :host(.desktop-glass) .tb,
    :host(.desktop-glass) .market,
    :host(.desktop-glass) .drawer,
    :host(.desktop-glass) .toast,
    :host(.desktop-glass) .duo-modal,
    :host(.desktop-glass) .duo-pill,
    :host(.blur-off) .tb,
    :host(.blur-off) .market,
    :host(.blur-off) .drawer,
    :host(.blur-off) .toast,
    :host(.blur-off) .duo-modal,
    :host(.blur-off) .duo-pill {
      -webkit-backdrop-filter: none !important;
      backdrop-filter: none !important;
    }
  `;

  const DUO_CSS = `
    .duo-modal [hidden] { display: none !important; }
    .duo-modal {
      position: absolute;
      top: var(--yagodka-tb, 40px);
      left: 0; right: 0; bottom: 0;
      z-index: 7;
      display: grid;
      place-items: center;
      padding: 24px;
      background: rgba(4, 6, 10, 0.52);
      -webkit-backdrop-filter: blur(18px) saturate(120%);
      backdrop-filter: blur(18px) saturate(120%);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
    }
    :host(.duo-open) .duo-modal { opacity: 1; pointer-events: auto; }
    .duo-scrim { position: absolute; inset: 0; }
    .duo-card {
      position: relative;
      width: min(540px, 100%);
      padding: 24px 24px 20px;
      border-radius: 20px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.16);
      background:
        linear-gradient(160deg, rgba(var(--yagodka-panel-rgb, 41, 23, 33), 0.96), rgba(var(--yagodka-surface-rgb, 27, 14, 21), 0.98));
      box-shadow: 0 40px 120px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      transform: translateY(14px) scale(0.985);
      transition: transform 0.26s cubic-bezier(0.2, 0.8, 0.2, 1);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.92);
    }
    :host(.duo-open) .duo-card { transform: translateY(0) scale(1); }
    .duo-close {
      position: absolute;
      top: 14px; right: 14px;
      width: 26px; height: 26px;
      display: grid; place-items: center;
      border-radius: 8px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.75);
      font-size: 18px;
      line-height: 1;
    }
    .duo-close:hover {
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.1);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.95);
    }
    .duo-eyebrow {
      font-size: 9.5px;
      font-weight: 620;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.92);
    }
    .duo-title {
      margin-top: 6px;
      font-size: 21px;
      font-weight: 620;
      letter-spacing: -0.02em;
    }
    .duo-sub {
      margin-top: 5px;
      font-size: 12px;
      line-height: 1.5;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.82);
    }
    .duo-choice {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 18px;
    }
    .duo-option {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      padding: 14px;
      text-align: left;
      border-radius: 14px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.12);
      background: rgba(var(--yagodka-surface-rgb, 16, 20, 29), 0.5);
      transition: border-color 0.15s ease, background 0.15s ease, transform 0.15s ease;
    }
    .duo-option:hover {
      border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.5);
      background: rgba(var(--yagodka-surface-rgb, 16, 20, 29), 0.78);
      transform: translateY(-1px);
    }
    .duo-option-icon {
      flex: 0 0 auto;
      width: 34px; height: 34px;
      display: grid; place-items: center;
      border-radius: 10px;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.8);
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.07);
      box-shadow: inset 0 0 0 1px rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.1);
    }
    .duo-option-icon svg { width: 19px; height: 19px; }
    .duo-option-icon.pair {
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 1);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.14);
      box-shadow: inset 0 0 0 1px rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.28);
    }
    .duo-option-copy { min-width: 0; }
    .duo-option-copy b { display: block; font-size: 13px; font-weight: 620; }
    .duo-option-copy small {
      display: block;
      margin-top: 3px;
      font-size: 11px;
      line-height: 1.45;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.75);
    }
    .duo-hint {
      margin-top: 12px;
      font-size: 10.5px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.55);
    }
    .duo-setup { margin-top: 18px; }
    .duo-models { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .duo-field {
      display: block;
      min-width: 0;
      font-size: 11px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.82);
    }
    .duo-field select {
      display: block;
      width: 100%;
      margin-top: 6px;
      padding: 8px 9px;
      border-radius: 10px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.14);
      background: rgba(var(--yagodka-surface-rgb, 16, 20, 29), 0.72);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.92);
      font: inherit;
      font-size: 11.5px;
      color-scheme: dark;
      outline: none;
    }
    .duo-field select:focus-visible {
      border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.55);
      box-shadow: 0 0 0 3px rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.12);
    }
    .duo-note {
      margin-top: 12px;
      font-size: 11px;
      line-height: 1.5;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.66);
    }
    .duo-error {
      margin-top: 10px;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid rgba(255, 100, 90, 0.28);
      background: rgba(255, 100, 90, 0.09);
      color: #ffb3ad;
      font-size: 11.5px;
      line-height: 1.45;
    }
    .duo-actions {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 8px;
      margin-top: 16px;
    }
    .duo-back, .duo-start {
      padding: 8px 14px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 560;
      transition: background 0.14s ease, border-color 0.14s ease, opacity 0.14s ease;
    }
    .duo-back {
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.14);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.78);
    }
    .duo-back:hover { background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.08); }
    .duo-start {
      border: 1px solid rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.6);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.82);
      color: #fff;
    }
    .duo-start:hover { background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.96); }
    .duo-start:disabled { opacity: 0.5; }
    .duo-pill {
      display: none;
      align-items: center;
      gap: 6px;
      height: 24px;
      margin-right: 10px;
      padding: 0 4px 0 9px;
      max-width: min(360px, 42vw);
      border-radius: 999px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.12);
      background: rgba(var(--yagodka-surface-rgb, 16, 20, 29), 0.55);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
      font-size: 10.5px;
      pointer-events: auto;
      user-select: none;
      flex: 0 0 auto;
    }
    .duo-pill.on { display: flex; }
    .duo-pill-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 1);
      box-shadow: 0 0 0 3px rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.14);
      flex: 0 0 auto;
    }
    .duo-pill.coder .duo-pill-dot {
      background: #5cc8ff;
      box-shadow: 0 0 0 3px rgba(92, 200, 255, 0.16);
    }
    .duo-pill.busy .duo-pill-dot { animation: duo-pulse 1.4s ease-in-out infinite; }
    @keyframes duo-pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    :host(.anim-off) .duo-pill.busy .duo-pill-dot { animation: none; }
    .duo-pill-role {
      font-weight: 620;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.9);
      white-space: nowrap;
    }
    .duo-pill-sep { color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.45); }
    .duo-pill-model {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 160px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.72);
    }
    .duo-pill-action {
      margin-left: 2px;
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 560;
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.95);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.14);
      white-space: nowrap;
    }
    .duo-pill-action:hover { background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.26); }
    .duo-pill-action:disabled { opacity: 0.45; }
    @media (max-width: 560px) {
      .duo-choice, .duo-models { grid-template-columns: 1fr; }
    }
  `;

  const SHELL_CSS = `
    :host {
      all: initial;
      position: fixed;
      inset: 0;
      z-index: 2147483646;
      pointer-events: none;
      font-family: "Segoe UI Variable Text", "Segoe UI", ui-sans-serif, system-ui, -apple-system, sans-serif;
      font-size: 12.5px;
      color: #e9ebf2;
      -webkit-font-smoothing: antialiased;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: default; }
    button:focus-visible { outline: 1px solid rgba(var(--yagodka-accent-rgb, 124,140,255), .8); outline-offset: 2px; }

    .tb {
      position: absolute;
      top: 0; left: 0; right: 0;
      height: var(--yagodka-tb, 40px);
      display: flex;
      align-items: center;
      pointer-events: auto;
      z-index: 5;
      user-select: none;
      background: linear-gradient(180deg,
        rgba(var(--yagodka-chrome-rgb, 6, 8, 14), 0.64) 0%,
        rgba(var(--yagodka-chrome-rgb, 6, 8, 14), 0.26) 100%);
      -webkit-backdrop-filter: blur(22px) saturate(155%);
      backdrop-filter: blur(22px) saturate(155%);
      border-bottom: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.08);
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.22),
        inset 0 1px 0 rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.06);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 8px;
      padding-left: 14px;
      flex: 0 0 auto;
      pointer-events: none;
    }
    .brand-mark {
      width: 22px; height: 22px;
      border-radius: 7px;
      display: grid; place-items: center;
      overflow: hidden;
      background: rgba(var(--yagodka-surface-rgb, 16, 20, 29), 0.55);
      box-shadow: inset 0 1px 0 rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.22),
        0 4px 12px rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.18);
    }
    .brand-mark img {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: contain;
    }
    .brand-name {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.02em;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.92);
    }
    .brand-sub {
      font-size: 9.5px;
      letter-spacing: 0.04em;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.55);
      margin-left: 1px;
    }
    .tb-drag { flex: 1; align-self: stretch; }
    .tb-actions { display: flex; align-items: stretch; height: 100%; }
    .tb-btn {
      width: 40px;
      display: grid;
      place-items: center;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.58);
      transition: background 0.12s ease, color 0.12s ease;
    }
    .tb-btn:hover {
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.09);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 1);
    }
    .tb-btn:active { background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.14); }
    .tb-btn.close:hover { background: #c42b1c; color: #fff; }
    .tb-btn.close:active { background: #d13b2b; }
    .tb-btn svg { width: 12px; height: 12px; }
    #open-settings {
      width: 38px;
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.88);
    }
    #open-settings:hover {
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 1);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.18);
    }
    #open-settings svg { width: 14px; height: 14px; }

    .market {
      position: absolute;
      top: var(--yagodka-tb, 40px);
      left: 0; right: 0; bottom: 0;
      display: grid;
      place-items: center;
      padding: 28px;
      background: rgba(4, 6, 10, 0.52);
      -webkit-backdrop-filter: blur(18px) saturate(120%);
      backdrop-filter: blur(18px) saturate(120%);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.22s ease;
      z-index: 6;
    }
    .market.open { opacity: 1; pointer-events: auto; }
    .market-shell {
      width: min(940px, 100%);
      max-height: calc(100vh - var(--yagodka-tb, 40px) - 56px);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border-radius: 20px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.16);
      background:
        linear-gradient(160deg, rgba(var(--yagodka-panel-rgb, 41, 23, 33), 0.96), rgba(var(--yagodka-surface-rgb, 27, 14, 21), 0.98));
      box-shadow: 0 40px 120px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      transform: translateY(14px) scale(0.985);
      transition: transform 0.26s cubic-bezier(0.2, 0.8, 0.2, 1);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.92);
    }
    .market.open .market-shell { transform: translateY(0) scale(1); }
    .market-head {
      flex: 0 0 auto;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      padding: 22px 22px 16px 26px;
      border-bottom: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.09);
    }
    .market-head-copy { min-width: 0; }
    .market-title {
      margin-top: 3px;
      font-size: 22px;
      font-weight: 600;
      letter-spacing: -0.02em;
    }
    .market-sub {
      margin-top: 4px;
      font-size: 12px;
      line-height: 1.5;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.82);
    }
    .market-hero {
      position: relative;
      flex: 0 0 auto;
      display: flex;
      gap: 18px;
      margin: 16px 22px 0 26px;
      padding: 14px;
      overflow: hidden;
      border-radius: 16px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.1);
      background:
        linear-gradient(135deg,
          rgba(var(--yagodka-panel-rgb, 41, 23, 33), 0.64),
          rgba(var(--yagodka-chrome-rgb, 18, 10, 16), 0.72));
    }
    .market-hero-copy {
      display: flex;
      min-width: 0;
      flex: 1;
      flex-direction: column;
      gap: 4px;
      justify-content: center;
    }
    .market-hero-kicker {
      font-size: 9px;
      font-weight: 620;
      letter-spacing: 0.16em;
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.92);
    }
    .market-hero-title {
      font-size: 20px;
      font-weight: 620;
      letter-spacing: -0.02em;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.96);
    }
    .market-hero-note {
      max-width: 54ch;
      font-size: 11.5px;
      line-height: 1.5;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.84);
    }
    .market-hero-tags,
    .market-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 2px;
    }
    .market-tag {
      padding: 1px 6px;
      border-radius: 999px;
      font-size: 9px;
      line-height: 14px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.82);
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.07);
      box-shadow: inset 0 0 0 0.5px rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.08);
    }
    .market-hero-actions {
      display: flex;
      gap: 6px;
      margin-top: 7px;
    }
    .market-hero-actions .market-btn {
      flex: 0 0 auto;
      padding: 0 14px;
    }
    .market-hero-art {
      position: relative;
      width: 42%;
      min-height: 138px;
      flex: 0 0 auto;
      overflow: hidden;
      border-radius: 12px;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
    }
    .market-toolbar {
      flex: 0 0 auto;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 14px 22px 0 26px;
    }
    .market-toolbar-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .market-toolbar-row input {
      min-width: 0;
      height: 32px;
      flex: 1;
      padding: 0 11px;
      border-radius: 9px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.1);
      background: rgba(var(--yagodka-chrome-rgb, 18, 10, 16), 0.42);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.9);
      font: inherit;
      font-size: 11.5px;
      outline: none;
      transition: border-color 0.14s ease, box-shadow 0.14s ease;
    }
    .market-toolbar-row input::placeholder { color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.36); }
    .market-toolbar-row input:focus {
      border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.5);
      box-shadow: 0 0 0 3px rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.12);
    }
    .market-save {
      flex: 0 0 auto;
      height: 32px;
      padding: 0 12px;
      white-space: nowrap;
    }
    .market-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .market-filter {
      height: 24px;
      padding: 0 9px;
      border-radius: 999px;
      font-size: 10.5px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.76);
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.05);
      transition: background 0.12s ease, color 0.12s ease;
    }
    .market-filter:hover { color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.92); }
    .market-filter.active {
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.96);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.17);
      box-shadow: inset 0 0 0 1px rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.24);
    }
    .market-save-form {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding-top: 2px;
    }
    .market-save-form[hidden] { display: none; }
    .market-save-form input {
      min-width: 0;
      height: 30px;
      flex: 1 1 210px;
      padding: 0 10px;
      border-radius: 8px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.12);
      background: rgba(var(--yagodka-chrome-rgb, 18, 10, 16), 0.5);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.9);
      font: inherit;
      font-size: 11.5px;
      outline: none;
    }
    .market-save-form input:focus {
      border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.5);
    }
    .market-save-form .market-btn {
      flex: 0 0 auto;
      height: 30px;
      padding: 0 12px;
    }
    .market-empty {
      padding: 32px 8px;
      text-align: center;
      font-size: 12px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.72);
    }
    .market-empty[hidden] { display: none; }
    .market-art {
      position: absolute;
      inset: 0;
      display: flex;
      gap: 5px;
      padding: 8px;
      background-position: center;
      background-size: cover;
    }
    .market-art::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0, 0, 0, 0.02), rgba(0, 0, 0, 0.28));
      pointer-events: none;
    }
    .market-art-side {
      position: relative;
      z-index: 1;
      display: flex;
      width: 27%;
      min-width: 34px;
      flex-direction: column;
      gap: 3px;
      padding: 6px 5px;
      border-radius: 7px;
      background: color-mix(in srgb, var(--shot-chrome, #120a10) 78%, transparent);
      box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.12);
    }
    .market-art-side i {
      display: block;
      width: 100%;
      height: 3px;
      border-radius: 2px;
      background: color-mix(in srgb, var(--shot-text, #fff) 26%, transparent);
    }
    .market-art-side i:nth-of-type(4) { width: 76%; }
    .market-art-side i:nth-of-type(5) { width: 58%; }
    .market-art-logo {
      width: 12px !important;
      height: 12px !important;
      margin-bottom: 3px;
      border-radius: 4px !important;
      background: var(--shot-accent, #e8476f) !important;
      opacity: 0.92;
    }
    .market-art-pill {
      width: 64% !important;
      height: 5px !important;
      margin-bottom: 2px;
      background: var(--shot-accent, #e8476f) !important;
      opacity: 0.64;
    }
    .market-art-main {
      position: relative;
      z-index: 1;
      display: flex;
      min-width: 0;
      flex: 1;
      flex-direction: column;
      gap: 4px;
      padding: 6px;
      overflow: hidden;
      border-radius: 7px;
      background: color-mix(in srgb, var(--shot-surface, #1b0e15) 82%, transparent);
      box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.13);
    }
    .market-art-top {
      display: flex;
      align-items: center;
      gap: 3px;
      margin-bottom: 1px;
    }
    .market-art-top i {
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: color-mix(in srgb, var(--shot-muted, #fff) 55%, transparent);
    }
    .market-art-top i.on { background: var(--shot-accent, #e8476f); }
    .market-art-line {
      display: block;
      height: 3px;
      border-radius: 2px;
      background: color-mix(in srgb, var(--shot-text, #fff) 25%, transparent);
    }
    .market-art-line.w70 { width: 70%; }
    .market-art-line.w92 { width: 92%; }
    .market-art-line.w58 { width: 58%; }
    .market-art-bubbles {
      display: flex;
      flex-direction: column;
      gap: 3px;
      margin-top: auto;
      margin-bottom: 4px;
    }
    .market-art-bubbles i {
      display: block;
      width: 72%;
      height: 9px;
      border-radius: 4px;
      background: color-mix(in srgb, var(--shot-panel, #291721) 86%, transparent);
      box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.1);
    }
    .market-art-bubbles i:last-child {
      width: 54%;
      align-self: flex-end;
      background: var(--shot-accent, #e8476f);
      opacity: 0.5;
    }
    .market-art-composer {
      display: block;
      height: 10px;
      border-radius: 4px;
      background: color-mix(in srgb, var(--shot-chrome, #120a10) 68%, transparent);
      box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.1);
    }
    .market-preview-chips {
      position: absolute;
      z-index: 2;
      bottom: 8px;
      left: 8px;
      display: flex;
      gap: 3px;
      padding: 4px 5px;
      border-radius: 6px;
      background: rgba(0, 0, 0, 0.2);
      -webkit-backdrop-filter: blur(4px);
      backdrop-filter: blur(4px);
    }
    @media (max-width: 760px) {
      .market-hero { flex-direction: column; gap: 12px; }
      .market-hero-art { width: 100%; min-height: 112px; }
      .market-toolbar-row { flex-wrap: wrap; }
      .market-save { flex: 1 1 auto; }
    }
    .yg-market-tabs {
      flex: 0 0 auto;
      display: flex;
      gap: 3px;
      align-self: flex-start;
      margin: 13px 22px 0 26px;
      padding: 3px;
      border-radius: 10px;
      background: rgba(var(--yagodka-chrome-rgb, 18, 10, 16), 0.5);
      box-shadow: inset 0 0 0 1px rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.08);
    }
    .yg-market-tab {
      height: 28px;
      padding: 0 13px;
      border-radius: 7px;
      font-size: 11.5px;
      font-weight: 500;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.78);
      transition: background 0.14s ease, color 0.14s ease;
    }
    .yg-market-tab:hover { color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.95); }
    .yg-market-tab.active {
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.98);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.2);
      box-shadow: inset 0 0 0 1px rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.28);
    }
    .market-view {
      display: flex;
      flex-direction: column;
      min-height: 0;
      flex: 1;
    }
    .market-view[hidden] { display: none; }
    .market-foot[hidden] { display: none; }
    .market-body {
      min-height: 0;
      flex: 1;
      overflow-y: auto;
      padding: 18px 20px 22px;
    }
    .market-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(198px, 1fr));
      gap: 14px;
    }
    .market-card {
      display: flex;
      flex-direction: column;
      border-radius: 14px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.12);
      background: rgba(var(--yagodka-panel-rgb, 41, 23, 33), 0.62);
      overflow: hidden;
      transition: transform 0.16s ease, border-color 0.16s ease;
    }
    .market-card:hover {
      transform: translateY(-2px);
      border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.4);
    }
    .market-card.active { border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.7); }
    .market-preview {
      position: relative;
      height: 124px;
      margin: 10px 10px 0;
      overflow: hidden;
      border-radius: 10px;
      background-size: cover;
      background-position: center;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    }
    .market-chip {
      width: 11px; height: 11px;
      border-radius: 3px;
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.28);
    }
    .market-card-body { padding: 10px 12px 4px; }
    .market-card-name {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 600;
    }
    .market-badge {
      font-size: 9.5px;
      font-weight: 500;
      padding: 1px 6px;
      border-radius: 999px;
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 1);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.16);
    }
    .market-card-meta {
      margin-top: 2px;
      font-size: 10.5px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.7);
    }
    .market-card-note {
      margin-top: 5px;
      font-size: 11.5px;
      line-height: 1.45;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.88);
      min-height: 32px;
    }
    .market-card-foot {
      display: flex;
      gap: 6px;
      padding: 8px 10px 10px;
      margin-top: auto;
    }
    .market-btn {
      flex: 1;
      height: 28px;
      border-radius: 8px;
      font-size: 11.5px;
      font-weight: 500;
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.18);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.95);
      transition: background 0.14s ease;
    }
    .market-btn:hover { background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.32); }
    .market-btn.ghost {
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.07);
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.9);
    }
    .market-btn.ghost:hover { background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.13); }
    .market-btn.danger { background: rgba(220, 60, 80, 0.16); color: #ff9aa9; }
    .market-btn.danger:hover { background: rgba(220, 60, 80, 0.3); }
    .market-foot {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      border-top: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.09);
      background: rgba(var(--yagodka-chrome-rgb, 18, 10, 16), 0.5);
    }
    .market-foot .ghost {
      height: 30px;
      padding: 0 12px;
      border-radius: 8px;
      font-size: 11.5px;
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.07);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.86);
    }
    .market-foot .ghost:hover { background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.14); }
    .market-foot-note {
      margin-left: auto;
      font-size: 10.5px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.62);
    }
    .market-foot[data-market-foot="skills"] #skills-note { margin-left: 0; }
    .tb-sep {
      width: 1px;
      height: 16px;
      align-self: center;
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.1);
      margin: 0 3px;
    }

    .scrim {
      position: absolute;
      top: var(--yagodka-tb, 40px);
      left: 0; right: 0; bottom: 0;
      background: rgba(1, 2, 6, 0.48);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.24s ease;
      z-index: 2;
      -webkit-backdrop-filter: blur(2px);
      backdrop-filter: blur(2px);
    }
    :host(.drawer-open) .scrim { opacity: 1; }

    .drawer {
      position: absolute;
      top: var(--yagodka-tb, 40px);
      right: 0; bottom: 0;
      width: min(404px, calc(100vw - 48px));
      display: flex;
      flex-direction: column;
      pointer-events: auto;
      z-index: 3;
      overflow: hidden;
      border-radius: 18px 0 0 0;
      border-left: 1px solid rgba(255, 255, 255, 0.12);
      background:
        linear-gradient(160deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0.012) 32%, rgba(255, 255, 255, 0.02) 100%),
        linear-gradient(180deg, rgba(21, 24, 35, 0.93), rgba(9, 11, 18, 0.95));
      -webkit-backdrop-filter: blur(42px) saturate(170%);
      backdrop-filter: blur(42px) saturate(170%);
      box-shadow: -32px 0 90px rgba(0, 0, 0, 0.48), inset 1px 0 0 rgba(255, 255, 255, 0.07);
      transform: translateX(calc(100% + 28px));
      transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    :host(.drawer-open) .drawer { transform: translateX(0); }

    .drawer-head {
      flex: 0 0 auto;
      padding: 20px 18px 15px 22px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0));
    }
    .eyebrow {
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.19em;
      color: rgba(255, 255, 255, 0.34);
    }
    .drawer-title {
      margin-top: 5px;
      font-size: 18px;
      font-weight: 650;
      letter-spacing: -0.012em;
      color: rgba(255, 255, 255, 0.94);
    }
    .drawer-sub {
      margin-top: 4px;
      font-size: 11.5px;
      color: rgba(255, 255, 255, 0.4);
    }
    .icon-btn {
      width: 28px; height: 28px;
      flex: 0 0 auto;
      border-radius: 8px;
      display: grid; place-items: center;
      color: rgba(255, 255, 255, 0.48);
      background: rgba(255, 255, 255, 0.045);
      border: 1px solid rgba(255, 255, 255, 0.06);
      transition: background 0.14s ease, color 0.14s ease;
    }
    .icon-btn:hover { color: #fff; background: rgba(255, 255, 255, 0.1); }
    .icon-btn svg { width: 9px; height: 9px; }

    .drawer-body {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 2px 18px 18px 22px;
      scrollbar-width: thin;
      scrollbar-color: rgba(255,255,255,.18) transparent;
    }
    .drawer-body::-webkit-scrollbar { width: 9px; }
    .drawer-body::-webkit-scrollbar-track { background: transparent; }
    .drawer-body::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.16);
      border: 2px solid transparent;
      border-radius: 99px;
      background-clip: content-box;
    }

    .sec {
      padding: 17px 0 19px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.065);
    }
    .sec:last-child { border-bottom: 0; padding-bottom: 12px; }
    .sec-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 13px;
    }
    .sec-head > span:first-child {
      font-size: 10.5px;
      font-weight: 650;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.52);
    }
    .sec-note {
      font-size: 10.5px;
      color: rgba(255, 255, 255, 0.25);
      letter-spacing: 0.01em;
    }

    .preset-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .preset {
      min-width: 0;
      padding: 3px;
      border-radius: 11px;
      border: 1px solid transparent;
      background: rgba(255, 255, 255, 0.035);
      text-align: left;
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.12s ease;
    }
    .preset:hover { background: rgba(255, 255, 255, 0.07); }
    .preset:active { transform: scale(0.985); }
    .preset.active {
      border-color: rgba(var(--yagodka-accent-rgb), 0.62);
      background: rgba(var(--yagodka-accent-rgb), 0.12);
      box-shadow: 0 0 0 1px rgba(var(--yagodka-accent-rgb), 0.16), 0 8px 20px rgba(0, 0, 0, 0.2);
    }
    .preset-thumb {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 9;
      border-radius: 8px;
      background-size: cover;
      background-position: center;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    }
    .preset-name {
      display: block;
      padding: 6px 3px 3px;
      font-size: 10.5px;
      color: rgba(255, 255, 255, 0.52);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .preset.active .preset-name { color: rgba(255, 255, 255, 0.94); }

    .photo-row { display: flex; gap: 8px; margin-top: 8px; }
    .photo-tile {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 48px;
      padding: 6px 10px 6px 6px;
      border-radius: 11px;
      border: 1px dashed rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.025);
      text-align: left;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    .photo-tile:hover { background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.25); }
    .photo-tile.active {
      border-style: solid;
      border-color: rgba(var(--yagodka-accent-rgb), 0.62);
      background: rgba(var(--yagodka-accent-rgb), 0.12);
    }
    .photo-thumb {
      width: 44px; height: 36px;
      flex: 0 0 auto;
      border-radius: 8px;
      display: grid;
      place-items: center;
      color: rgba(255, 255, 255, 0.3);
      background: rgba(255, 255, 255, 0.05) center / cover no-repeat;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
      overflow: hidden;
    }
    .photo-thumb.has-image { color: transparent; }
    .photo-thumb svg { width: 15px; height: 15px; }
    .photo-copy { flex: 1; min-width: 0; }
    .photo-copy b {
      display: block;
      font-size: 11.5px;
      font-weight: 550;
      color: rgba(255, 255, 255, 0.78);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .photo-copy small {
      display: block;
      margin-top: 2px;
      font-size: 10px;
      color: rgba(255, 255, 255, 0.3);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .photo-state {
      flex: 0 0 auto;
      font-size: 10px;
      color: rgba(var(--yagodka-accent-rgb), 0.92);
      padding-right: 2px;
    }
    .mini-btn {
      width: 42px;
      flex: 0 0 auto;
      border-radius: 11px;
      display: grid;
      place-items: center;
      color: rgba(255, 255, 255, 0.38);
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(255, 255, 255, 0.03);
      transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
    }
    .mini-btn:hover {
      color: #ff9a92;
      background: rgba(255, 80, 70, 0.1);
      border-color: rgba(255, 120, 110, 0.24);
    }
    .mini-btn svg { width: 14px; height: 14px; }

    .switch { display: inline-flex; align-items: center; gap: 8px; }
    .switch input { position: absolute; opacity: 0; pointer-events: none; }
    .switch .track {
      position: relative;
      width: 32px; height: 18px;
      border-radius: 99px;
      background: rgba(255, 255, 255, 0.13);
      border: 1px solid rgba(255, 255, 255, 0.09);
      transition: background 0.18s ease, border-color 0.18s ease;
    }
    .switch .track::after {
      content: "";
      position: absolute;
      top: 2px; left: 2px;
      width: 12px; height: 12px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.72);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
      transition: transform 0.18s ease, background 0.18s ease;
    }
    .switch input:checked + .track {
      background: rgba(var(--yagodka-accent-rgb), 0.74);
      border-color: rgba(var(--yagodka-accent-rgb), 0.8);
    }
    .switch input:checked + .track::after { transform: translateX(14px); background: #fff; }
    .switch .lbl { font-size: 10.5px; color: rgba(255, 255, 255, 0.48); }

    .slider-row { margin-top: 13px; }
    .slider-row:first-of-type { margin-top: 0; }
    .slider-meta {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      margin-bottom: 6px;
    }
    .slider-meta span { font-size: 11.5px; color: rgba(255, 255, 255, 0.55); }
    .slider-meta output {
      font-size: 10.5px;
      color: rgba(255, 255, 255, 0.34);
      font-variant-numeric: tabular-nums;
    }
    input[type="range"] {
      -webkit-appearance: none;
      appearance: none;
      display: block;
      width: 100%;
      height: 14px;
      margin: 0;
      background: transparent;
      outline: none;
    }
    input[type="range"]::-webkit-slider-runnable-track {
      height: 3px;
      border-radius: 99px;
      background: linear-gradient(90deg,
        rgba(var(--yagodka-accent-rgb), 0.82) 0%,
        rgba(var(--yagodka-accent-rgb), 0.82) var(--pct, 50%),
        rgba(255, 255, 255, 0.13) var(--pct, 50%),
        rgba(255, 255, 255, 0.13) 100%);
    }
    input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 12px; height: 12px;
      margin-top: -4.5px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 5px rgba(0, 0, 0, 0.55), 0 0 0 3px rgba(var(--yagodka-accent-rgb), 0.14);
    }
    input[type="range"]:disabled { opacity: 0.36; }

    .accent-row {
      display: flex;
      align-items: center;
      gap: 9px;
      flex-wrap: wrap;
    }
    .swatches { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
    .swatch {
      width: 21px; height: 21px;
      border-radius: 50%;
      border: 2px solid transparent;
      background-clip: padding-box;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
      transition: transform 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;
    }
    .swatch:hover { transform: scale(1.08); }
    .swatch.active {
      border-color: rgba(255, 255, 255, 0.85);
      box-shadow: 0 0 0 2px rgba(var(--yagodka-accent-rgb), 0.24), inset 0 0 0 1px rgba(255, 255, 255, 0.2);
    }
    .color-wrap {
      position: relative;
      width: 21px; height: 21px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: conic-gradient(#ff5f6d, #ffc371, #85e3a1, #5fd0ff, #9b8cff, #ff79c6, #ff5f6d);
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.2);
    }
    .color-wrap input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: default;
    }
    .color-wrap::after {
      content: "";
      width: 7px; height: 7px;
      border-radius: 50%;
      background: rgba(9, 11, 18, 0.7);
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.16);
      pointer-events: none;
    }

    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 15px;
      font-size: 11.5px;
      color: rgba(255, 255, 255, 0.55);
    }

    .drawer-foot {
      flex: 0 0 auto;
      padding: 13px 18px 15px 22px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      background: linear-gradient(0deg, rgba(255, 255, 255, 0.035), rgba(255, 255, 255, 0));
    }
    .foot-meta {
      margin-bottom: 11px;
      font-size: 10.5px;
      color: rgba(255, 255, 255, 0.3);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .foot-actions { display: flex; align-items: center; gap: 8px; }
    .ghost, .primary {
      height: 32px;
      padding: 0 13px;
      border-radius: 9px;
      font-size: 11.5px;
      font-weight: 550;
      transition: background 0.14s ease, color 0.14s ease;
    }
    .ghost {
      color: rgba(255, 255, 255, 0.55);
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.03);
    }
    .ghost:hover { color: #fff; background: rgba(255, 255, 255, 0.08); }
    .primary {
      margin-left: auto;
      color: #0a0b10;
      background: linear-gradient(180deg, #f4f5fb, #dfe2ee);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 8px 20px rgba(0, 0, 0, 0.3);
    }
    .primary:hover { background: #fff; }

    .toast-wrap {
      position: absolute;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      z-index: 30;
      pointer-events: none;
    }
    .toast {
      padding: 9px 14px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.13);
      background: rgba(18, 21, 30, 0.9);
      color: rgba(255, 255, 255, 0.86);
      font-size: 11.5px;
      box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
      -webkit-backdrop-filter: blur(18px);
      backdrop-filter: blur(18px);
      opacity: 0;
      transform: translateY(8px);
      transition: opacity 0.18s ease, transform 0.18s ease;
    }
    .toast.show { opacity: 1; transform: translateY(0); }
    .toast.error { color: #ffb3ad; border-color: rgba(255, 100, 90, 0.3); }

    /* Startup intro ------------------------------------------------------ */
    .intro {
      position: absolute;
      inset: 0;
      z-index: 60;
      display: grid;
      place-items: center;
      overflow: hidden;
      background:
        radial-gradient(ellipse 80% 70% at 18% 8%, rgba(179, 19, 74, 0.62), transparent 62%),
        radial-gradient(ellipse 60% 60% at 86% 88%, rgba(240, 75, 115, 0.32), transparent 66%),
        linear-gradient(160deg, #14060c 0%, #0b0408 58%, #070205 100%);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 0.4s ease, visibility 0s linear 0.4s;
    }
    :host(.intro-open) .intro {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transition: opacity 0.24s ease;
    }
    .intro-aurora {
      position: absolute;
      inset: -28%;
      background:
        radial-gradient(circle at 34% 38%, rgba(232, 71, 111, 0.34), transparent 38%),
        radial-gradient(circle at 68% 64%, rgba(255, 143, 168, 0.2), transparent 34%),
        radial-gradient(circle at 52% 22%, rgba(120, 9, 45, 0.42), transparent 42%);
      filter: blur(46px);
      animation: yg-intro-drift 7s ease-in-out infinite alternate;
    }
    .intro-veil {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(120% 90% at 50% 44%, transparent 18%, rgba(5, 2, 4, 0.72) 100%),
        linear-gradient(180deg, rgba(255, 255, 255, 0.03), transparent 28%);
    }
    .intro-stage {
      position: relative;
      z-index: 3;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding-bottom: 18px;
    }
    .intro-mark {
      position: relative;
      width: 108px;
      height: 108px;
      display: grid;
      place-items: center;
      border-radius: 30px;
      background:
        linear-gradient(150deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.035) 52%, rgba(255, 255, 255, 0.01)),
        rgba(32, 8, 18, 0.62);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow:
        0 28px 80px rgba(0, 0, 0, 0.55),
        0 0 70px rgba(232, 71, 111, 0.28),
        inset 0 1px 0 rgba(255, 255, 255, 0.34);
      animation: yg-intro-pop 0.75s cubic-bezier(0.16, 0.84, 0.28, 1) both;
    }
    .intro-mark::after {
      content: "";
      position: absolute;
      inset: -18px;
      border-radius: 42px;
      border: 1px solid rgba(255, 143, 168, 0.22);
      animation: yg-intro-pulse 2.4s ease-out infinite;
      pointer-events: none;
    }
    .intro-mark img {
      width: 78px;
      height: 78px;
      display: block;
      object-fit: contain;
      filter: drop-shadow(0 8px 18px rgba(80, 5, 28, 0.55));
    }
    .intro-title {
      margin-top: 26px;
      font-size: 34px;
      line-height: 1;
      font-weight: 650;
      letter-spacing: -0.02em;
      color: #fdf3f6;
      text-shadow: 0 10px 34px rgba(232, 71, 111, 0.32);
      animation: yg-intro-rise 0.7s 0.12s cubic-bezier(0.16, 0.84, 0.28, 1) both;
    }
    .intro-sub {
      margin-top: 9px;
      font-size: 12px;
      letter-spacing: 0.04em;
      color: rgba(253, 243, 246, 0.52);
      animation: yg-intro-rise 0.7s 0.2s cubic-bezier(0.16, 0.84, 0.28, 1) both;
    }
    .intro-credit {
      margin-top: 14px;
      font-size: 10.5px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: rgba(255, 157, 181, 0.62);
      animation: yg-intro-rise 0.7s 0.28s cubic-bezier(0.16, 0.84, 0.28, 1) both;
    }
    .intro-track {
      position: relative;
      width: 176px;
      height: 2px;
      margin-top: 30px;
      border-radius: 99px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.1);
      animation: yg-intro-rise 0.7s 0.3s cubic-bezier(0.16, 0.84, 0.28, 1) both;
    }
    .intro-track span {
      display: block;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      background: linear-gradient(90deg, rgba(232, 71, 111, 0), #f25c7f 32%, #ffa9c0 70%, rgba(255, 169, 192, 0));
      transform-origin: left center;
      animation: yg-intro-fill 2.4s 0.35s cubic-bezier(0.4, 0.1, 0.2, 1) both;
    }
    .intro-seed {
      position: absolute;
      width: 5px;
      height: 6px;
      border-radius: 50% 50% 50% 0;
      background: rgba(255, 143, 168, 0.55);
      box-shadow: 0 0 10px rgba(255, 143, 168, 0.4);
      opacity: 0;
      animation: yg-intro-seed 3.4s ease-in-out infinite;
    }
    .intro-seed.s1 { left: 18%; top: 64%; animation-delay: 0.1s; }
    .intro-seed.s2 { left: 76%; top: 30%; animation-delay: 0.7s; }
    .intro-seed.s3 { left: 29%; top: 24%; animation-delay: 1.2s; }
    .intro-seed.s4 { left: 82%; top: 70%; animation-delay: 1.7s; }
    .intro-seed.s5 { left: 60%; top: 82%; animation-delay: 0.4s; }
    .intro-seed.s6 { left: 12%; top: 40%; animation-delay: 2s; }

    @keyframes yg-intro-drift {
      0% { transform: translate3d(-2%, -1%, 0) scale(1); }
      100% { transform: translate3d(2%, 2%, 0) scale(1.08); }
    }
    @keyframes yg-intro-pop {
      0% { opacity: 0; transform: translateY(14px) scale(0.82); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes yg-intro-pulse {
      0% { opacity: 0.7; transform: scale(0.9); }
      70% { opacity: 0; transform: scale(1.12); }
      100% { opacity: 0; transform: scale(1.12); }
    }
    @keyframes yg-intro-rise {
      0% { opacity: 0; transform: translateY(12px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes yg-intro-fill {
      0% { transform: scaleX(0); opacity: 0.4; }
      18% { opacity: 1; }
      100% { transform: scaleX(1); opacity: 0.9; }
    }
    @keyframes yg-intro-seed {
      0% { opacity: 0; transform: translate3d(0, 12px, 0) rotate(24deg) scale(0.7); }
      30% { opacity: 0.75; }
      70% { opacity: 0.4; }
      100% { opacity: 0; transform: translate3d(18px, -42px, 0) rotate(140deg) scale(1.05); }
    }

    /* Minimal startup intro ---------------------------------------------- */
    .intro {
      background: #070409;
      transition: opacity 0.5s ease, visibility 0s linear 0.5s;
    }
    :host(.intro-open) .intro { transition: opacity 0.3s ease; }
    .intro-video {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0;
      transition: opacity 0.8s ease;
    }
    .intro.video-mode .intro-video { opacity: 1; }
    .intro.has-custom-bg .intro-mark { display: none; }
    .intro-shade {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(120% 100% at 50% 46%, rgba(4, 2, 5, 0.04) 0%, rgba(4, 2, 5, 0.5) 62%, rgba(3, 2, 4, 0.88) 100%),
        linear-gradient(180deg, rgba(3, 2, 4, 0.6), rgba(3, 2, 4, 0.08) 32%, rgba(3, 2, 4, 0.8) 100%);
    }
    .intro-stage {
      position: relative;
      z-index: 3;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 0;
      animation: yg-intro-fade 0.9s ease both;
    }
    .intro-mark {
      width: 54px;
      height: 54px;
      display: grid;
      place-items: center;
      border-radius: 15px;
      background: rgba(255, 255, 255, 0.045);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 16px 44px rgba(0, 0, 0, 0.35);
      animation: none;
    }
    .intro-mark::after { display: none; }
    .intro-mark img {
      width: 42px;
      height: 42px;
      filter: none;
    }
    .intro-word {
      margin-top: 18px;
      font-size: 12px;
      font-weight: 520;
      letter-spacing: 0.26em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.82);
      animation: yg-intro-fade 0.9s 0.08s ease both;
    }
    .intro-line {
      position: relative;
      width: 64px;
      height: 1px;
      margin-top: 18px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.13);
    }
    .intro-line span {
      display: block;
      width: 100%;
      height: 100%;
      background: rgba(255, 255, 255, 0.72);
      transform-origin: left center;
    }
    :host(.intro-open) .intro-line span {
      animation: yg-intro-scan 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    .intro-credit {
      margin-top: 16px;
      font-size: 9px;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.26);
      animation: yg-intro-fade 0.9s 0.16s ease both;
    }
    .intro-skip,
    .intro-sound {
      position: absolute;
      z-index: 4;
      bottom: 18px;
      height: 28px;
      padding: 0 11px;
      border-radius: 7px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(255, 255, 255, 0.035);
      color: rgba(255, 255, 255, 0.5);
      font-size: 10px;
      letter-spacing: 0.04em;
      pointer-events: auto;
      transition: background 0.14s ease, color 0.14s ease;
    }
    .intro-skip { right: 16px; }
    .intro-sound { left: 16px; }
    .intro-skip:hover,
    .intro-sound:hover {
      color: rgba(255, 255, 255, 0.9);
      background: rgba(255, 255, 255, 0.09);
    }
    .intro-skip[hidden],
    .intro-sound[hidden] { display: none; }
    @keyframes yg-intro-fade {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: none; }
    }
    @keyframes yg-intro-scan {
      0% { transform: scaleX(0); opacity: 0.3; }
      45% { transform: scaleX(1); opacity: 1; }
      100% { transform: scaleX(1); opacity: 0; }
    }

    /* Toast with a drawn state icon -------------------------------------- */
    .toast {
      display: flex;
      align-items: center;
      gap: 9px;
      max-width: min(520px, calc(100vw - 48px));
      padding: 8px 14px 8px 9px;
      border-radius: 11px;
      border-color: rgba(255, 255, 255, 0.1);
      background: rgba(13, 15, 22, 0.88);
      font-size: 11.5px;
      font-weight: 470;
      line-height: 1.4;
      transform: translateY(10px) scale(0.985);
      transition: opacity 0.18s ease, transform 0.24s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .toast.show { transform: none; }
    .toast-icon {
      display: grid;
      width: 18px;
      height: 18px;
      flex: 0 0 auto;
      place-items: center;
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 1);
    }
    .toast-icon svg {
      width: 18px;
      height: 18px;
      overflow: visible;
    }
    .toast-text {
      min-width: 0;
      color: rgba(255, 255, 255, 0.86);
    }
    .toast.success .toast-icon { color: var(--yagodka-success, #5ddba6); }
    .toast.error .toast-icon { color: var(--yagodka-danger, #ff6b81); }
    .toast.notify .toast-icon { color: var(--yagodka-warning, #ffc46b); }
    .toast.success { border-color: rgba(93, 219, 166, 0.26); }
    .toast.error { border-color: rgba(255, 107, 129, 0.32); }
    .toast.notify { border-color: rgba(255, 196, 107, 0.26); }
    .toast.error .toast-text { color: #ffc9cf; }
    .ti-dot {
      transform-box: fill-box;
      transform-origin: center;
    }
    .toast.show .ti-ring {
      stroke-dasharray: 1;
      stroke-dashoffset: 1;
      animation: yg-toast-draw 0.5s ease forwards;
    }
    .toast.show .ti-check,
    .toast.show .ti-cross,
    .toast.show .ti-stem,
    .toast.show .ti-bell {
      stroke-dasharray: 1;
      stroke-dashoffset: 1;
      animation: yg-toast-draw 0.42s 0.14s ease forwards;
    }
    .toast.show .ti-dot {
      opacity: 0;
      animation: yg-toast-dot 0.3s 0.24s ease forwards;
    }
    @keyframes yg-toast-draw { to { stroke-dashoffset: 0; } }
    @keyframes yg-toast-dot {
      from { opacity: 0; transform: scale(0.55); }
      to { opacity: 1; transform: scale(1); }
    }

    /* Skills ------------------------------------------------------------- */
    .skills-toolbar {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 14px 22px 10px 26px;
    }
    .skills-toolbar input {
      width: auto;
      flex: 1;
      height: 34px;
      padding: 0 12px;
      border-radius: 9px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.1);
      background: rgba(var(--yagodka-chrome-rgb, 18, 10, 16), 0.42);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.9);
      font: inherit;
      font-size: 12px;
      outline: none;
      transition: border-color 0.14s ease, box-shadow 0.14s ease;
    }
    .skills-toolbar input::placeholder { color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.36); }
    .skills-toolbar input:focus {
      border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.5);
      box-shadow: 0 0 0 3px rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.12);
    }
    .skills-toolbar .skill-upload {
      flex: 0 0 auto;
      height: 34px;
      padding: 0 13px;
      border-radius: 9px;
      font-size: 11.5px;
      font-weight: 560;
      white-space: nowrap;
    }
    .skills-toolbar .skill-upload:disabled {
      opacity: 0.55;
      cursor: default;
    }
    .skills-body { padding-top: 0; }
    .open-skills {
      margin: 0 0 18px;
      padding: 14px;
      border-radius: 14px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.1);
      background:
        linear-gradient(145deg,
          rgba(var(--yagodka-panel-rgb, 41, 23, 33), 0.46),
          rgba(var(--yagodka-chrome-rgb, 18, 10, 16), 0.42));
    }
    .open-skills-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 10px;
    }
    .open-skills-kicker {
      font-size: 8.5px;
      font-weight: 620;
      letter-spacing: 0.14em;
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.9);
    }
    .open-skills-title {
      margin-top: 2px;
      font-size: 15px;
      font-weight: 620;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.94);
    }
    .open-skills-sub {
      max-width: 58ch;
      margin-top: 2px;
      font-size: 11px;
      line-height: 1.45;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.78);
    }
    .open-skills-count {
      flex: 0 0 auto;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 9.5px;
      white-space: nowrap;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.76);
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.06);
    }
    .open-skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(212px, 1fr));
      gap: 8px;
    }
    .open-skill {
      display: flex;
      min-width: 0;
      flex-direction: column;
      gap: 4px;
      padding: 10px;
      border-radius: 10px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.09);
      background: rgba(var(--yagodka-chrome-rgb, 18, 10, 16), 0.32);
    }
    .open-skill.installed {
      border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.28);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.06);
    }
    .open-skill-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .open-skill-tag {
      font-size: 8.5px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.86);
    }
    .open-skill-state {
      font-size: 9px;
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.92);
    }
    .open-skill-state.muted { color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.58); }
    .open-skill b {
      font-size: 12.5px;
      font-weight: 590;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.92);
    }
    .open-skill small {
      flex: 1;
      font-size: 10.5px;
      line-height: 1.4;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.74);
    }
    .open-skill .open-skill-install {
      flex: 0 0 auto;
      align-self: flex-start;
      height: 24px;
      margin-top: 4px;
      padding: 0 9px;
      font-size: 10.5px;
    }
    .open-skill-install:disabled {
      opacity: 0.55;
      pointer-events: none;
    }
    .open-skills-note {
      margin-top: 9px;
      font-size: 9.5px;
      line-height: 1.45;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.56);
    }
    .open-skills-empty {
      grid-column: 1 / -1;
      padding: 6px 2px;
      font-size: 11px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.66);
    }
    .skills-section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin: 0 2px 8px;
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.66);
    }
    .skills-section-head span:last-child {
      letter-spacing: 0;
      font-weight: 500;
      text-transform: none;
    }
    .skills-list { display: flex; flex-direction: column; gap: 8px; }
    .skill-card {
      border-radius: 12px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.1);
      background: rgba(var(--yagodka-panel-rgb, 41, 23, 33), 0.46);
      overflow: hidden;
      transition: border-color 0.16s ease, background 0.16s ease;
    }
    .skill-card:hover { background: rgba(var(--yagodka-panel-rgb, 41, 23, 33), 0.6); }
    .skill-card.open { border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.32); }
    .skill-head {
      display: flex;
      width: 100%;
      align-items: center;
      gap: 10px;
      padding: 11px 13px;
      text-align: start;
    }
    .skill-glyph {
      display: grid;
      width: 26px;
      height: 26px;
      flex: 0 0 auto;
      place-items: center;
      border-radius: 7px;
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.95);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.13);
    }
    .skill-glyph svg { width: 13px; height: 13px; }
    .skill-copy { min-width: 0; flex: 1; }
    .skill-copy b {
      display: block;
      font-size: 12.5px;
      font-weight: 590;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.92);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .skill-copy small {
      display: block;
      margin-top: 2px;
      font-size: 11px;
      line-height: 1.4;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.72);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .skill-chevron {
      width: 7px;
      height: 7px;
      flex: 0 0 auto;
      margin-right: 4px;
      border-right: 1.2px solid rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.42);
      border-bottom: 1.2px solid rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.42);
      transform: rotate(45deg);
      transition: transform 0.18s ease;
    }
    .skill-card.open .skill-chevron { transform: rotate(225deg); }
    .skill-body { padding: 0 13px 13px 49px; }
    .skill-path {
      margin-bottom: 8px;
      font-family: "Cascadia Mono", "Consolas", ui-monospace, monospace;
      font-size: 10.5px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.5);
      word-break: break-all;
    }
    .skill-content {
      max-height: 280px;
      margin: 0;
      padding: 10px 12px;
      overflow: auto;
      border-radius: 8px;
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.07);
      background: rgba(var(--yagodka-code-rgb, 14, 7, 11), 0.55);
      font-family: "Cascadia Mono", "Consolas", ui-monospace, monospace;
      font-size: 10.5px;
      line-height: 1.55;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.72);
      white-space: pre-wrap;
      word-break: break-word;
      scrollbar-width: thin;
      scrollbar-color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.22) transparent;
    }
    .skill-content::-webkit-scrollbar { width: 6px; height: 6px; }
    .skill-content::-webkit-scrollbar-track { background: transparent; }
    .skill-content::-webkit-scrollbar-thumb {
      border-radius: 999px;
      background: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.22);
    }
    .skill-content::-webkit-scrollbar-thumb:hover {
      background: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.34);
    }
    .skill-content::-webkit-scrollbar-corner { background: transparent; }
    .skill-actions { display: flex; justify-content: flex-end; margin-top: 9px; }
    .skill-actions .market-btn { flex: 0 0 auto; padding: 0 12px; }
    .skills-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      padding: 42px 20px;
      text-align: center;
      font-size: 12px;
      line-height: 1.5;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.66);
    }
    .skills-empty button {
      height: 28px;
      padding: 0 12px;
      border-radius: 8px;
      font-size: 11.5px;
      font-weight: 500;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.95);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.18);
    }
    .skills-empty button:hover { background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.3); }
    .skills-loader {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 2px solid rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.12);
      border-top-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.85);
      animation: yg-spin 0.8s linear infinite;
    }
    @keyframes yg-spin { to { transform: rotate(360deg); } }

    /* The native WebView2 child fills .browser-viewport. Everything around it
       is ordinary HTML chrome, so it stays crisp and themed. */
    .browser {
      position: absolute;
      top: var(--yagodka-tb, 40px);
      right: 0;
      bottom: 0;
      width: clamp(420px, 64vw, 900px);
      display: flex;
      pointer-events: auto;
      z-index: 4;
    }
    .browser[hidden] { display: none; }
    /* Docked mode: the panel sits inside the app's side region, under its tab
       strip, instead of floating over the whole window. */
    .browser.browser-docked {
      right: auto;
      bottom: auto;
      width: auto;
      height: auto;
      z-index: 4;
    }
    .browser.browser-docked .browser-shell {
      border-left: 0;
      box-shadow: none;
      background: rgba(var(--yagodka-chrome-rgb, 6, 8, 14), 0.96);
    }
    .browser.browser-docked .browser-bar {
      padding-left: 10px;
    }
    .browser-shell {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      border-left: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.09);
      background: linear-gradient(180deg,
        rgba(var(--yagodka-surface-rgb, 16, 20, 29), 0.9) 0%,
        rgba(var(--yagodka-chrome-rgb, 6, 8, 14), 0.94) 100%);
      -webkit-backdrop-filter: blur(28px) saturate(145%);
      backdrop-filter: blur(28px) saturate(145%);
      box-shadow: -18px 0 46px rgba(0, 0, 0, 0.34);
    }
    .browser-bar {
      flex: 0 0 46px;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 8px;
      border-bottom: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.07);
      background: rgba(var(--yagodka-chrome-rgb, 6, 8, 14), 0.5);
    }
    .browser-nav { display: flex; align-items: center; gap: 1px; }
    .browser-btn {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      display: grid;
      place-items: center;
      flex: 0 0 auto;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.62);
      transition: background 0.12s ease, color 0.12s ease;
    }
    .browser-btn svg { width: 13px; height: 13px; }
    .browser-btn:hover {
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.09);
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 1);
    }
    .browser-btn:disabled { opacity: 0.28; pointer-events: none; }
    .browser-btn.close:hover { background: #c42b1c; color: #fff; }
    .browser-address {
      flex: 1;
      min-width: 80px;
      height: 30px;
      display: flex;
      align-items: center;
      padding: 0 11px;
      border-radius: 999px;
      background: rgba(var(--yagodka-input-rgb, 10, 12, 18), 0.62);
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.08);
      transition: border-color 0.14s ease, box-shadow 0.14s ease;
    }
    .browser-address:focus-within {
      border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.55);
      box-shadow: 0 0 0 2px rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.13);
    }
    .browser-address input {
      width: 100%;
      min-width: 0;
      background: none;
      border: 0;
      outline: 0;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.94);
      font: inherit;
      font-size: 11.5px;
      letter-spacing: 0.01em;
    }
    .browser-address input::placeholder {
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.42);
    }
    .browser-page {
      max-width: 132px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 0 1 auto;
      font-size: 10.5px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.62);
    }
    .browser-progress {
      flex: 0 0 2px;
      position: relative;
      overflow: hidden;
      background: rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.04);
    }
    .browser-progress::after {
      content: "";
      position: absolute;
      inset: 0 auto 0 -40%;
      width: 40%;
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.92);
      opacity: 0;
      transition: opacity 0.15s ease;
    }
    .browser-progress.on::after {
      opacity: 1;
      animation: yg-browser-progress 1.15s ease-in-out infinite;
    }
    @keyframes yg-browser-progress {
      0% { transform: translateX(0); }
      100% { transform: translateX(360%); }
    }
    .browser-viewport {
      flex: 1;
      min-height: 0;
      position: relative;
      overflow: hidden;
      background: rgba(var(--yagodka-chrome-rgb, 6, 8, 14), 0.55);
    }
    .browser-empty {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 9px;
      padding: 28px;
      text-align: center;
    }
    .browser-empty[hidden] { display: none; }
    .browser-empty-mark {
      width: 54px;
      height: 54px;
      border-radius: 16px;
      opacity: 0.92;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3),
        inset 0 1px 0 rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.18);
    }
    .browser-empty-title {
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0.01em;
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.94);
    }
    .browser-empty-text {
      max-width: 300px;
      font-size: 11.5px;
      line-height: 1.55;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.62);
    }
    .browser-empty-text.error { color: rgba(var(--yagodka-danger-rgb, 255, 107, 129), 0.92); }
    .browser-chips {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 6px;
      margin-top: 6px;
    }
    .browser-chips button {
      padding: 5px 10px;
      border-radius: 999px;
      font-size: 10.5px;
      color: rgba(var(--yagodka-muted-rgb, 255, 255, 255), 0.72);
      background: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.06);
      border: 1px solid rgba(var(--yagodka-border-rgb, 255, 255, 255), 0.07);
    }
    .browser-chips button:hover {
      color: rgba(var(--yagodka-text-rgb, 255, 255, 255), 0.95);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.16);
      border-color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.3);
    }
    #open-browser { width: 38px; }
    #open-browser.active {
      color: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.96);
      background: rgba(var(--yagodka-accent-rgb, 232, 71, 111), 0.13);
    }
    @media (max-width: 760px) {
      .browser { width: calc(100% - 24px); }
      .browser-page { display: none; }
    }

    .rz { position: absolute; pointer-events: auto; z-index: 20; }
    .rz.n { top: 0; left: 10px; right: 10px; height: 5px; cursor: ns-resize; }
    .rz.s { bottom: 0; left: 10px; right: 10px; height: 5px; cursor: ns-resize; }
    .rz.e { top: 10px; bottom: 10px; right: 0; width: 5px; cursor: ew-resize; }
    .rz.w { top: 10px; bottom: 10px; left: 0; width: 5px; cursor: ew-resize; }
    .rz.ne { top: 0; right: 0; width: 11px; height: 11px; cursor: nesw-resize; }
    .rz.nw { top: 0; left: 0; width: 11px; height: 11px; cursor: nwse-resize; }
    .rz.se { bottom: 0; right: 0; width: 11px; height: 11px; cursor: nwse-resize; }
    .rz.sw { bottom: 0; left: 0; width: 11px; height: 11px; cursor: nesw-resize; }
    :host([data-maximized]) .rz { display: none; }
  `;
})();
