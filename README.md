# HUNTER — AI & SQLite edition

Учебная версия сайта HUNTER на основе исходного hunter-site. Изменения находятся в отдельной ветке ai-sqlite-edition.

## Что добавлено

- Новый первый экран и сохранённый демонстрационный каталог.
- Объяснение экспертных правил, статистики и оценки 0–100. Нейросети и LLM в монитор не добавлены.
- Интерактивная демонстрация порога цены и safety floor.
- Схема четырёх таблиц SQLite из storage/database.py: listings, price_history, alert_history, scan_runs.
- Адаптация для мобильного экрана.

Каталог содержит вымышленные предложения. Данные работающего монитора и SQLite к сайту не подключены. В репозитории нет секретов и реальной базы.

Исходный сайт: https://hakote2000-sys.github.io/hunter-site/
Новая версия: https://hunter-ai-sqlite-avve.garden-slug-6986.chatgpt.site (доступ владельца через Sites).

Проверка: node --check dist/app.js; node --check dist/edition.js. Браузер: фильтрация, диапазон цены, ширина 390 px.
