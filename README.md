# ⌨️ AULA F75 Web Configurator

[English](#english) | [Русский](#русский)

---

## English

A modern, glassmorphic WebHID configurator designed specifically for the popular **AULA F75** mechanical keyboard. This tool aims to provide an open-source, web-based key remapping and LED configuration client.

> [!WARNING]
> This project is currently in the **reverse-engineering phase**. While the 75% interactive visualizer is fully functional, standard remapping commands require capturing and decoding the proprietary Sino Wealth / Sonix USB HID protocol. You can help by contributing USB traffic captures!

### 🔧 Sniffing & Reverse Engineering Guide
To decode the AULA F75 protocol and implement full key/LED configuration, follow these steps:
1. Connect the keyboard via wire (USB-C) or 2.4G receiver.
2. Launch **Wireshark** (with **USBPcap** installed).
3. Find your keyboard's USB port (look for VID `258a` or typical keyboard inputs).
4. Run official AULA configuration software and modify a setting (e.g. change F1 key mapping, change RGB effect).
5. Capture the output packet sent to the keyboard.
6. Use the **"Send Hex Report..."** button in this configurator to verify and replay custom reports!

### 🚀 Running Locally
1. Run the local development server:
   ```bash
   python serve.py
   ```
2. Open `http://localhost:8000` in your Google Chrome, MS Edge, or Opera browser.

---

## Русский

Современный веб-конфигуратор на базе WebHID для популярной механической клавиатуры **AULA F75**. Инструмент предоставляет удобный браузерный интерфейс для переназначения клавиш и управления подсветкой без необходимости установки официального ПО.

> [!WARNING]
> Проект находится на **стадии реверс-инжиниринга**. На данный момент полностью работает интерактивный 75%-визуализатор, но команды отправки конфига требуют декодирования закрытого протокола Sino Wealth / Sonix. Вы можете внести свой вклад, прислав дампы USB-трафика!

### 🔧 Руководство по реверс-инжинирингу
Для расшифровки протокола Aula F75 выполните следующие шаги:
1. Подключите клавиатуру по проводу или через 2.4G адаптер.
2. Запустите программу **Wireshark** (убедитесь, что установлен модуль **USBPcap**).
3. Найдите в списке USB-устройств вашу клавиатуру (VID `258a` или аналогичный).
4. В официальном софте Aula измените любую настройку (например, назначьте кнопку F1 как Mute).
5. Зафиксируйте в Wireshark отправленный на устройство пакет (HID Set Report).
6. Воспользуйтесь кнопкой **«Send Hex Report...»** в нашем веб-интерфейсе для проверки отклика клавиатуры!

### 🚀 Локальный запуск
1. Запустите локальный сервер:
   ```bash
   python serve.py
   ```
2. Откройте страницу `http://localhost:8000` в браузере Google Chrome, MS Edge или Opera.
