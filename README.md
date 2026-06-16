# ⌨️ AULA F75 Web Configurator

[English](#english) | [Русский](#русский)

---

## English

A modern, glassmorphic WebHID configurator designed specifically for the popular **AULA F75** mechanical keyboard. This tool provides a fully functional, open-source, web-based key remapping and LED configuration client.

👉 **Live Demo**: [https://darkassassinua.github.io/Aula-F75-Web-Driver/](https://darkassassinua.github.io/Aula-F75-Web-Driver/)

> [!NOTE]
> This configurator is fully operational! You can configure standard key mappings, media controls, mouse actions, and full RGB backlighting directly from your Chrome, Edge, or Opera browser.

### 🚀 Running Locally
1. Run the local development server:
   ```bash
   python serve.py
   ```
2. Open `http://localhost:8000` in your Google Chrome, MS Edge, or Opera browser.

### 🔧 Sniffing & Protocol Analysis
To check details of the decoded protocol and HID packets:
* Read the [walkthrough.md](docs/walkthrough.md) file inside the repository for reverse-engineering notes.
* Use the **"Send Hex Report..."** button in the configurator to send raw USB packets.

---

## Русский

Современный веб-конфигуратор на базе WebHID для популярной механической клавиатуры **AULA F75**. Инструмент предоставляет удобный браузерный интерфейс для переназначения клавиш и управления подсветкой без необходимости установки официального ПО.

👉 **Запуск онлайн**: [https://darkassassinua.github.io/Aula-F75-Web-Driver/](https://darkassassinua.github.io/Aula-F75-Web-Driver/)

> [!NOTE]
> Конфигуратор полностью функционален! Вы можете настраивать переназначение стандартных клавиш, мультимедиа функции, действия мыши и полноценную RGB-подсветку прямо из браузера Google Chrome, Microsoft Edge или Opera.

### 🚀 Локальный запуск
1. Запустите локальный сервер:
   ```bash
   python serve.py
   ```
2. Откройте страницу `http://localhost:8000` в браузере Google Chrome, MS Edge или Opera.

### 🔧 Исследование протокола
Для ознакомления с деталями расшифрованного протокола и HID-пакетов:
* Прочитайте файл [walkthrough.md](docs/walkthrough.md) в репозитории.
* Воспользуйтесь кнопкой **«Send Hex Report...»** в веб-интерфейсе для отправки RAW-пакетов.
