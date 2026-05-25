# DEV PLAN FOR CODEX

## Проект
Фронтенд для тестового задания "Журнал работ на строительном объекте".

Контекст:
- backend уже реализован на NestJS + TypeScript + PostgreSQL + Prisma
- frontend реализуется отдельно на React + TypeScript
- взаимодействие с backend идет по REST API
- продуктовый сценарий: internal tool для прораба, который ведет журнал выполненных работ по дням

Главная цель:
- быстро и аккуратно реализовать понятный CRUD-интерфейс без лишнего усложнения архитектуры

---

## 1. Product Scope

### Основной пользовательский сценарий
Пользователь:
- открывает журнал работ
- видит список записей
- фильтрует записи по дате
- сортирует записи по дате
- создает новую запись
- редактирует существующую запись
- удаляет запись с подтверждением

### Что уже доступно на backend
- `GET /api/work-types`
- `GET /api/measurement-units`
- `GET /api/work-log-entries`
- `GET /api/work-log-entries/:id`
- `POST /api/work-log-entries`
- `PATCH /api/work-log-entries/:id`
- `DELETE /api/work-log-entries/:id`

Особенности контракта:
- в БД и API используются числовые `id`
- `workDate` приходит как ISO datetime
- `volume` приходит строкой
- есть фильтрация по дате
- есть сортировка по дате

---

## 2. Engineering Goals

Codex должен реализовывать фронтенд с такими приоритетами:

1. Закрыть все основные CRUD-сценарии.
2. Сделать интерфейс понятным для internal tool.
3. Не добавлять избыточную архитектуру.
4. Держать типы и API-контракт прозрачными.
5. Аккуратно обработать даты, loading, errors и empty states.

---

## 3. Non-Goals

Не нужно делать в MVP:
- сложную дизайн-систему
- Redux или тяжелый глобальный state
- SSR / Next.js
- сложную таблицу с виртуализацией
- роли, авторизацию, аудит
- оптимистические обновления
- offline-first
- продвинутую аналитику

---

## 4. Recommended Frontend Stack

### Основной стек
- `Vite`
- `React`
- `TypeScript`
- `React Router`
- `TanStack Query`
- `React Hook Form`
- `Zod`
- `Axios`
- `date-fns`
- `CSS Modules` или `SCSS Modules`
- `Vitest` + `React Testing Library`

### Почему именно так

#### `Vite`
- быстрый старт
- минимум boilerplate
- подходит для тестового задания

#### `TanStack Query`
- хорошо закрывает server state
- удобно работает со списком, детальной записью и CRUD-мутаторами
- дает loading/error/caching/invalidation без ручной инфраструктуры

#### `React Hook Form`
- простая и быстрая работа с формами
- минимум лишних re-render
- хорошо подходит для create/edit формы одной сущности

#### `Zod`
- единая схема валидации
- удобная интеграция с RHF
- помогает явно описать правила для `volume`, `workerName`, `workDate`

#### `Axios`
- удобно держать единый API client
- просто централизовать обработку ошибок

#### `date-fns`
- хватает для форматирования и преобразований дат
- не нужен тяжелый date framework

#### `CSS Modules` / `SCSS Modules`
- достаточно для аккуратного internal tool UI
- не перегружает решение

### Что не использовать без явной причины
- `Redux`
- `MobX`
- `Zustand`
- тяжелые UI kits только ради пары форм и таблицы

Исключение:
если сроки совсем жесткие, можно взять минимальный UI kit, но в тестовом лучше показать понятную ручную структуру.

---

## 5. MVP Scope

### Обязательно входит в MVP
- список записей журнала
- фильтр по дате
- сортировка по дате
- создание записи
- редактирование записи
- удаление записи с подтверждением
- загрузка справочников видов работ и единиц измерения
- loading states
- error states
- empty states
- адаптивность на базовом уровне

### Можно оставить на улучшения
- toast notifications
- URL-sync всех фильтров
- mobile cards вместо scrollable table
- optimistic updates
- unsaved changes guard
- расширенные тесты
- поиск по имени работника

---

## 6. UX Direction

UI должен быть:
- спокойным
- аккуратным
- утилитарным
- desktop-first
- без визуального шума

### Основные принципы
- один основной экран со списком
- отдельная форма для create/edit
- явные кнопки действий
- минимальное количество модалок
- не прятать важные действия

### Рекомендуемая структура интерфейса

На экране списка:
- заголовок страницы
- кнопка `Добавить запись`
- панель фильтров
- таблица записей
- состояния loading / error / empty

На экране формы:
- заголовок `Создание записи` или `Редактирование записи`
- вертикальная форма
- действия `Сохранить` и `Отмена`

---

## 7. App Routes

Минимальный набор роутов:

- `/`
  - redirect на `/work-log`

- `/work-log`
  - список записей

- `/work-log/new`
  - создание записи

- `/work-log/:id/edit`
  - редактирование записи

- `*`
  - not found или redirect

Почему так:
- проще реализация
- понятная навигация
- меньше edge cases, чем при modal-routing

---

## 8. Project Structure

Рекомендуемая структура:

```text
src/
  app/
    providers/
      query-client.ts
      router.tsx
    styles/
      globals.css
      variables.css

  pages/
    work-log-list/
      ui/
        work-log-list-page.tsx
    work-log-form/
      ui/
        work-log-create-page.tsx
        work-log-edit-page.tsx

  widgets/
    work-log-table/
      ui/
        work-log-table.tsx
        work-log-row.tsx
    work-log-filters/
      ui/
        work-log-filters.tsx
    work-log-form/
      ui/
        work-log-form.tsx
    confirm-delete/
      ui/
        confirm-delete-dialog.tsx

  entities/
    work-log-entry/
      api/
        queries.ts
        mutations.ts
      model/
        types.ts
        mappers.ts
        validation.ts
    work-type/
      api/
        queries.ts
      model/
        types.ts
    measurement-unit/
      api/
        queries.ts
      model/
        types.ts

  shared/
    api/
      client.ts
      error.ts
    lib/
      date/
      format/
    ui/
      button/
      input/
      select/
      spinner/
      empty-state/
      error-state/
      table/
      page/
    config/
      env.ts

  main.tsx
```

### Упрощение допустимо
Если Codex увидит, что проект совсем маленький, можно упростить структуру до:
- `pages`
- `components`
- `api`
- `types`
- `utils`

Но не надо смешивать API, формы и page-level orchestration в одном файле.

---

## 9. Domain Model and TypeScript Plan

### API DTO types
Нужно явно описать:

- `WorkTypeDto`
- `MeasurementUnitDto`
- `WorkLogEntryDto`

Пример полей:

```ts
type WorkTypeDto = {
  id: number
  name: string
}

type MeasurementUnitDto = {
  id: number
  name: string
  symbol: string
}

type WorkLogEntryDto = {
  id: number
  workDate: string
  workTypeId: number
  measurementUnitId: number
  volume: string
  workerName: string
  createdAt: string
  updatedAt: string
  workType: WorkTypeDto
  measurementUnit: MeasurementUnitDto
}
```

### Form types
Для формы нужен отдельный тип:

```ts
type WorkLogEntryFormValues = {
  workDate: string
  workTypeId: number
  measurementUnitId: number
  volume: string
  workerName: string
}
```

### Ключевые правила по типам
- `id` всегда `number`
- `volume` во frontend-форме тоже хранить как `string`
- `workDate` в форме хранить как `YYYY-MM-DD`
- `workDate` из API не использовать напрямую в `input[type="date"]`

### Нужны mapper functions
- `mapEntryDtoToFormValues`
- `mapFormValuesToCreatePayload`
- `mapFormValuesToUpdatePayload`
- `formatWorkDateForDisplay`

---

## 10. Date Handling Rules

Это критичная часть задачи.

### Исходные данные
Backend возвращает дату в виде ISO datetime, например:

```json
"workDate": "2026-05-25T00:00:00.000Z"
```

### Риски
- при прямом парсинге в local timezone дата может сместиться
- `input[type="date"]` ожидает `YYYY-MM-DD`
- список должен показывать именно календарную дату, а не timestamp

### Правила реализации
- воспринимать `workDate` как календарную дату
- на UI показывать только дату без времени
- для формы преобразовывать ISO в `YYYY-MM-DD`
- на submit использовать единый helper для сборки payload

### Для Codex
Перед реализацией create/update обязательно проверить:
- какой формат `workDate` backend принимает в `POST/PATCH`
- можно ли отправлять `YYYY-MM-DD` напрямую
- если backend требует ISO, формировать его единообразно через helper

Нельзя разбрасывать date-conversion логику по компонентам.

---

## 11. Volume Handling Rules

`volume` приходит строкой и должен остаться под контролем.

### Правила
- в форме хранить `volume` как строку
- валидировать как числовое значение
- не принудительно переводить в `number`, если это не требует backend
- если допускаются дробные значения, нормализовать разделитель

### Нужно уточнить на backend
- разрешены ли дробные значения
- ожидается ли только точка как десятичный разделитель

### Базовое решение для MVP
- считать, что `volume` обязательно
- принимать положительное число
- при submit нормализовать запятую в точку, если это допускается контрактом

---

## 12. API Layer Plan

### Общий API client
Создать единый клиент:

- `baseURL` из `VITE_API_BASE_URL`
- timeout
- единая обработка ошибок

### Методы API
- `getWorkTypes()`
- `getMeasurementUnits()`
- `getWorkLogEntries(params)`
- `getWorkLogEntryById(id)`
- `createWorkLogEntry(payload)`
- `updateWorkLogEntry(id, payload)`
- `deleteWorkLogEntry(id)`

### Query keys
- `['work-types']`
- `['measurement-units']`
- `['work-log-entries', filters]`
- `['work-log-entry', id]`

### Invalidation strategy
- after create -> invalidate `work-log-entries`
- after update -> invalidate `work-log-entries` and `work-log-entry`
- after delete -> invalidate `work-log-entries`

### Error normalization
Нужен единый формат ошибки:

```ts
type AppError = {
  message: string
  status?: number
}
```

---

## 13. State Management Plan

### Server state
Через `TanStack Query`:
- список записей
- детальная запись
- виды работ
- единицы измерения

### Local UI state
Через `useState` и при необходимости `useSearchParams`:
- фильтры
- сортировка
- состояние confirm dialog
- локальные UI-флаги

### Form state
Через `React Hook Form`:
- значения полей
- ошибки валидации
- submit state
- dirty state

### Не делать
- не добавлять глобальный store без необходимости

---

## 14. Screens and Component Architecture

### 14.1. Work Log List Page

Ответственность:
- собрать фильтры
- загрузить список
- показать таблицу
- показать переход на создание
- инициировать редактирование и удаление

Состав:
- page header
- filters block
- table block
- empty/error/loading states

### 14.2. Work Log Form Page

Одна переиспользуемая форма для:
- create
- edit

Page-level логика:
- загрузить справочники
- при edit загрузить запись
- подготовить initial values
- обработать submit

### 14.3. Confirm Delete Dialog

Ответственность:
- спросить подтверждение
- кратко показать, что удаляется
- запустить delete mutation

---

## 15. List/Table Plan

### Колонки таблицы
- дата
- вид работ
- объем
- единица измерения
- работник
- действия

### Правила отображения
- дата в человекочитаемом формате, например `25.05.2026`
- объем и единица отображаются рядом, например `24 шт`
- если есть `symbol`, показывать его
- если `symbol` отсутствует, fallback на `name`

### Поведение
- `Редактировать` -> переход на `/work-log/:id/edit`
- `Удалить` -> confirm dialog

### Sort UX
Для MVP сортировку лучше вынести в фильтр-панель:
- `Сначала новые`
- `Сначала старые`

Это проще, чем интерактивные sortable headers.

---

## 16. Filters and Sorting Plan

### Минимальный набор фильтров
- `dateFrom`
- `dateTo`
- `sortOrder`

### UX-правила
- фильтры можно применять кнопкой `Применить`
- должна быть кнопка `Сбросить`
- по умолчанию сортировка `desc`

### URL state
Предпочтительно хранить фильтры в query string:

```text
/work-log?dateFrom=2026-05-01&dateTo=2026-05-31&sortOrder=desc
```

Плюсы:
- refresh не сбрасывает контекст
- ссылку можно открыть повторно с теми же фильтрами

Если времени мало:
- сначала сделать локальный state
- потом при наличии времени вынести в URL

---

## 17. Create Flow Plan

### Поля формы
- `workDate`
- `workTypeId`
- `measurementUnitId`
- `volume`
- `workerName`

### Порядок реализации
1. Сделать UI формы.
2. Подключить RHF.
3. Подключить Zod validation.
4. Загрузить справочники.
5. Подключить create mutation.
6. После успеха вернуть пользователя на список.

### UX-детали
- `Сохранить` disabled во время submit
- `Отмена` возвращает на список
- ошибки валидации показывать под полями
- серверную ошибку показывать над формой

---

## 18. Edit Flow Plan

### Порядок реализации
1. Получить `id` из route params.
2. Загрузить запись.
3. Загрузить справочники.
4. Сконвертировать данные записи в form values.
5. Сделать `reset()` формы после загрузки данных.
6. Подключить update mutation.

### Обязательные edge cases
- не найден `id`
- запись не существует
- ошибка загрузки
- справочники загрузились позже записи

### После сохранения
- переход обратно на список
- обновление списка через invalidation

---

## 19. Delete Flow Plan

### Поведение
1. Пользователь нажимает `Удалить`.
2. Открывается confirm dialog.
3. Диалог показывает краткую информацию о записи.
4. Подтверждение вызывает `DELETE`.
5. После успеха список обновляется.

### Что показать в подтверждении
- дату
- вид работ
- работника

### UX-правила
- destructive action визуально выделить
- во время удаления блокировать кнопки
- по ошибке удаления не закрывать диалог автоматически

---

## 20. Validation Plan

### Обязательные правила

#### `workDate`
- обязательное поле
- валидная дата

#### `workTypeId`
- обязательно

#### `measurementUnitId`
- обязательно

#### `volume`
- обязательно
- должно быть положительным числом
- не должно быть нулем

#### `workerName`
- обязательно
- trim
- минимальная длина, например 2 символа

### Формулировки ошибок
Сообщения должны быть короткими и понятными:
- `Укажите дату`
- `Выберите вид работ`
- `Выберите единицу измерения`
- `Введите объем`
- `Введите корректный объем`
- `Введите ФИО работника`

---

## 21. Loading, Error and Empty States

### Для списка

#### Loading
- skeleton rows или spinner

#### Error
- понятное сообщение
- кнопка `Повторить`

#### Empty
- текст `Записей пока нет`
- кнопка `Добавить запись`

#### Empty after filters
- текст `По выбранным параметрам записи не найдены`
- кнопка `Сбросить фильтры`

### Для формы

#### Loading
- блок формы не показывать до готовности данных

#### Error
- отдельное сообщение об ошибке загрузки или сохранения

---

## 22. Responsive Plan

### Приоритет
Desktop-first, но интерфейс должен быть usable на mobile.

### MVP-решение
- список как таблица на desktop
- на узких экранах:
  - либо горизонтальный scroll
  - либо карточки

Рекомендуемый компромисс для тестового:
- сначала сделать scrollable table
- если остается время, перестроить mobile в cards

### Форма
- одна колонка
- нормальные вертикальные отступы
- кнопки не должны ломать layout

---

## 23. Testing Plan

Автотесты уместны, но без перегруза.

### Приоритет 1
Покрыть unit-тестами:
- date mappers
- form mappers
- validation schema

### Приоритет 2
Покрыть integration-тестами:
- рендер списка
- empty state
- submit формы

### Если времени мало
Допустимо ограничиться:
- тестами helper-функций
- smoke manual testing

---

## 24. Implementation Sequence

Ниже порядок, в котором Codex должен идти по задаче.

### Этап 1. Bootstrap
- создать проект на `Vite + React + TypeScript`
- подключить зависимости
- настроить роутер
- настроить `QueryClientProvider`
- настроить базовые стили

### Этап 2. API foundation
- описать DTO types
- создать `api/client.ts`
- реализовать API methods
- реализовать query hooks
- реализовать mutation hooks

### Этап 3. Shared helpers
- helpers для работы с датами
- helpers для mapper-функций
- validation schema

### Этап 4. List page
- собрать экран списка
- реализовать фильтры
- подключить таблицу
- добавить loading/error/empty states

### Этап 5. Create page
- собрать форму
- загрузить справочники
- реализовать create mutation
- после успеха вернуть на список

### Этап 6. Edit page
- загрузить запись по id
- подготовить initial values
- реализовать update mutation

### Этап 7. Delete flow
- добавить confirm dialog
- реализовать delete mutation
- обновить список после удаления

### Этап 8. Polish
- проверить адаптивность
- проверить UX-сценарии
- проверить тексты ошибок
- проверить форматирование даты и volume

### Этап 9. Testing and cleanup
- прогнать lint
- добавить базовые тесты
- подготовить README

---

## 25. Definition of Done

Задача считается завершенной, когда:

- приложение запускается локально
- список записей загружается с backend
- create работает
- edit работает
- delete работает
- фильтрация по дате работает
- сортировка по дате работает
- справочники подгружаются и используются в форме
- `workDate` корректно преобразуется для UI и submit
- `volume` корректно валидируется и отправляется строкой
- есть loading states
- есть error states
- есть empty states
- интерфейс usable на desktop и mobile
- структура проекта читаемая
- нет очевидных runtime-ошибок

---

## 26. Delivery Split: MVP vs Improvements

### MVP
- рабочий список
- рабочие фильтры
- рабочая сортировка
- create/edit/delete
- типы
- API layer
- форма и валидация
- states
- базовая адаптивность

### Post-MVP improvements
- toast notifications
- URL-sync фильтров, если не вошло в MVP
- карточки на mobile
- более богатое тестовое покрытие
- nicer UI polish

---

## 27. Questions to Resolve Early

Перед началом реализации Codex должен по возможности уточнить или проверить:

1. Какой точный формат query params у фильтрации по дате.
2. Как backend ожидает сортировку.
3. Какой формат `workDate` backend принимает в create/update.
4. Допускаются ли дробные значения в `volume`.

Если это нельзя быстро проверить, разумные временные допущения:
- сортировка по дате через `asc` / `desc`
- `workDate` отправляется в формате ISO
- `volume` допускает положительное число в строке

Эти допущения должны быть локализованы в API/helpers, а не размазаны по UI.

---

## 28. Final Guidance for Codex

### Что важно показать в тестовом
- аккуратную структуру
- здравый баланс между простотой и инженерной дисциплиной
- чистую работу с типами
- предсказуемую форму
- корректную работу с датами

### Чего избегать
- overengineering
- лишних абстракций
- глобального state без необходимости
- модалок вместо нормальных экранов create/edit
- смешивания API-логики и presentation в одном месте

### Практическое правило
Если есть выбор между:
- "чуть проще, но надежно и читаемо"
- "чуть эффектнее, но сложнее и хрупче"

для этого тестового выбирать первое.
