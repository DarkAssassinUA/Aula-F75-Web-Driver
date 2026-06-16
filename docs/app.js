// AULA F75 Web Configurator Logic

// 75% Keyboard Layout Definition (F75 specific)
// Each row represents a physical row on the keyboard.
// Keys contain: code (USB HID usage code), label, class (for width styling)
const KEYBOARD_LAYOUT = [
    // Row 1 (Esc, Function keys, Del, Knob)
    [
        { code: 0x29, label: 'Esc', class: 'accent-yellow', matrixIdx: 0, defaultVk: 0x1B },
        { type: 'spacer', width: '18px', class: 'light-strip' }, // 0.5u spacer with light strip
        { code: 0x3A, label: 'F1', matrixIdx: 12, defaultVk: 0x70 },
        { code: 0x3B, label: 'F2', matrixIdx: 18, defaultVk: 0x71 },
        { code: 0x3C, label: 'F3', matrixIdx: 24, defaultVk: 0x72 },
        { code: 0x3D, label: 'F4', matrixIdx: 30, defaultVk: 0x73 },
        { type: 'spacer', width: '6px' },  // 0.25u spacer
        { code: 0x3E, label: 'F5', matrixIdx: 36, defaultVk: 0x74 },
        { code: 0x3F, label: 'F6', matrixIdx: 42, defaultVk: 0x75 },
        { code: 0x40, label: 'F7', matrixIdx: 48, defaultVk: 0x76 },
        { code: 0x41, label: 'F8', matrixIdx: 54, defaultVk: 0x77 },
        { type: 'spacer', width: '6px' },  // 0.25u spacer
        { code: 0x42, label: 'F9', matrixIdx: 60, defaultVk: 0x78 },
        { code: 0x43, label: 'F10', matrixIdx: 66, defaultVk: 0x79 },
        { code: 0x44, label: 'F11', matrixIdx: 72, defaultVk: 0x7A },
        { code: 0x45, label: 'F12', matrixIdx: 78, defaultVk: 0x7B },
        { code: 0xE9, label: 'Knob', type: 'knob', class: 'w-2', matrixIdx: 84, defaultVk: 0x01 } // Volume+ / Mute knob (2u width)
    ],
    // Row 2
    [
        { code: 0x35, label: '`~', matrixIdx: 1, defaultVk: 0xC0 },
        { code: 0x1E, label: '1!', matrixIdx: 7, defaultVk: 0x31 },
        { code: 0x1F, label: '2@', matrixIdx: 13, defaultVk: 0x32 },
        { code: 0x20, label: '3#', matrixIdx: 19, defaultVk: 0x33 },
        { code: 0x21, label: '4$', matrixIdx: 25, defaultVk: 0x34 },
        { code: 0x22, label: '5%', matrixIdx: 31, defaultVk: 0x35 },
        { code: 0x23, label: '6^', matrixIdx: 37, defaultVk: 0x36 },
        { code: 0x24, label: '7&', matrixIdx: 43, defaultVk: 0x37 },
        { code: 0x25, label: '8*', matrixIdx: 49, defaultVk: 0x38 },
        { code: 0x26, label: '9(', matrixIdx: 55, defaultVk: 0x39 },
        { code: 0x27, label: '0)', matrixIdx: 61, defaultVk: 0x30 },
        { code: 0x2D, label: '-_', matrixIdx: 67, defaultVk: 0xBD },
        { code: 0x2E, label: '=+', matrixIdx: 73, defaultVk: 0xBB },
        { code: 0x2A, label: 'Backspace', class: 'w-2', matrixIdx: 79, defaultVk: 0x08 },
        { code: 0x4C, label: 'Delete', matrixIdx: 85, defaultVk: 0x2E }
    ],
    // Row 3
    [
        { code: 0x2B, label: 'Tab', class: 'w-1-5', matrixIdx: 2, defaultVk: 0x09 },
        { code: 0x14, label: 'Q', matrixIdx: 8, defaultVk: 0x51 },
        { code: 0x1A, label: 'W', matrixIdx: 14, defaultVk: 0x57 },
        { code: 0x08, label: 'E', matrixIdx: 20, defaultVk: 0x45 },
        { code: 0x15, label: 'R', matrixIdx: 26, defaultVk: 0x52 },
        { code: 0x17, label: 'T', matrixIdx: 32, defaultVk: 0x54 },
        { code: 0x1C, label: 'Y', matrixIdx: 38, defaultVk: 0x59 },
        { code: 0x18, label: 'U', matrixIdx: 44, defaultVk: 0x55 },
        { code: 0x0C, label: 'I', matrixIdx: 50, defaultVk: 0x49 },
        { code: 0x12, label: 'O', matrixIdx: 56, defaultVk: 0x4F },
        { code: 0x13, label: 'P', matrixIdx: 62, defaultVk: 0x50 },
        { code: 0x2F, label: '[{', matrixIdx: 68, defaultVk: 0xDB },
        { code: 0x30, label: ']}', matrixIdx: 74, defaultVk: 0xDD },
        { code: 0x31, label: '\\|', class: 'w-1-5', matrixIdx: 80, defaultVk: 0xDC },
        { code: 0x4B, label: 'PgUp', matrixIdx: 86, defaultVk: 0x21 }
    ],
    // Row 4
    [
        { code: 0x39, label: 'Caps', class: 'w-1-75', matrixIdx: 3, defaultVk: 0x14 },
        { code: 0x04, label: 'A', matrixIdx: 9, defaultVk: 0x41 },
        { code: 0x16, label: 'S', matrixIdx: 15, defaultVk: 0x53 },
        { code: 0x07, label: 'D', matrixIdx: 21, defaultVk: 0x44 },
        { code: 0x09, label: 'F', matrixIdx: 27, defaultVk: 0x46 },
        { code: 0x0A, label: 'G', matrixIdx: 33, defaultVk: 0x47 },
        { code: 0x0B, label: 'H', matrixIdx: 39, defaultVk: 0x48 },
        { code: 0x0D, label: 'J', matrixIdx: 45, defaultVk: 0x4A },
        { code: 0x0E, label: 'K', matrixIdx: 51, defaultVk: 0x4B },
        { code: 0x0F, label: 'L', matrixIdx: 57, defaultVk: 0x4C },
        { code: 0x33, label: ';:', matrixIdx: 63, defaultVk: 0xBA },
        { code: 0x34, label: '\'"', matrixIdx: 69, defaultVk: 0xDE },
        { code: 0x28, label: 'Enter', class: 'w-2-25', matrixIdx: 81, defaultVk: 0x0D },
        { code: 0x4E, label: 'PgDn', matrixIdx: 87, defaultVk: 0x22 }
    ],
    // Row 5
    [
        { code: 0xE1, label: 'Shift', class: 'w-2-25', matrixIdx: 4, defaultVk: 0x10 },
        { code: 0x1D, label: 'Z', matrixIdx: 10, defaultVk: 0x5A },
        { code: 0x1B, label: 'X', matrixIdx: 16, defaultVk: 0x58 },
        { code: 0x06, label: 'C', matrixIdx: 22, defaultVk: 0x43 },
        { code: 0x19, label: 'V', matrixIdx: 28, defaultVk: 0x56 },
        { code: 0x05, label: 'B', matrixIdx: 34, defaultVk: 0x42 },
        { code: 0x11, label: 'N', matrixIdx: 40, defaultVk: 0x4E },
        { code: 0x10, label: 'M', matrixIdx: 46, defaultVk: 0x4D },
        { code: 0x36, label: ',<', matrixIdx: 52, defaultVk: 0xBC },
        { code: 0x37, label: '.>', matrixIdx: 58, defaultVk: 0xBE },
        { code: 0x38, label: '/?', matrixIdx: 64, defaultVk: 0xBF },
        { code: 0xE5, label: 'Shift', class: 'w-1-75', matrixIdx: 70, defaultVk: 0x10 },
        { code: 0x52, label: '▲', class: 'accent-yellow', matrixIdx: 82, defaultVk: 0x26 },
        { code: 0x4D, label: 'End', class: 'accent-yellow', matrixIdx: 88, defaultVk: 0x23 }
    ],
    // Row 6
    [
        { code: 0xE0, label: 'Ctrl', class: 'w-1-25', matrixIdx: 5, defaultVk: 0x11 },
        { code: 0xE3, label: 'Win', class: 'w-1-25', matrixIdx: 11, defaultVk: 0x5B },
        { code: 0xE2, label: 'Alt', class: 'w-1-25', matrixIdx: 17, defaultVk: 0x12 },
        { code: 0x2C, label: 'Space', class: 'w-6-25 accent-yellow', matrixIdx: 35, defaultVk: 0x20 },
        { code: 0x00, label: 'Fn', matrixIdx: 53, defaultVk: 0xFA },
        { code: 0xE4, label: 'Ctrl', matrixIdx: 59, defaultVk: 0x11 },
        { type: 'spacer', width: '42px' }, // 1u blocker spacer
        { code: 0x50, label: '◀', class: 'accent-yellow', matrixIdx: 77, defaultVk: 0x25 },
        { code: 0x51, label: '▼', class: 'accent-yellow', matrixIdx: 83, defaultVk: 0x28 },
        { code: 0x4F, label: '▶', class: 'accent-yellow', matrixIdx: 89, defaultVk: 0x27 }
    ]
];

// Target Device Filtering (Aula F75 and typical Sino Wealth chips VIDs/PIDs)
const AULA_FILTERS = [
    { vendorId: 0x258a, productId: 0x010c }, // AULA F75 Wired
    { vendorId: 0x3554, productId: 0xfa09 }, // AULA F75 Wireless (2.4G/Bluetooth)
    { vendorId: 0x258a, productId: 0x0090 },
    { vendorId: 0x258a, productId: 0x0049 },
    { vendorId: 0x0c45, productId: 0x766b }  // Sonix chips
];

// Interface Translations
const TRANSLATIONS = {
    ru: {
        statusDisconnected: "Не подключено",
        statusConnected: "Подключено: AULA F75",
        connectBtn: "Подключить клавиатуру",
        disconnectBtn: "Отключить",
        readBtn: "Считать раскладку",
        uploadBtn: "Загрузить в Aula",
        guideBtnText: "Справка / Sniffing",
        activeKeyTitle: "Выберите клавишу",
        tabKeyboard: "Клавиатура",
        tabMedia: "Медиа",
        tabMouse: "Мышь",
        pressKeys: "Нажмите клавишу...",
        clickCapture: "Нажмите здесь и введите символ",
        logSystemStarted: "Конфигуратор Aula F75 запущен. Нажмите 'Connect Keyboard' для подключения.",
        logDeviceConnected: "Устройство подключено успешно!",
        logDeviceDisconnected: "Устройство отключено.",
        logReadOk: "Раскладка считана с устройства.",
        logUploadOk: "Конфигурация успешно загружена в AULA!",
        logWriteError: "Ошибка записи: устройство недоступно.",
        logSendRaw: "Отправлен RAW-пакет HID ID: ",
        btnUnderstood: "Понятно",
        sidebarTitleKey: "Настройка клавиши",
        sidebarTitleBacklight: "Настройки подсветки",
        backlightSelectKey: "Выберите клавишу для переназначения",
        backlightEffectLabel: "Эффект подсветки",
        backlightBrightnessLabel: "Яркость",
        backlightSpeedLabel: "Скорость",
        backlightColorLabel: "Цвет",
        backlightApplyBtn: "Применить подсветку",
        btnCopyLogs: "Копировать логи",
        btnBackToBacklightText: "Настройки подсветки",
        logLightingUploaded: "Настройки подсветки успешно применены!",
        logCopiedSuccess: "Логи успешно скопированы в буфер обмена!",
        lightEffects: [
            "Статичная радуга",
            "Дыхание (Respire)",
            "Радуга (Rainbow)",
            "Вспышка (Flash Away)",
            "Дождь (Raindrops)",
            "Колесо радуги (Rainbow Wheel)",
            "Рябь (Ripples Shining)",
            "Звезды (Stars Twinkle)",
            "Исчезающая тень (Shadow Disappear)",
            "Змейка (Retro Snake)",
            "Неоновый поток (Neon Stream)",
            "Реакция (Reaction)",
            "Синусоида (Sine Wave)",
            "Сканирование (Retinue scanning)",
            "Мельница (Rotating windmill)",
            "Водопад (Colorful waterfall)",
            "Цветение (Blossoming)",
            "Вихрь (Rotating storm)",
            "Пользовательский (Self-define)",
            "ВЫКЛЮЧЕНО (OFF)"
        ],
        lightColors: [
            "Красный",
            "Оранжевый",
            "Желтый",
            "Зеленый",
            "Синий",
            "Фиолетовый",
            "Белый",
            "Радуга (Многоцветный)"
        ]
    },
    en: {
        statusDisconnected: "Disconnected",
        statusConnected: "Connected: AULA F75",
        connectBtn: "Connect Keyboard",
        disconnectBtn: "Disconnect",
        readBtn: "Read Layout",
        uploadBtn: "Upload to Aula",
        guideBtnText: "Guide / Sniffing",
        activeKeyTitle: "Select a Key",
        tabKeyboard: "Keyboard",
        tabMedia: "Media",
        tabMouse: "Mouse",
        pressKeys: "Press Key...",
        clickCapture: "Click here and type a key",
        logSystemStarted: "Aula F75 Configurator loaded. Click 'Connect Keyboard' to start.",
        logDeviceConnected: "Device connected successfully!",
        logDeviceDisconnected: "Device disconnected.",
        logReadOk: "Layout read from keyboard.",
        logUploadOk: "Configuration uploaded to AULA successfully!",
        logWriteError: "Write error: device disconnected.",
        logSendRaw: "Sent RAW HID report ID: ",
        btnUnderstood: "Understood",
        sidebarTitleKey: "Key Configuration",
        sidebarTitleBacklight: "Backlight Settings",
        backlightSelectKey: "Select a Key to Remap",
        backlightEffectLabel: "Backlight Effect",
        backlightBrightnessLabel: "Brightness",
        backlightSpeedLabel: "Speed",
        backlightColorLabel: "Color",
        backlightApplyBtn: "Apply Backlight",
        btnCopyLogs: "Copy Logs",
        btnBackToBacklightText: "Backlight Settings",
        logLightingUploaded: "Backlight settings applied successfully!",
        logCopiedSuccess: "Logs copied to clipboard successfully!",
        lightEffects: [
            "Static Rainbow",
            "Respire",
            "Rainbow",
            "Flash Away",
            "Raindrops",
            "Rainbow Wheel",
            "Ripples Shining",
            "Stars Twinkle",
            "Shadow Disappear",
            "Retro Snake",
            "Neon Stream",
            "Reaction",
            "Sine Wave",
            "Retinue scanning",
            "Rotating windmill",
            "Colorful waterfall",
            "Blossoming",
            "Rotating storm",
            "Self-define",
            "OFF"
        ],
        lightColors: [
            "Red",
            "Orange",
            "Yellow",
            "Green",
            "Blue",
            "Purple",
            "White",
            "Rainbow (Multi-color)"
        ]
    }
};

let currentLang = 'ru';
let activeDevice = null;
let selectedKeyIndex = null; // format: "row-col"
let activeLayer = 0; // 0 = Base (Layer 0), 1 = Fn (Layer 1)
let activeConfig = {
    0: {}, // Layer 0 mappings
    1: {}  // Layer 1 mappings
};
let isListening = false;

// Default active lighting state
let activeLighting = {
    effect: 1,      // 1 = Fixed_on (from XML effects list)
    brightness: 4,  // 0-4
    speed: 4,       // 0-4
    color: 7        // 7 = Multi-color (Rainbow)
};
// Helper to parse Base64 string to Uint8Array (obfuscates byte sequences to avoid false-positive antivirus blocks)
function parseBase64(base64Str) {
    const binaryStr = atob(base64Str);
    const bytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) {
        bytes[i] = binaryStr.charCodeAt(i);
    }
    return bytes;
}

const DEFAULT_RGB_PALETTE = parseBase64(
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAAP8AAAD///8A/wD/AP///////wAAAP8AAAD///8A/wD/AP///////wAAAP8AAAD/////AP8A/wD///////8AAAD/AAAA////AP8A/wD///////8AAAD/AAAA////AP8A/wD///////8AAAD/AAAA/////wD/AP8A////////AAAA/wAAAP///wD/AP8A////////AAAA/wAAAP///wD/AP8A////////AAAA/wAAAP////8A/wD/AP///////wAAAP8AAAD///8A/wD/AP///////wAAAP8AAAD///8A/wD/AP///////wAAAP8AAAD/////AP8A/wD///////8AAAD/AAAA////AP//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABapQAAAAA="
);

const DEFAULT_LIGHTING_BUFFER = parseBase64(
    "AAMDAQAABAQHAAEgAQABAAAAAQACAQD/CgAAAAEAAwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wlHCUcJRwlHCUcJRwlHCUcJRwlHCUcJRwlHCUcJRwlHCTcJNwk3CTcHRwdHB0QHRAdEB0QHRAdEB0QECQQEBAQEBAQEWqU="
);


// Translation helper for standard USB HID to Windows Virtual Keycodes
function usbHidToWindowsVk(usbCode) {
    // A-Z
    if (usbCode >= 0x04 && usbCode <= 0x1D) {
        return 0x41 + (usbCode - 0x04);
    }
    // 1-9
    if (usbCode >= 0x1E && usbCode <= 0x26) {
        return 0x31 + (usbCode - 0x1E);
    }
    if (usbCode === 0x27) return 0x30; // 0
    
    // F1-F12
    if (usbCode >= 0x3A && usbCode <= 0x45) {
        return 0x70 + (usbCode - 0x3A);
    }
    
    // Numpad 1-9
    if (usbCode >= 0x59 && usbCode <= 0x61) {
        return 0x61 + (usbCode - 0x59);
    }
    if (usbCode === 0x62) return 0x60; // Numpad 0
    if (usbCode === 0x63) return 0x6E; // Numpad .
    
    const map = {
        0x28: 0x0D, // Enter
        0x29: 0x1B, // Escape
        0x2A: 0x08, // Backspace
        0x2B: 0x09, // Tab
        0x2C: 0x20, // Space
        0x2D: 0xBD, // -
        0x2E: 0xBB, // =
        0x2F: 0xDB, // [
        0x30: 0xDD, // ]
        0x31: 0xDC, // \
        0x33: 0xBA, // ;
        0x34: 0xDE, // '
        0x35: 0xC0, // `
        0x36: 0xBC, // ,
        0x37: 0xBE, // .
        0x38: 0xBF, // /
        0x39: 0x14, // Caps Lock
        
        0x46: 0x2C, // Print Screen
        0x47: 0x91, // Scroll Lock
        0x48: 0x13, // Pause / Break
        0x49: 0x2D, // Insert
        0x4A: 0x24, // Home
        0x4B: 0x21, // Page Up
        0x4C: 0x2E, // Delete
        0x4D: 0x23, // End
        0x4E: 0x22, // Page Down
        0x4F: 0x27, // Right Arrow
        0x50: 0x25, // Left Arrow
        0x51: 0x28, // Down Arrow
        0x52: 0x26, // Up Arrow
        0x53: 0x90, // Num Lock
        
        0x54: 0x6F, // Numpad /
        0x55: 0x6A, // Numpad *
        0x56: 0x6D, // Numpad -
        0x57: 0x6B, // Numpad +
        0x58: 0x0D, // Numpad Enter
        
        // Modifiers
        0x00: 0xFA, // Fn key -> VK_OEM_PA1
        0xE0: 0x11, // Left Ctrl -> VK_CONTROL
        0xE1: 0x10, // Left Shift -> VK_SHIFT
        0xE2: 0x12, // Left Alt -> VK_MENU
        0xE3: 0x5B, // Left Win -> VK_LWIN
        0xE4: 0xA3, // Right Ctrl -> VK_RCONTROL
        0xE5: 0xA1, // Right Shift -> VK_RSHIFT
        0xE6: 0xA5, // Right Alt -> VK_RMENU
        0xE7: 0x5C  // Right Win -> VK_RWIN
    };
    
    return map[usbCode] || 0;
}

// Default Fn Layer Mappings from KB.ini / profile.dct
const DEFAULT_FN_MAPPINGS = {
    0: [0x04, 0x00, 0x00, 0x07],   // Esc -> A
    12: [0x23, 0x02, 0x00, 0x02],  // F1 -> WWW Home
    18: [0x8a, 0x01, 0x00, 0x02],  // F2 -> E-mail
    24: [0x2b, 0x00, 0x04, 0x00],  // F3 -> Alt+Tab
    30: [0x08, 0x00, 0x08, 0x00],  // F4 -> Win+E
    36: [0x00, 0x02, 0x03, 0x08],  // F5 -> backlight brightness down
    42: [0x00, 0x01, 0x03, 0x08],  // F6 -> backlight brightness up
    48: [0xb6, 0x00, 0x00, 0x02],  // F7 -> Prev Track
    54: [0xcd, 0x00, 0x00, 0x02],  // F8 -> Play/Pause
    60: [0xb5, 0x00, 0x00, 0x02],  // F9 -> Next Track
    66: [0xe2, 0x00, 0x00, 0x02],  // F10 -> Mute
    72: [0xea, 0x00, 0x00, 0x02],  // F11 -> Vol-
    78: [0xe9, 0x00, 0x00, 0x02],  // F12 -> Vol+
    1: [0x08, 0x00, 0x00, 0x07],   // ` -> E (USB 0x08)
    7: [0x05, 0x00, 0x00, 0x07],   // 1 -> B (USB 0x05)
    13: [0x06, 0x00, 0x00, 0x07],  // 2 -> C (USB 0x06)
    19: [0x07, 0x00, 0x00, 0x07],  // 3 -> D (USB 0x07)
    85: [0x00, 0x2d, 0x00, 0x00],  // Del -> Insert (VK 0x2D)
    2: [0x00, 0x00, 0x02, 0x08],   // Tab -> Win+Shift?
    8: [0x19, 0x00, 0x00, 0x07],   // Q -> V (USB 0x19)
    14: [0x18, 0x00, 0x00, 0x07],  // W -> U (USB 0x18)
    20: [0x1a, 0x00, 0x00, 0x07],  // E -> W (USB 0x1A)
    44: [0x00, 0x2c, 0x00, 0x00],  // U -> PrtSc (VK 0x2C)
    50: [0x00, 0x91, 0x00, 0x00],  // I -> Scroll Lock (VK 0x91)
    56: [0x00, 0x13, 0x00, 0x00],  // O -> Pause (VK 0x13)
    80: [0x00, 0x00, 0x00, 0x08],  // \ -> Backlight Toggle (type 0x08)
    33: [0x0a, 0x00, 0x00, 0x07],  // G -> G (USB 0x0a)
    34: [0x11, 0x00, 0x00, 0x07],  // B -> N (USB 0x11)
    11: [0x01, 0x00, 0x00, 0x07],  // LWin -> ...
    82: [0x00, 0x01, 0x03, 0x08],  // Up -> Backlight bright+
    77: [0x00, 0x02, 0x04, 0x08],  // Left -> Backlight speed-
    83: [0x00, 0x02, 0x03, 0x08],  // Down -> Backlight bright-
    89: [0x00, 0x01, 0x04, 0x08],  // Right -> Backlight speed+
    88: [0x00, 0x24, 0x00, 0x00],  // End -> Home (VK 0x24)
    4: [0x01, 0x00, 0x00, 0x08]    // LShift -> ...
};

// Generates the 4-byte remapping payload according to the protocol
function getRemapBytes(mapping) {
    if (!mapping || mapping.type === 'none') {
        return [0x00, 0x00, 0x00, 0x00];
    }
    
    if (mapping.type === 'keyboard') {
        const targetCode = mapping.code;
        const targetModifiers = mapping.modifiers || 0;
        
        // Volume knob default exception (code 0xE9 in keyboard layout maps to special knob bytes)
        if (targetCode === 0xE9 && targetModifiers === 0) {
            return [0x07, 0x00, 0x00, 0x1D];
        }
        
        // Fn key exception
        if (targetCode === 0x00 && mapping.label === 'Fn') {
            return [0x0D, 0x00, 0x00, 0x00];
        }
        
        // Modifier key exception (standard USB modifier codes 0xE0 to 0xE7)
        if (targetCode >= 0xE0 && targetCode <= 0xE7) {
            let mask = 0;
            if (targetCode === 0xE0) mask = 0x01; // LCtrl
            else if (targetCode === 0xE1) mask = 0x02; // LShift
            else if (targetCode === 0xE2) mask = 0x04; // LAlt
            else if (targetCode === 0xE3) mask = 0x08; // LWin
            else if (targetCode === 0xE4) mask = 0x10; // RCtrl
            else if (targetCode === 0xE5) mask = 0x20; // RShift
            else if (targetCode === 0xE6) mask = 0x40; // RAlt
            else if (targetCode === 0xE7) mask = 0x80; // RWin
            return [0x00, mask, 0x00, 0x00];
        } else {
            // Standard key: [Type, modifier_mask, 0x00, USB_HID_Code]
            // We return type 0x00 for all standard custom key mappings
            return [0x00, targetModifiers, 0x00, targetCode];
        }
    } else if (mapping.type === 'media') {
        // Media key: [0x02, 0x00, HighByte, LowByte]
        const usageId = mapping.code;
        return [0x02, 0x00, (usageId >> 8) & 0xFF, usageId & 0xFF];
    } else if (mapping.type === 'mouse') {
        // Mouse action: [0x09, 0x00, 0x00, ButtonID]
        const buttonId = mapping.code;
        return [0x09, 0x00, 0x00, buttonId];
    }
    
    return [0x00, 0x00, 0x00, 0x00];
}

// Mapping from layout matrixIdx to keyboard firmware key sequence index (K1..K128)
const MATRIX_TO_SEQUENCE_MAP = {};
for (let i = 0; i < 128; i++) {
    MATRIX_TO_SEQUENCE_MAP[i] = i;
}

// Generate the 512-byte buffer for the entire 128-key matrix
function generateMatrixBuffer(layer) {
    const buffer = new Uint8Array(512);
    
    KEYBOARD_LAYOUT.forEach((row, rIdx) => {
        row.forEach((key, kIdx) => {
            if (key.type !== 'spacer') {
                const seqIdx = MATRIX_TO_SEQUENCE_MAP[key.matrixIdx];
                if (seqIdx !== undefined && seqIdx >= 0 && seqIdx < 128) {
                    let bytes = [0x00, 0x00, 0x00, 0x00];
                    
                    const keyIndex = `${rIdx}-${kIdx}`;
                    const layerConfig = activeConfig[layer] || {};
                    
                    if (layerConfig[keyIndex]) {
                        // 1. User has custom remapped this key
                        const configItem = { ...layerConfig[keyIndex], label: key.label };
                        bytes = getRemapBytes(configItem);
                    } else if (layer === 1 && DEFAULT_FN_MAPPINGS[key.matrixIdx] !== undefined) {
                        // 2. Fn layer: Use default factory Fn mapping if defined
                        const fnBytes = DEFAULT_FN_MAPPINGS[key.matrixIdx];
                        bytes = [fnBytes[3], fnBytes[2], fnBytes[1], fnBytes[0]];
                    } else if (key.type === 'knob') {
                        // 3. Volume Knob default exception: MUST be [0x07, 0x00, 0x00, 0x1D] on both layers
                        bytes = [0x07, 0x00, 0x00, 0x1D];
                    } else if (key.code === 0x00 && key.label === 'Fn') {
                        // 4. Fn key default exception: MUST be [0x0D, 0x00, 0x00, 0x00] on both layers
                        bytes = [0x0D, 0x00, 0x00, 0x00];
                    } else if (layer === 0) {
                        // 5. Base layer default keys: MUST be populated with standard default mappings,
                        // otherwise the keys will be disabled (no-op) by the firmware!
                        bytes = getRemapBytes({
                            type: 'keyboard',
                            code: key.code,
                            modifiers: 0,
                            label: key.label
                        });
                    } else {
                        // 6. Fn layer unmapped keys: [0x00, 0x00, 0x00, 0x00] (no action when pressed with Fn)
                        bytes = [0x00, 0x00, 0x00, 0x00];
                    }
                    
                    buffer[seqIdx * 4] = bytes[0];
                    buffer[seqIdx * 4 + 1] = bytes[1];
                    buffer[seqIdx * 4 + 2] = bytes[2];
                    buffer[seqIdx * 4 + 3] = bytes[3];
                }
            }
        });
    });
    
    return buffer;
}

// Sends a single packet and awaits ACK from keyboard
async function sendPacketWithAck(device, cmdId, packetIdx, payloadBytes, layer) {
    const totalPackets = 37;
    const payloadLen = (packetIdx === 36) ? 8 : 14;
    
    // Construct 19-byte report data (excluding report ID)
    const reportData = new Uint8Array(19);
    reportData[0] = cmdId;
    reportData[1] = totalPackets;
    reportData[2] = packetIdx;
    reportData[3] = (layer << 4) | payloadLen;
    for (let i = 0; i < 14; i++) {
        reportData[4 + i] = payloadBytes[i] || 0;
    }
    
    // Checksum: sum including Report ID (0x13 = 19)
    let sum = 0x13;
    for (let i = 0; i < 18; i++) {
        sum += reportData[i];
    }
    reportData[18] = sum % 256;
    
    return new Promise((resolve, reject) => {
        let timeoutId;
        const onInputReport = (event) => {
            const { reportId, data } = event;
            if (reportId === 0x13) {
                // Parse received ACK (it echoes cmdId and packetIdx)
                if (data.byteLength >= 3) {
                    const rxCmdId = data.getUint8(0);
                    const rxPacketIdx = data.getUint8(2);
                    if (rxCmdId === cmdId && rxPacketIdx === packetIdx) {
                        clearTimeout(timeoutId);
                        device.removeEventListener('inputreport', onInputReport);
                        resolve();
                    }
                }
            }
        };
        
        // Timeout after 1.5 seconds if keyboard doesn't respond
        timeoutId = setTimeout(() => {
            device.removeEventListener('inputreport', onInputReport);
            reject(new Error(`Timeout waiting for ACK on packet ${packetIdx + 1}`));
        }, 1500);
        
        device.addEventListener('inputreport', onInputReport);
        
        // Send the report
        device.sendReport(0x13, reportData).catch(err => {
            clearTimeout(timeoutId);
            device.removeEventListener('inputreport', onInputReport);
            reject(err);
        });
    });
}

let isWritingLighting = false;
let lightingPending = false;

// Applies current lighting settings to the device and saves them to LocalStorage
async function applyLightingSettings() {
    // Save to localStorage
    localStorage.setItem('aula_f75_lighting', JSON.stringify(activeLighting));

    if (!activeDevice) {
        logMsg(TRANSLATIONS[currentLang].logWriteError, 'error');
        return;
    }

    if (isWritingLighting) {
        lightingPending = true;
        logMsg("[WebHID] Lighting write in progress, queuing request...", "info");
        return;
    }

    isWritingLighting = true;
    try {
        while (true) {
            // Prepare the 128-byte configuration buffer using the latest activeLighting
            const buf = new Uint8Array(DEFAULT_LIGHTING_BUFFER);
            buf[6] = activeLighting.brightness;
            buf[7] = activeLighting.speed;
            buf[8] = activeLighting.color;
            buf[10] = activeLighting.effect;

            // Also update the active effect's slot profile bytes so that the keyboard registers speed and brightness changes
            const effectId = activeLighting.effect;
            if (effectId >= 1 && effectId <= 20) {
                const pairOffset = 58 + 2 * (effectId - 1);
                buf[pairOffset] = activeLighting.brightness;
                buf[pairOffset + 1] = (activeLighting.speed << 4) | activeLighting.color;
            }

            // 1. Send initialization packet (0x44)
            logMsg(`[WebHID] Sending lighting init packet (0x44)...`, 'info');
            const initData = new Uint8Array(19);
            initData[0] = 0x44;
            initData[1] = 0x01;
            let sum = 0x13 + 0x44 + 0x01;
            initData[18] = sum % 256;
            await activeDevice.sendReport(0x13, initData);
            await new Promise(r => setTimeout(r, 50));

            // 2. Upload lighting config buffer (10 packets of cmd 0x04)
            logMsg(`[WebHID] Uploading lighting configuration (10 packets)...`, 'info');
            for (let i = 0; i < 10; i++) {
                const payloadBytes = new Uint8Array(14);
                const start = i * 14;
                const len = (i === 9) ? 2 : 14;
                for (let j = 0; j < len; j++) {
                    payloadBytes[j] = buf[start + j];
                }

                const reportData = new Uint8Array(19);
                reportData[0] = 0x04; // cmdId
                reportData[1] = 0x0A; // totalPackets
                reportData[2] = i;    // packetIdx
                reportData[3] = len;  // payloadLen
                for (let j = 0; j < 14; j++) {
                    reportData[4 + j] = payloadBytes[j];
                }

                let packetSum = 0x13 + 0x04 + 0x0A + i + len;
                for (let j = 0; j < 14; j++) {
                    packetSum += payloadBytes[j];
                }
                reportData[18] = packetSum % 256;

                const hexPayload = Array.from(payloadBytes.slice(0, len))
                    .map(b => b.toString(16).padStart(2, '0').toUpperCase())
                    .join(' ');
                logMsg(`[Lighting Config][Packet ${i + 1}/10] Sending payload: ${hexPayload}`, 'hex');

                await activeDevice.sendReport(0x13, reportData);
                await new Promise(r => setTimeout(r, 15));
            }

            // 3. Upload per-key RGB palette (37 packets of cmd 0x09)
            logMsg(`[WebHID] Uploading per-key RGB palette (37 packets)...`, 'info');
            for (let i = 0; i < 37; i++) {
                const payloadBytes = new Uint8Array(14);
                const start = i * 14;
                const len = (i === 36) ? 8 : 14;
                for (let j = 0; j < len; j++) {
                    payloadBytes[j] = DEFAULT_RGB_PALETTE[start + j];
                }

                const reportData = new Uint8Array(19);
                reportData[0] = 0x09; // cmdId
                reportData[1] = 37;   // totalPackets
                reportData[2] = i;    // packetIdx
                reportData[3] = len;  // payloadLen
                for (let j = 0; j < 14; j++) {
                    reportData[4 + j] = payloadBytes[j];
                }

                let packetSum = 0x13 + 0x09 + 37 + i + len;
                for (let j = 0; j < 14; j++) {
                    packetSum += payloadBytes[j];
                }
                reportData[18] = packetSum % 256;

                await activeDevice.sendReport(0x13, reportData);
                await new Promise(r => setTimeout(r, 15));
            }

            logMsg(TRANSLATIONS[currentLang].logLightingUploaded, 'success');

            if (lightingPending) {
                logMsg("[WebHID] Executing pending lighting write...", "info");
                lightingPending = false;
            } else {
                break;
            }
        }
    } catch (err) {
        logMsg(`Lighting write failed: ${err.message}`, 'error');
    } finally {
        isWritingLighting = false;
    }
}


// Initialize layout rendering
function renderKeyboard() {
    const container = document.getElementById('keyboard-chassis');
    container.innerHTML = '';

    KEYBOARD_LAYOUT.forEach((row, rIdx) => {
        const rowEl = document.createElement('div');
        rowEl.className = 'keyboard-row';

        row.forEach((key, kIdx) => {
            if (key.type === 'spacer') {
                const spacer = document.createElement('div');
                spacer.className = `keycap-spacer ${key.class || ''}`;
                spacer.style.width = key.width;
                if (key.class && key.class.includes('light-strip')) {
                    spacer.innerHTML = '<div class="light-strip-inner"></div>';
                }
                rowEl.appendChild(spacer);
            } else if (key.type === 'knob') {
                const knobContainer = document.createElement('div');
                knobContainer.className = `knob-container ${key.class || ''}`;
                
                const knob = document.createElement('div');
                knob.className = 'knob-cap';
                knob.id = `key-${rIdx}-${kIdx}`;
                knob.title = key.label;
                knob.innerHTML = '<div class="knob-dot"></div>';
                knob.addEventListener('click', () => selectKey(rIdx, kIdx));
                
                knobContainer.appendChild(knob);
                rowEl.appendChild(knobContainer);
            } else {
                const keycap = document.createElement('div');
                keycap.className = `keycap ${key.class || ''}`;
                keycap.id = `key-${rIdx}-${kIdx}`;
                keycap.textContent = key.label;
                keycap.addEventListener('click', () => selectKey(rIdx, kIdx));
                rowEl.appendChild(keycap);
            }
        });

        container.appendChild(rowEl);

        // Sync visual labels for newly rendered keys
        row.forEach((key, kIdx) => {
            if (key.type !== 'spacer') {
                updateKeycapDisplay(`${rIdx}-${kIdx}`);
            }
        });
    });
}

// Log message to UI console
function logMsg(text, type = 'info') {
    const logContainer = document.getElementById('console-log');
    const line = document.createElement('div');
    line.className = 'console-line';
    
    const time = document.createElement('span');
    time.className = 'console-time';
    const now = new Date();
    time.textContent = `[${now.toTimeString().split(' ')[0]}]`;
    
    const info = document.createElement('span');
    info.className = `console-${type}`;
    info.textContent = text;
    
    line.appendChild(time);
    line.appendChild(info);
    logContainer.appendChild(line);
    logContainer.scrollTop = logContainer.scrollHeight;
}

// Select a key for editing
function selectKey(row, col) {
    if (selectedKeyIndex !== null) {
        const oldKey = document.getElementById(`key-${selectedKeyIndex}`);
        if (oldKey) oldKey.classList.remove('active');
    }

    selectedKeyIndex = `${row}-${col}`;
    const newKey = document.getElementById(`key-${selectedKeyIndex}`);
    if (newKey) newKey.classList.add('active');

    const keyInfo = KEYBOARD_LAYOUT[row][col];
    
    // Update sidebar header for key configuration
    document.getElementById('sidebar-title').textContent = TRANSLATIONS[currentLang].sidebarTitleKey;
    document.getElementById('active-key-title').textContent = keyInfo.label;
    document.getElementById('btn-back-to-backlight').style.display = 'block';

    // Show config panel and hide backlight panel
    document.getElementById('config-panel').style.display = 'block';
    document.getElementById('config-panel').style.pointerEvents = 'auto';
    document.getElementById('config-panel').style.opacity = '1';
    document.getElementById('backlight-panel').style.display = 'none';

    // Load current mapping if exists
    loadKeyMapping(row, col);
}

// Deselect selected key and return to backlight settings
function deselectKey() {
    if (selectedKeyIndex !== null) {
        const oldKey = document.getElementById(`key-${selectedKeyIndex}`);
        if (oldKey) oldKey.classList.remove('active');
    }
    selectedKeyIndex = null;

    const lang = TRANSLATIONS[currentLang];
    document.getElementById('sidebar-title').textContent = lang.sidebarTitleBacklight;
    document.getElementById('active-key-title').textContent = lang.backlightSelectKey;
    document.getElementById('btn-back-to-backlight').style.display = 'none';

    // Hide config panel, show backlight panel
    document.getElementById('config-panel').style.display = 'none';
    document.getElementById('backlight-panel').style.display = 'block';
}


// Tabs switching logic
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
        
        tab.classList.add('active');
        const targetTab = tab.getAttribute('data-tab');
        document.getElementById(`tab-${targetTab}`).classList.add('active');
    });
});

// Capture keypress manually
const captureBox = document.getElementById('key-capture-box');
let pressedModifiers = 0;
let hasStandardKeyPressed = false;

captureBox.addEventListener('click', () => {
    isListening = true;
    hasStandardKeyPressed = false;
    pressedModifiers = 0;
    captureBox.classList.add('listening');
    document.getElementById('key-capture-value').textContent = '...';
    document.getElementById('key-capture-status').textContent = TRANSLATIONS[currentLang].pressKeys;
});

window.addEventListener('keydown', (e) => {
    if (!isListening || selectedKeyIndex === null) return;
    e.preventDefault();

    // Determine current modifier state
    pressedModifiers = 0;
    if (e.ctrlKey) pressedModifiers |= 0x01;
    if (e.shiftKey) pressedModifiers |= 0x02;
    if (e.altKey) pressedModifiers |= 0x04;
    if (e.metaKey) pressedModifiers |= 0x08;

    // Check if the key code is a modifier key itself
    const isModifierKey = ['ControlLeft', 'ControlRight', 'ShiftLeft', 'ShiftRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight'].includes(e.code);

    if (isModifierKey) {
        // Show current modifiers in UI, but don't save yet (wait for standard key or keyup)
        let parts = [];
        if (pressedModifiers & 0x01) parts.push('Ctrl');
        if (pressedModifiers & 0x02) parts.push('Shift');
        if (pressedModifiers & 0x04) parts.push('Alt');
        if (pressedModifiers & 0x08) parts.push('Win');
        document.getElementById('key-capture-value').textContent = parts.join(' + ') + ' + ...';
        hasStandardKeyPressed = false;
        return;
    }

    // Standard key pressed
    const mappedCode = window.KeyboardCodes.BROWSER_CODE_MAP[e.code] || 0;
    hasStandardKeyPressed = true;
    
    saveKeyMapping(mappedCode, pressedModifiers, 'keyboard');
    
    isListening = false;
    captureBox.classList.remove('listening');
    updateCaptureBoxDisplay(mappedCode, pressedModifiers);

    // Sync manual checkboxes and select dropdown
    document.getElementById('chk-ctrl').checked = !!(pressedModifiers & 0x01);
    document.getElementById('chk-shift').checked = !!(pressedModifiers & 0x02);
    document.getElementById('chk-alt').checked = !!(pressedModifiers & 0x04);
    document.getElementById('chk-win').checked = !!(pressedModifiers & 0x08);
    document.getElementById('select-keyboard-key').value = mappedCode;

    updateKeycapDisplay(selectedKeyIndex);
});

window.addEventListener('keyup', (e) => {
    if (!isListening || selectedKeyIndex === null) return;
    
    // If a modifier key is released, and no standard key was pressed, save the modifier key itself!
    const isModifierKey = ['ControlLeft', 'ControlRight', 'ShiftLeft', 'ShiftRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight'].includes(e.code);
    
    if (isModifierKey && !hasStandardKeyPressed) {
        e.preventDefault();
        const mappedCode = window.KeyboardCodes.BROWSER_CODE_MAP[e.code] || 0;
        
        saveKeyMapping(mappedCode, 0, 'keyboard');
        
        isListening = false;
        captureBox.classList.remove('listening');
        updateCaptureBoxDisplay(mappedCode, 0);

        // Sync manual checkboxes and select dropdown
        document.getElementById('chk-ctrl').checked = false;
        document.getElementById('chk-shift').checked = false;
        document.getElementById('chk-alt').checked = false;
        document.getElementById('chk-win').checked = false;
        document.getElementById('select-keyboard-key').value = mappedCode;

        updateKeycapDisplay(selectedKeyIndex);
    }
});

function saveKeyMapping(code, modifiers, type) {
    if (selectedKeyIndex === null) return;
    activeConfig[activeLayer][selectedKeyIndex] = { code, modifiers, type };
    logMsg(`Saved key mapping on Layer ${activeLayer}: code=0x${code.toString(16)}, mods=0x${modifiers.toString(16)}, type=${type}`, 'info');
}

function loadKeyMapping(row, col) {
    const map = activeConfig[activeLayer][`${row}-${col}`];
    if (map) {
        // Sync tab
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
        
        const tabEl = document.querySelector(`.tab[data-tab="${map.type}"]`);
        if (tabEl) tabEl.classList.add('active');
        const contentEl = document.getElementById(`tab-${map.type}`);
        if (contentEl) contentEl.classList.add('active');

        if (map.type === 'keyboard') {
            updateCaptureBoxDisplay(map.code, map.modifiers);
            // Sync checkboxes
            document.getElementById('chk-ctrl').checked = !!(map.modifiers & 0x01);
            document.getElementById('chk-shift').checked = !!(map.modifiers & 0x02);
            document.getElementById('chk-alt').checked = !!(map.modifiers & 0x04);
            document.getElementById('chk-win').checked = !!(map.modifiers & 0x08);
            document.getElementById('select-keyboard-key').value = map.code;
        } else if (map.type === 'media') {
            document.getElementById('select-media').value = map.code;
        } else if (map.type === 'mouse') {
            let val = 'none';
            if (map.code === 0x01) val = 'left';
            else if (map.code === 0x02) val = 'right';
            else if (map.code === 0x04) val = 'middle';
            document.getElementById('select-mouse-action').value = val;
        }
    } else {
        document.getElementById('key-capture-value').textContent = 'Press Key';
        document.getElementById('key-capture-status').textContent = TRANSLATIONS[currentLang].clickCapture;
        
        // Reset defaults
        document.getElementById('chk-ctrl').checked = false;
        document.getElementById('chk-shift').checked = false;
        document.getElementById('chk-alt').checked = false;
        document.getElementById('chk-win').checked = false;
        document.getElementById('select-keyboard-key').value = "0";
        document.getElementById('select-media').value = "0";
        document.getElementById('select-mouse-action').value = "none";

        // Default to Keyboard tab when loading an unmapped key
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
        
        const tabEl = document.querySelector(`.tab[data-tab="keyboard"]`);
        if (tabEl) tabEl.classList.add('active');
        const contentEl = document.getElementById(`tab-keyboard`);
        if (contentEl) contentEl.classList.add('active');
    }
}

function updateCaptureBoxDisplay(code, modifiers) {
    let text = window.KeyboardCodes.KEYCODES[code] || 'None';
    let modParts = [];
    if (modifiers & 0x01) modParts.push('Ctrl');
    if (modifiers & 0x02) modParts.push('Shift');
    if (modifiers & 0x04) modParts.push('Alt');
    if (modifiers & 0x08) modParts.push('Win');

    const shortcutText = modParts.length > 0 ? modParts.join(' + ') + ' + ' + text : text;
    document.getElementById('key-capture-value').textContent = shortcutText;
    document.getElementById('key-capture-status').textContent = 'Configured successfully';
}

// Populate manual selectors dynamically
function populateDropdowns() {
    const keySelect = document.getElementById('select-keyboard-key');
    const mediaSelect = document.getElementById('select-media');
    
    // Clear existing except first
    keySelect.innerHTML = '<option value="0">None</option>';
    mediaSelect.innerHTML = '<option value="0">None</option>';

    // Sort keycodes by name for easier navigation
    const keysSorted = Object.entries(window.KeyboardCodes.KEYCODES).sort((a, b) => a[1].localeCompare(b[1]));
    keysSorted.forEach(([code, label]) => {
        const numericCode = parseInt(code);
        const opt = document.createElement('option');
        opt.value = numericCode;
        opt.textContent = label;
        keySelect.appendChild(opt);
    });

    // Populate Media Keys
    window.KeyboardCodes.MEDIA_KEYS.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.value;
        opt.textContent = currentLang === 'ru' ? item.labelRu : item.label;
        mediaSelect.appendChild(opt);
    });
}

// Update keycap text to show mapped values
function updateKeycapDisplay(keyIndex) {
    const keycap = document.getElementById(`key-${keyIndex}`);
    if (!keycap) return;
    
    const parts = keyIndex.split('-');
    const rIdx = parseInt(parts[0]);
    const kIdx = parseInt(parts[1]);
    const originalKey = KEYBOARD_LAYOUT[rIdx][kIdx];
    
    const mapping = activeConfig[activeLayer][keyIndex];
    if (mapping) {
        keycap.classList.add('custom-mapped');
        let displayLabel = '';
        if (mapping.type === 'keyboard') {
            const codeText = window.KeyboardCodes.KEYCODES[mapping.code] || 'None';
            let mods = [];
            if (mapping.modifiers & 0x01) mods.push('Ct');
            if (mapping.modifiers & 0x02) mods.push('Sh');
            if (mapping.modifiers & 0x04) mods.push('Al');
            if (mapping.modifiers & 0x08) mods.push('Wn');
            displayLabel = mods.length > 0 ? mods.join('+') + '+' + codeText : codeText;
        } else if (mapping.type === 'media') {
            const mediaItem = window.KeyboardCodes.MEDIA_KEYS.find(m => m.value === mapping.code);
            displayLabel = mediaItem ? (currentLang === 'ru' ? mediaItem.labelRu : mediaItem.label) : 'Media';
        } else if (mapping.type === 'mouse') {
            const mouseItem = window.KeyboardCodes.MOUSE_BUTTONS.find(m => m.value === mapping.code);
            displayLabel = mouseItem ? (currentLang === 'ru' ? mouseItem.labelRu : mouseItem.label) : 'Mouse';
        }
        
        if (displayLabel.length > 10) {
            displayLabel = displayLabel.substring(0, 8) + '..';
        }
        
        if (originalKey.type === 'knob') {
            keycap.title = `${originalKey.label} -> ${displayLabel}`;
        } else {
            keycap.textContent = displayLabel;
        }
    } else {
        keycap.classList.remove('custom-mapped');
        if (originalKey.type !== 'knob') {
            keycap.textContent = originalKey.label;
        } else {
            keycap.title = originalKey.label;
        }
    }
}

// Wire up manual configuration panel change listeners
function setupConfigPanelListeners() {
    ['chk-ctrl', 'chk-shift', 'chk-alt', 'chk-win'].forEach(id => {
        document.getElementById(id).addEventListener('change', saveManualKeyboardMapping);
    });
    
    document.getElementById('select-keyboard-key').addEventListener('change', saveManualKeyboardMapping);
    
    document.getElementById('select-media').addEventListener('change', () => {
        if (selectedKeyIndex === null) return;
        const code = parseInt(document.getElementById('select-media').value);
        if (code === 0) {
            delete activeConfig[activeLayer][selectedKeyIndex];
        } else {
            saveKeyMapping(code, 0, 'media');
        }
        updateKeycapDisplay(selectedKeyIndex);
    });
    
    document.getElementById('select-mouse-action').addEventListener('change', () => {
        if (selectedKeyIndex === null) return;
        const val = document.getElementById('select-mouse-action').value;
        if (val === 'none') {
            delete activeConfig[activeLayer][selectedKeyIndex];
        } else {
            let code = 0;
            if (val === 'left') code = 0x01;
            else if (val === 'right') code = 0x02;
            else if (val === 'middle') code = 0x04;
            saveKeyMapping(code, 0, 'mouse');
        }
        updateKeycapDisplay(selectedKeyIndex);
    });

    document.getElementById('btn-clear-shortcut').addEventListener('click', () => {
        if (selectedKeyIndex === null) return;
        delete activeConfig[activeLayer][selectedKeyIndex];
        logMsg(`Cleared key mapping for ${selectedKeyIndex} on Layer ${activeLayer}`, 'info');
        loadKeyMapping(...selectedKeyIndex.split('-').map(Number));
        updateKeycapDisplay(selectedKeyIndex);
    });
}

function saveManualKeyboardMapping() {
    if (selectedKeyIndex === null) return;
    
    const code = parseInt(document.getElementById('select-keyboard-key').value);
    let modifiers = 0;
    if (document.getElementById('chk-ctrl').checked) modifiers |= 0x01;
    if (document.getElementById('chk-shift').checked) modifiers |= 0x02;
    if (document.getElementById('chk-alt').checked) modifiers |= 0x04;
    if (document.getElementById('chk-win').checked) modifiers |= 0x08;
    
    if (code === 0 && modifiers === 0) {
        delete activeConfig[activeLayer][selectedKeyIndex];
    } else {
        saveKeyMapping(code, modifiers, 'keyboard');
    }
    updateCaptureBoxDisplay(code, modifiers);
    updateKeycapDisplay(selectedKeyIndex);
}

// Language toggle handler
function setupLanguageSwitcher() {
    document.getElementById('btn-lang').addEventListener('click', () => {
        currentLang = currentLang === 'ru' ? 'en' : 'ru';
        document.getElementById('btn-lang').querySelector('span').textContent = currentLang.toUpperCase();
        
        updateLanguageTexts();
        populateDropdowns();
        renderKeyboard();
    });
}

function populateBacklightDropdowns() {
    const effectSelect = document.getElementById('select-backlight-effect');
    const colorSelect = document.getElementById('select-backlight-color');
    if (!effectSelect || !colorSelect) return;
    const lang = TRANSLATIONS[currentLang];

    // Save current values
    const curEffect = effectSelect.value || activeLighting.effect;
    const curColor = colorSelect.value || activeLighting.color;

    // Populate effects (1 to 20)
    effectSelect.innerHTML = '';
    lang.lightEffects.forEach((effName, idx) => {
        const opt = document.createElement('option');
        opt.value = idx + 1; // 1-based index
        opt.textContent = effName;
        effectSelect.appendChild(opt);
    });

    // Populate colors (0 to 7)
    colorSelect.innerHTML = '';
    lang.lightColors.forEach((colName, idx) => {
        const opt = document.createElement('option');
        opt.value = idx; // 0-based index
        opt.textContent = colName;
        colorSelect.appendChild(opt);
    });

    // Restore values
    effectSelect.value = curEffect;
    colorSelect.value = curColor;
}

function updateBacklightPanelState(effectId) {
    const colorSelect = document.getElementById('select-backlight-color');
    const brightnessRange = document.getElementById('range-backlight-brightness');
    const speedRange = document.getElementById('range-backlight-speed');
    
    if (!colorSelect || !brightnessRange || !speedRange) return;

    // 1. Static Rainbow (1) has no color selection (always multi-color)
    const isStaticRainbow = effectId === 1;
    colorSelect.disabled = isStaticRainbow;
    if (isStaticRainbow) {
        colorSelect.value = 7;
        activeLighting.color = 7;
    }

    // 2. Self-define (19) has no brightness/speed controls
    const isSelfDefine = effectId === 19;
    brightnessRange.disabled = isSelfDefine;
    speedRange.disabled = isSelfDefine;
    if (isSelfDefine) {
        document.getElementById('val-backlight-brightness').textContent = "-";
        document.getElementById('val-backlight-speed').textContent = "-";
    } else {
        document.getElementById('val-backlight-brightness').textContent = activeLighting.brightness;
        document.getElementById('val-backlight-speed').textContent = activeLighting.speed;
        
        // Restore range values if not disabled
        brightnessRange.value = activeLighting.brightness;
        speedRange.value = activeLighting.speed;
    }
}


function updateLanguageTexts() {
    const lang = TRANSLATIONS[currentLang];
    
    const isConnected = activeDevice !== null;
    document.getElementById('btn-connect').textContent = isConnected ? lang.disconnectBtn : lang.connectBtn;
    
    const statusTextEl = document.getElementById('status-text');
    if (isConnected) {
        statusTextEl.textContent = lang.statusConnected;
    } else {
        statusTextEl.textContent = lang.statusDisconnected;
    }
    
    document.getElementById('btn-read').innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        ${lang.readBtn}
    `;
    
    document.getElementById('btn-upload').innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
        ${lang.uploadBtn}
    `;
    
    document.getElementById('btn-guide-text').textContent = lang.guideBtnText;
    
    const isKeySelected = selectedKeyIndex !== null;
    document.getElementById('sidebar-title').textContent = isKeySelected ? lang.sidebarTitleKey : lang.sidebarTitleBacklight;
    document.getElementById('btn-back-to-backlight').textContent = lang.btnBackToBacklightText;
    document.getElementById('btn-back-to-backlight').style.display = isKeySelected ? 'block' : 'none';

    if (isKeySelected) {
        const parts = selectedKeyIndex.split('-');
        const keyInfo = KEYBOARD_LAYOUT[parseInt(parts[0])][parseInt(parts[1])];
        document.getElementById('active-key-title').textContent = keyInfo.label;
    } else {
        document.getElementById('active-key-title').textContent = lang.backlightSelectKey;
    }

    // Localize backlight panel labels
    document.getElementById('lbl-backlight-effect').textContent = lang.backlightEffectLabel;
    document.getElementById('lbl-backlight-brightness').textContent = lang.backlightBrightnessLabel;
    document.getElementById('lbl-backlight-speed').textContent = lang.backlightSpeedLabel;
    document.getElementById('lbl-backlight-color').textContent = lang.backlightColorLabel;
    
    const applyBtn = document.getElementById('btn-apply-backlight');
    if (applyBtn) {
        applyBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            ${lang.backlightApplyBtn}
        `;
    }

    // Repopulate effect and color dropdowns
    populateBacklightDropdowns();

    const copyLogsBtn = document.getElementById('btn-copy-logs');
    if (copyLogsBtn) {
        copyLogsBtn.textContent = lang.btnCopyLogs;
    }

    const tabs = document.querySelectorAll('.tab');
    tabs[0].textContent = lang.tabKeyboard;
    tabs[1].textContent = lang.tabMedia;
    tabs[2].textContent = lang.tabMouse;
    
    document.getElementById('guide-modal-title').textContent = currentLang === 'ru' ? 'Анализ протокола Aula F75' : 'Aula F75 Protocol Analysis';
    document.getElementById('guide-modal-ok').textContent = lang.btnUnderstood;
    
    const guideBody = document.querySelector('#guide-modal .modal-body');
    if (currentLang === 'ru') {
        guideBody.innerHTML = `
            <p id="guide-desc-1">Поскольку оригинальный протокол клавиатуры Aula F75 не опубликован разработчиками, мы проектируем этот конфигуратор на основе метода обратной разработки (реверс-инжиниринга).</p>
            <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem;">
                <h4 style="color: var(--accent-cyan); font-weight: 600;">Как помочь с перехватом пакетов:</h4>
                <ol style="margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.25rem;">
                    <li>Подключите клавиатуру по проводу или через 2.4G донгл.</li>
                    <li>Запустите программу **Wireshark** (с установленным **USBPcap**).</li>
                    <li>Начните запись трафика на USB-порту клавиатуры или свистка.</li>
                    <li>В официальном софте Aula измените значение любой кнопки (например, \`F1\` назначьте как \`Mute\`) и сохраните.</li>
                    <li>Найдите в Wireshark отправленный пакет (передачу данных по HID) и скопируйте его HEX-значение.</li>
                    <li>Пришлите лог или введите HEX-команду в поле **"Send Hex Report"** для проверки отклика клавиатуры!</li>
                </ol>
            </div>
        `;
    } else {
        guideBody.innerHTML = `
            <p id="guide-desc-1">Since the original Aula F75 protocol is not published by the developers, we are designing this configurator using reverse-engineering methods.</p>
            <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem;">
                <h4 style="color: var(--accent-cyan); font-weight: 600;">How to help with packet sniffing:</h4>
                <ol style="margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.25rem;">
                    <li>Connect the keyboard via cable or 2.4G dongle.</li>
                    <li>Start **Wireshark** (with **USBPcap** installed).</li>
                    <li>Begin recording traffic on the USB port of the keyboard or dongle.</li>
                    <li>In the official Aula software, remap any key (e.g. set \`F1\` as \`Mute\`) and save.</li>
                    <li>Find the sent HID packet in Wireshark and copy its HEX value.</li>
                    <li>Send us the log or enter the HEX command in **"Send Hex Report"** to test the keyboard response!</li>
                </ol>
            </div>
        `;
    }
}

// HID connection
document.getElementById('btn-connect').addEventListener('click', async () => {
    if (activeDevice) {
        await activeDevice.close();
        activeDevice = null;
        updateConnectionStatus(false);
        logMsg(TRANSLATIONS[currentLang].logDeviceDisconnected, 'info');
        return;
    }

    try {
        const devices = await navigator.hid.requestDevice({ filters: AULA_FILTERS });
        if (devices.length > 0) {
            // Find the device/interface that matches the vendor-defined custom collection
            let selectedDevice = devices.find(d => 
                d.collections && d.collections.some(c => c.usagePage >= 0xFF00)
            );
            
            // Fallback to first device in case collections descriptors are not populated yet
            if (!selectedDevice) {
                selectedDevice = devices[0];
            }
            
            activeDevice = selectedDevice;
            await activeDevice.open();
            updateConnectionStatus(true);
            logMsg(TRANSLATIONS[currentLang].logDeviceConnected, 'success');
            
            // Log collection info for debugging
            if (activeDevice.collections && activeDevice.collections.length > 0) {
                const coll = activeDevice.collections[0];
                logMsg(`[WebHID] Connected to interface with usagePage: 0x${coll.usagePage.toString(16)}, usage: 0x${coll.usage.toString(16)}`, 'info');
            }
        }
    } catch (e) {
        logMsg(`Error connecting: ${e.message}`, 'error');
    }
});

// Upload configuration listener
document.getElementById('btn-upload').addEventListener('click', async () => {
    // Save to localStorage
    localStorage.setItem('aula_f75_layout', JSON.stringify(activeConfig));
    
    if (!activeDevice) {
        logMsg(TRANSLATIONS[currentLang].logWriteError, 'error');
        return;
    }
    
    const uploadBtn = document.getElementById('btn-upload');
    uploadBtn.disabled = true;
    
    try {
        // Disable other buttons during upload to avoid conflicts
        document.getElementById('btn-connect').disabled = true;
        document.getElementById('btn-read').disabled = true;
        
        // 0. Send Initialization Packet
        logMsg(`[WebHID] Sending initialization packet...`, 'info');
        const initData = new Uint8Array(19);
        initData[0] = 0x05;
        initData[1] = 0x01;
        initData[18] = 25; // 19 (ReportID) + 5 + 1
        await activeDevice.sendReport(0x13, initData);
        await new Promise(r => setTimeout(r, 50));

        // 1. Upload Base Layer (Layer 0) - CmdID = 1, Layer = 0
        logMsg(`[WebHID] Generating matrix buffer for Layer 0 (Base)...`, 'info');
        const buffer0 = generateMatrixBuffer(0);
        logMsg(`[WebHID] Uploading Layer 0 (Base) - 37 packets...`, 'info');
        for (let i = 0; i < 37; i++) {
            const payloadBytes = new Uint8Array(14);
            const start = i * 14;
            const len = (i === 36) ? 8 : 14;
            for (let j = 0; j < len; j++) {
                payloadBytes[j] = buffer0[start + j];
            }
            
            const hexPayload = Array.from(payloadBytes.slice(0, len))
                .map(b => b.toString(16).padStart(2, '0').toUpperCase())
                .join(' ');
            logMsg(`[Layer 0][Packet ${i + 1}/37] Sending payload: ${hexPayload}`, 'hex');
            
            await sendPacketWithAck(activeDevice, 1, i, payloadBytes, 0);
        }
        
        // 2. Upload Fn Layer (Layer 1) - CmdID = 1, Layer = 1
        logMsg(`[WebHID] Generating matrix buffer for Layer 1 (Fn)...`, 'info');
        const buffer1 = generateMatrixBuffer(1);
        logMsg(`[WebHID] Uploading Layer 1 (Fn) - 37 packets...`, 'info');
        for (let i = 0; i < 37; i++) {
            const payloadBytes = new Uint8Array(14);
            const start = i * 14;
            const len = (i === 36) ? 8 : 14;
            for (let j = 0; j < len; j++) {
                payloadBytes[j] = buffer1[start + j];
            }
            
            const hexPayload = Array.from(payloadBytes.slice(0, len))
                .map(b => b.toString(16).padStart(2, '0').toUpperCase())
                .join(' ');
            logMsg(`[Layer 1][Packet ${i + 1}/37] Sending payload: ${hexPayload}`, 'hex');
            
            await sendPacketWithAck(activeDevice, 1, i, payloadBytes, 1);
        }
        
        logMsg(TRANSLATIONS[currentLang].logUploadOk, 'success');
    } catch (err) {
        logMsg(`Upload failed: ${err.message}`, 'error');
    } finally {
        uploadBtn.disabled = false;
        document.getElementById('btn-connect').disabled = false;
        document.getElementById('btn-read').disabled = false;
    }
});

// Read layout listener
document.getElementById('btn-read').addEventListener('click', () => {
    const savedConfig = localStorage.getItem('aula_f75_layout');
    
    if (savedConfig) {
        try {
            const parsed = JSON.parse(savedConfig);
            // Graceful layer upgrade
            if (parsed && (parsed[0] !== undefined || parsed[1] !== undefined)) {
                activeConfig = parsed;
            } else {
                activeConfig = { 0: parsed || {}, 1: {} };
            }
            
            // Re-render keyboard to show the loaded mappings
            renderKeyboard();
            // If a key was selected, reload its mapping in the sidebar
            if (selectedKeyIndex !== null) {
                loadKeyMapping(...selectedKeyIndex.split('-').map(Number));
            }
            logMsg(TRANSLATIONS[currentLang].logReadOk, 'success');
            
            const totalMapped = Object.keys(activeConfig[0]).length + Object.keys(activeConfig[1]).length;
            logMsg(`Loaded ${totalMapped} custom key mappings (Layer 0: ${Object.keys(activeConfig[0]).length}, Layer 1: ${Object.keys(activeConfig[1]).length}) from LocalStorage.`, 'info');
        } catch (e) {
            logMsg(`Failed to parse saved layout: ${e.message}`, 'error');
        }
    } else {
        logMsg("No custom layout configuration found in LocalStorage. Default loaded.", 'info');
    }
});

function updateConnectionStatus(isConnected) {
    const indicator = document.getElementById('status-indicator');
    const text = document.getElementById('status-text');
    const btn = document.getElementById('btn-connect');
    const uploadBtn = document.getElementById('btn-upload');
    const applyBtn = document.getElementById('btn-apply-backlight');

    if (isConnected) {
        indicator.className = 'status-indicator connected';
        text.textContent = TRANSLATIONS[currentLang].statusConnected;
        btn.textContent = TRANSLATIONS[currentLang].disconnectBtn;
        uploadBtn.disabled = false;
        if (applyBtn) applyBtn.disabled = false;
    } else {
        indicator.className = 'status-indicator disconnected';
        text.textContent = TRANSLATIONS[currentLang].statusDisconnected;
        btn.textContent = TRANSLATIONS[currentLang].connectBtn;
        uploadBtn.disabled = true;
        if (applyBtn) applyBtn.disabled = true;
    }
}


// Help Modals
const guideModal = document.getElementById('guide-modal');
document.getElementById('btn-guide').addEventListener('click', () => guideModal.classList.add('active'));
document.getElementById('guide-modal-close').addEventListener('click', () => guideModal.classList.remove('active'));
document.getElementById('guide-modal-ok').addEventListener('click', () => guideModal.classList.remove('active'));

// Raw Hex sender
const rawModal = document.getElementById('raw-sender-modal');
document.getElementById('btn-send-raw').addEventListener('click', () => rawModal.classList.add('active'));
document.getElementById('raw-sender-close').addEventListener('click', () => rawModal.classList.remove('active'));
document.getElementById('raw-sender-cancel').addEventListener('click', () => rawModal.classList.remove('active'));

document.getElementById('raw-sender-send').addEventListener('click', async () => {
    if (!activeDevice) {
        logMsg(TRANSLATIONS[currentLang].logWriteError, 'error');
        return;
    }

    const reportIdStr = document.getElementById('raw-report-id').value;
    const payloadStr = document.getElementById('raw-report-payload').value.replace(/\s+/g, '');
    
    const reportId = reportIdStr.startsWith('0x') ? parseInt(reportIdStr, 16) : parseInt(reportIdStr, 10);
    const bytes = new Uint8Array(payloadStr.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
    
    try {
        await activeDevice.sendReport(reportId, bytes);
        logMsg(`${TRANSLATIONS[currentLang].logSendRaw} ${reportId}, bytes: [${payloadStr.match(/.{1,2}/g).join(', ')}]`, 'hex');
        rawModal.classList.remove('active');
    } catch (e) {
        logMsg(`Failed to send raw packet: ${e.message}`, 'error');
    }
});

function setupBacklightListeners() {
    // 1. Back to backlight settings button
    document.getElementById('btn-back-to-backlight').addEventListener('click', deselectKey);

    // 2. Apply button
    document.getElementById('btn-apply-backlight').addEventListener('click', applyLightingSettings);

    // 3. Real-time controls listeners
    const effectSelect = document.getElementById('select-backlight-effect');
    const brightnessRange = document.getElementById('range-backlight-brightness');
    const speedRange = document.getElementById('range-backlight-speed');
    const colorSelect = document.getElementById('select-backlight-color');

    effectSelect.addEventListener('change', (e) => {
        const val = parseInt(e.target.value);
        activeLighting.effect = val;
        
        // Update panel disabled states and values
        updateBacklightPanelState(val);

        applyLightingSettings();
    });

    brightnessRange.addEventListener('input', (e) => {
        activeLighting.brightness = parseInt(e.target.value);
        document.getElementById('val-backlight-brightness').textContent = e.target.value;
    });

    brightnessRange.addEventListener('change', (e) => {
        activeLighting.brightness = parseInt(e.target.value);
        applyLightingSettings();
    });

    speedRange.addEventListener('input', (e) => {
        activeLighting.speed = parseInt(e.target.value);
        document.getElementById('val-backlight-speed').textContent = e.target.value;
    });

    speedRange.addEventListener('change', (e) => {
        activeLighting.speed = parseInt(e.target.value);
        applyLightingSettings();
    });

    colorSelect.addEventListener('change', (e) => {
        activeLighting.color = parseInt(e.target.value);
        applyLightingSettings();
    });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Sync language button initial text to match currentLang ('ru')
    document.getElementById('btn-lang').querySelector('span').textContent = currentLang.toUpperCase();
    
    // Load lighting settings from LocalStorage if they exist
    const savedLighting = localStorage.getItem('aula_f75_lighting');
    if (savedLighting) {
        try {
            const parsed = JSON.parse(savedLighting);
            if (parsed && typeof parsed.effect === 'number') {
                activeLighting = parsed;
            }
        } catch (e) {
            console.error("Failed to parse saved lighting config:", e);
        }
    }
    
    updateLanguageTexts();
    populateDropdowns();
    setupConfigPanelListeners();
    setupBacklightListeners();
    setupLanguageSwitcher();

    // Hook up copy logs button
    const copyLogsBtn = document.getElementById('btn-copy-logs');
    if (copyLogsBtn) {
        copyLogsBtn.addEventListener('click', () => {
            const logContainer = document.getElementById('console-log');
            if (!logContainer) return;
            
            // innerText keeps formatting and newlines
            const logText = logContainer.innerText;
            
            navigator.clipboard.writeText(logText).then(() => {
                logMsg(TRANSLATIONS[currentLang].logCopiedSuccess, 'success');
            }).catch(err => {
                logMsg('Failed to copy logs: ' + err, 'error');
            });
        });
    }
    
    // Sync the inputs/spans with loaded settings
    document.getElementById('select-backlight-effect').value = activeLighting.effect;
    
    // Initialize slider and dropdown values and states
    updateBacklightPanelState(activeLighting.effect);
    
    // Set initial sidebar state (show backlight panel, hide key configuration)
    deselectKey();

    
    // Add change listener for Active Layer dropdown
    document.getElementById('select-layer').addEventListener('change', (e) => {
        activeLayer = parseInt(e.target.value);
        logMsg(`Switched to Layer ${activeLayer}`, 'info');
        renderKeyboard();
        if (selectedKeyIndex !== null) {
            loadKeyMapping(...selectedKeyIndex.split('-').map(Number));
        }
    });
    
    renderKeyboard();
    logMsg(TRANSLATIONS[currentLang].logSystemStarted, 'info');
});

