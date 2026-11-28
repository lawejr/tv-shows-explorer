# TV Shows Explorer Backend

Сервер получает поисковую выдачу из TVmaze, хранит её в памяти процесса пять
минут и возвращает уже отфильтрованную страницу результатов.

## Запуск

```bash
cd backend
npm install
npm run dev
```

По умолчанию сервер слушает `http://127.0.0.1:3001`.

| Переменная | Значение по умолчанию |
| --- | --- |
| `HOST` | `127.0.0.1` |
| `PORT` | `3001` |
| `LOGGING_ENABLED` | `false` |
| `CORS_ORIGIN` | Не задан |

Скопируйте `.env.example` в `.env` и измените значения при необходимости.

При `LOGGING_ENABLED=true` сервер записывает в консоль входящие запросы к
`/api`, исходящие запросы к TVmaze и ответы внешнего API. Логирование зависит
от интерфейса `Logger`; консольная реализация может быть заменена при создании
приложения или TVmaze-клиента.

Если frontend и backend размещены на разных origin, задайте `CORS_ORIGIN` как
origin frontend, например `https://app.example.com`. В разработке это не нужно:
Vite проксирует `/api` на backend.

## API и документация

- `GET /api/shows?q=office&genre=Comedy&page=1&pageSize=3`
- `GET /api/health`
- `GET /api/openapi.json`
- `GET /api/docs`

Генерация спецификации:

```bash
npm run docs:generate
```

## Проверки

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

Кеш хранится только в памяти одного процесса и очищается при его перезапуске.
Один и тот же поисковый запрос использует общую кешированную выдачу для разных
жанров и страниц.
