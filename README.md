# Build Log Test Web

Фронтенд для тестового задания "Журнал работ на строительном объекте".

## Стек

- React + TypeScript
- Vite
- React Router
- TanStack Query
- React Hook Form + Zod
- Axios
- date-fns
- Vitest

## Запуск

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Команды

```bash
pnpm build
pnpm test:run
```

## CI/CD

В репозитории добавлен workflow [deploy-production.yml](/Users/yakov/study/build-log-test-web/.github/workflows/deploy-production.yml:1), который:

- запускается при пуше в ветку `production`
- ставит зависимости
- прогоняет тесты
- собирает `dist`
- загружает статику на сервер по `ssh` + `rsync`

Для настройки в GitHub нужны secrets:

- `FRONTEND_SSH_PRIVATE_KEY`
- `FRONTEND_HOST`
- `FRONTEND_PORT`
- `FRONTEND_USER`

И variables:

- `FRONTEND_DEPLOY_PATH`
  Пример: `/var/www/build-log-test-web/current`
- `VITE_API_BASE_URL`
  Пример: `/api` если на сервере фронт и api живут за одним доменом и nginx проксирует backend

## Допущения по backend

- базовый URL по умолчанию: `/api`
- в dev Vite проксирует `/api` на `VITE_API_PROXY_TARGET` или `http://localhost:3000`
- фильтры списка отправляются как `dateFrom`, `dateTo`, `sortOrder`
- `workDate` в `POST/PATCH` отправляется как ISO строка вида `YYYY-MM-DDT00:00:00.000Z`
- `volume` хранится и отправляется строкой, запятая нормализуется в точку

Если backend использует другие query params или формат даты, это меняется локально в `src/entities/work-log-entry/api/queries.ts` и `src/shared/lib/date/date.ts`.
