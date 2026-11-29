# Инструкции для frontend

Перед изменением кода приложения прочитай и соблюдай
[`правила разработки по Simple Architecture`](../docs/simple-architecture.md).

Frontend-код находится в этой папке: исходники — в `src/`. Команды `npm` запускай из `web/`.

После изменения TS, TSX или CSS форматируй изменённые файлы локальным Prettier: `npm exec -- prettier --write <файлы>`. Для форматирования используй Prettier вместо `eslint --fix`. Затем запускай `npm run lint`.

Подробные правила структуры компонентов, Presenter, Tasks, типов, CSS Modules и
форматирования находятся в [`docs/simple-architecture.md`](../docs/simple-architecture.md).
