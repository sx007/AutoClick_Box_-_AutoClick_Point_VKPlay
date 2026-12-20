# Автокликер Боксов и Баллов канала VKPlay (AutoClick Box + AutoClick Point VKPlay)

Проект был перенесён из [https://openuserjs.org/scripts/sx007/Twitch_Drop_Auto_Claim](https://openuserjs.org/scripts/sx007/AutoClick_Box_+_AutoClick_Point_VKPlay)

<img src="https://i.imgur.com/3PgkBL9.gif" alt="Example 1" /> <img src="https://i.imgur.com/TBQUAeG.gif" alt="Example 2" />

| Описание (RU) | Description (EN) |
| --- | --- |
| - Автоматически нажимает кнопку принятия дропса (бокса) и баллов канала под чатом на платформе VKPlay. | - Automatically presses the drop (box) and points channel acceptance button under the chat on the VKPlay platform. |


***


| Инструкция (RU) | Instructions (EN) |
| --- | --- |
| - Заходим на канал, где включен VKPlay Бокс. | - We go to the channel where VKPlay Box is enabled. |
| - Запускаем трансляцию онлайн с отображением чата. | - We start the broadcast online with the chat display. |
| - Когда настанет время и появится уведомление VKPlay Бокс под чатом, скрипт автоматически нажмёт на иконку дропса (бокса). | - When the time comes and the VKPlay Box notification appears under the chat, the script will automatically click on the drop (box) icon. |


<details>
<summary>Установка в Tampermonkey</summary>

Способ 1: Прямая ссылка

[Прямая ссылка на скрипт](https://github.com/sx007/AutoClick_Box_-_AutoClick_Point_VKPlay/raw/refs/heads/main/AutoClick_Box_+_AutoClick_Point_VKPlay.user.js)

Способ 2: Импорт через панель управления
1. Нажмите на иконку Tampermonkey в браузере и выберите Панель управления.
2. Перейдите во вкладку Утилиты.
3. В блоке Импорт по URL вставьте ссылку на скрипт 
```
https://github.com/sx007/AutoClick_Box_-_AutoClick_Point_VKPlay/raw/refs/heads/main/AutoClick_Box_+_AutoClick_Point_VKPlay.user.js
```
и нажмите Установить.
4. Подтвердите установку на открывшейся странице.
</details>


***




# Список изменений:
__20-12-2026__ (версия 0.3.0)
- Переписан скрипт с нуля.

__16-02-2025__ (версия 0.2.2)
- Закрытие уведомления о получении бокса.

__27-11-2024__ (версия 0.2.1)
- Добавлен домен vkvideo.ru для срабатывания скрипта.

__26-07-2024__ (версия 0.2)
- Добавлен домен vkplay.ru для срабатывания скрипта.
- Добавлена функция автоклика баллов канала.
