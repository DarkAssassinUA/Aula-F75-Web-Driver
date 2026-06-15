// AULA F75 Web Configurator Logic

// 75% Keyboard Layout Definition (F75 specific)
// Each row represents a physical row on the keyboard.
// Keys contain: code (USB HID usage code), label, class (for width styling)
const KEYBOARD_LAYOUT = [
    // Row 1 (Esc, Function keys, Del, Knob)
    [
        { code: 0x29, label: 'Esc' },
        { type: 'spacer', width: '20px' },
        { code: 0x3A, label: 'F1' },
        { code: 0x3B, label: 'F2' },
        { code: 0x3C, label: 'F3' },
        { code: 0x3D, label: 'F4' },
        { type: 'spacer', width: '15px' },
        { code: 0x3E, label: 'F5' },
        { code: 0x3F, label: 'F6' },
        { code: 0x40, label: 'F7' },
        { code: 0x41, label: 'F8' },
        { type: 'spacer', width: '15px' },
        { code: 0x42, label: 'F9' },
        { code: 0x43, label: 'F10' },
        { code: 0x44, label: 'F11' },
        { code: 0x45, label: 'F12' },
        { type: 'spacer', width: '10px' },
        { code: 0x46, label: 'PrtSc' },
        { code: 0x4C, label: 'Del' },
        { code: 0xE9, label: 'Knob', type: 'knob' } // Volume+ / Mute knob
    ],
    // Row 2
    [
        { code: 0x35, label: '`~' },
        { code: 0x1E, label: '1!' },
        { code: 0x1F, label: '2@' },
        { code: 0x20, label: '3#' },
        { code: 0x21, label: '4$' },
        { code: 0x22, label: '5%' },
        { code: 0x23, label: '6^' },
        { code: 0x24, label: '7&' },
        { code: 0x25, label: '8*' },
        { code: 0x26, label: '9(' },
        { code: 0x27, label: '0)' },
        { code: 0x2D, label: '-_' },
        { code: 0x2E, label: '=+' },
        { code: 0x2A, label: 'Backspace', class: 'w-2' },
        { code: 0x4B, label: 'PgUp' }
    ],
    // Row 3
    [
        { code: 0x2B, label: 'Tab', class: 'w-1-5' },
        { code: 0x14, label: 'Q' },
        { code: 0x15, label: 'W' },
        { code: 0x16, label: 'E' },
        { code: 0x17, label: 'R' },
        { code: 0x18, label: 'T' },
        { code: 0x19, label: 'Y' },
        { code: 0x1A, label: 'U' },
        { code: 0x1B, label: 'I' },
        { code: 0x1C, label: 'O' },
        { code: 0x1D, label: 'P' },
        { code: 0x2F, label: '[{' },
        { code: 0x30, label: ']}' },
        { code: 0x31, label: '\\|', class: 'w-1-5' },
        { code: 0x4E, label: 'PgDn' }
    ],
    // Row 4
    [
        { code: 0x39, label: 'Caps', class: 'w-1-75' },
        { code: 0x04, label: 'A' },
        { code: 0x05, label: 'B' },
        { code: 0x06, label: 'C' },
        { code: 0x07, label: 'D' },
        { code: 0x08, label: 'E' },
        { code: 0x09, label: 'F' },
        { code: 0x0A, label: 'G' },
        { code: 0x0B, label: 'H' },
        { code: 0x0C, label: 'I' },
        { code: 0x0D, label: 'J' },
        { code: 0x0E, label: 'K' },
        { code: 0x0F, label: 'L' },
        { code: 0x33, label: ';:' },
        { code: 0x34, label: '\'"' },
        { code: 0x28, label: 'Enter', class: 'w-2-25' },
        { code: 0x4D, label: 'End' }
    ],
    // Row 5
    [
        { code: 0xE1, label: 'Shift', class: 'w-2-25' }, // Left Shift
        { code: 0x1A, label: 'Z' },
        { code: 0x1B, label: 'X' },
        { code: 0x1C, label: 'C' },
        { code: 0x1D, label: 'V' },
        { code: 0x1E, label: 'B' },
        { code: 0x1F, label: 'N' },
        { code: 0x20, label: 'M' },
        { code: 0x36, label: ',<' },
        { code: 0x37, label: '.>' },
        { code: 0x38, label: '/?' },
        { code: 0xE5, label: 'Shift', class: 'w-1-75' }, // Right Shift
        { code: 0x52, label: '▲' }
    ],
    // Row 6
    [
        { code: 0xE0, label: 'Ctrl', class: 'w-1-25' },
        { code: 0xE3, label: 'Win', class: 'w-1-25' },
        { code: 0xE2, label: 'Alt', class: 'w-1-25' },
        { code: 0x2C, label: 'Space', class: 'w-6-25' },
        { code: 0xE6, label: 'Alt', class: 'w-1-25' },
        { code: 0x00, label: 'Fn' },
        { code: 0xE4, label: 'Ctrl' },
        { code: 0x50, label: '◀' },
        { code: 0x51, label: '▼' },
        { code: 0x53, label: '▶' }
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
        statusDisconnected: "Отключено",
        statusConnected: "Подключено: AULA F75",
        connectBtn: "Подключить клавиатуру",
        disconnectBtn: "Отключить",
        readBtn: "Считать раскладку",
        uploadBtn: "Записать в Aula",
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
        btnUnderstood: "Понятно"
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
        btnUnderstood: "Understood"
    }
};

let currentLang = 'ru';
let activeDevice = null;
let selectedKeyIndex = null; // format: "row-col"
let activeConfig = {}; // Stores key mappings dynamically
let isListening = false;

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
                spacer.className = 'keycap-spacer';
                spacer.style.width = key.width;
                rowEl.appendChild(spacer);
            } else if (key.type === 'knob') {
                const knob = document.createElement('div');
                knob.className = 'knob-cap';
                knob.id = `key-${rIdx}-${kIdx}`;
                knob.title = key.label;
                knob.innerHTML = '<div class="knob-dot"></div>';
                knob.addEventListener('click', () => selectKey(rIdx, kIdx));
                rowEl.appendChild(knob);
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
    document.getElementById('active-key-title').textContent = keyInfo.label;
    
    // Enable config panel
    const panel = document.getElementById('config-panel');
    panel.style.pointerEvents = 'auto';
    panel.style.opacity = '1';

    // Load current mapping if exists
    loadKeyMapping(row, col);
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
captureBox.addEventListener('click', () => {
    isListening = true;
    captureBox.classList.add('listening');
    document.getElementById('key-capture-value').textContent = '...';
    document.getElementById('key-capture-status').textContent = TRANSLATIONS[currentLang].pressKeys;
});

window.addEventListener('keydown', (e) => {
    if (!isListening || selectedKeyIndex === null) return;
    e.preventDefault();

    const mappedCode = window.KeyboardCodes.BROWSER_CODE_MAP[e.code] || 0;
    let modifiers = 0;
    if (e.ctrlKey) modifiers |= 0x01;
    if (e.shiftKey) modifiers |= 0x02;
    if (e.altKey) modifiers |= 0x04;
    if (e.metaKey) modifiers |= 0x08;

    saveKeyMapping(mappedCode, modifiers, 'keyboard');
    
    isListening = false;
    captureBox.classList.remove('listening');
    updateCaptureBoxDisplay(mappedCode, modifiers);
});

function saveKeyMapping(code, modifiers, type) {
    if (selectedKeyIndex === null) return;
    activeConfig[selectedKeyIndex] = { code, modifiers, type };
    logMsg(`Saved key mapping: code=${code.toString(16)}, mods=${modifiers.toString(16)}, type=${type}`, 'info');
}

function loadKeyMapping(row, col) {
    const map = activeConfig[`${row}-${col}`];
    if (map) {
        if (map.type === 'keyboard') {
            updateCaptureBoxDisplay(map.code, map.modifiers);
        }
    } else {
        document.getElementById('key-capture-value').textContent = 'Press Key';
        document.getElementById('key-capture-status').textContent = TRANSLATIONS[currentLang].clickCapture;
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
            activeDevice = devices[0];
            await activeDevice.open();
            updateConnectionStatus(true);
            logMsg(TRANSLATIONS[currentLang].logDeviceConnected, 'success');
        }
    } catch (e) {
        logMsg(`Error connecting: ${e.message}`, 'error');
    }
});

function updateConnectionStatus(isConnected) {
    const indicator = document.getElementById('status-indicator');
    const text = document.getElementById('status-text');
    const btn = document.getElementById('btn-connect');
    const uploadBtn = document.getElementById('btn-upload');

    if (isConnected) {
        indicator.className = 'status-indicator connected';
        text.textContent = TRANSLATIONS[currentLang].statusConnected;
        btn.textContent = TRANSLATIONS[currentLang].disconnectBtn;
        uploadBtn.disabled = false;
    } else {
        indicator.className = 'status-indicator disconnected';
        text.textContent = TRANSLATIONS[currentLang].statusDisconnected;
        btn.textContent = TRANSLATIONS[currentLang].connectBtn;
        uploadBtn.disabled = true;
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

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderKeyboard();
    logMsg(TRANSLATIONS[currentLang].logSystemStarted, 'info');
});
