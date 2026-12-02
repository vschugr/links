# Библиотека Dynamo

Статический сайт на Astro и TypeScript. Страницы собираются в HTML, CSS и JavaScript; сервер, база данных и аккаунты не используются. Исходные статьи лежат отдельно от компонентов в Markdown-файлах.

## Локальный запуск

Для разработки рекомендуется Node.js 24 — эта же основная версия настроена в GitHub Actions и указана в `.nvmrc`. Astro требует Node.js 22.23.4 или новее.

Если установлен `nvm` или `fnm`, переключитесь на Node.js 24 — это значение закреплено в `.nvmrc`. Без менеджера версий установите Node.js 24; проверка `node --version` должна показать `v24.x`.

```powershell
cd dynamo-library
npm install
npm run dev
```

Astro покажет локальный адрес в терминале. Чтобы получить статическую сборку:

```powershell
npm run build
npm run preview
```

Готовый сайт появится в `dist/`.

## Добавить статью

1. Создайте `src/content/articles/<slug>.md`.
2. Добавьте YAML-метаданные в начале файла. Обязательные поля и их формат описаны в [`METADATA_SCHEMA.md`](./METADATA_SCHEMA.md).
3. Скопируйте изображения, GIF и скачиваемые файлы в `public/media/`. В `attachments[].url` укажите путь от `public/`, например `media/example/script.zip`.
4. В Markdown ссылайтесь на файлы из страницы статьи относительным путём. Для маршрута `/articles/<slug>/` путь к `public/media/file.gif` будет `../../media/file.gif`.
5. Запустите `npm run build`. Astro проверит метаданные по схеме в `src/content.config.ts`; при ошибке сборка завершится сообщением о неверном поле.

Уникальный `slug` задаёт адрес `/articles/<slug>/`. Исходный язык каждой статьи задаётся полем `language` (`en` или `ru`). Содержимое статьи сохраняйте в исходном языке.

## Адрес сайта и базовый путь

На GitHub Actions адрес и путь по умолчанию определяются из `GITHUB_REPOSITORY`: для репозитория вида `owner/repo` сайт собирается для `https://owner.github.io/repo/`, а репозиторий `owner/owner.github.io` использует корень `/`.

Значения можно переопределить переменными окружения:

- `SITE_URL` — полный origin, например `https://example.com`.
- `BASE_PATH` — путь сайта, например `/repo`; у собственного домена обычно `/`.

Для локальной сборки PowerShell:

```powershell
$env:SITE_URL = "https://example.com"
$env:BASE_PATH = "/"
npm run build
```

## GitHub Pages

Workflow находится в [`../.github/workflows/deploy-dynamo-library.yml`](../.github/workflows/deploy-dynamo-library.yml). Он собирает `dynamo-library/` и публикует артефакт при изменениях в `main`; доступен и ручной запуск через GitHub Actions. Workflow уже подготовлен, но сайт не публиковался и настройки GitHub не менялись.

Для первого запуска в настройках репозитория GitHub Pages нужно выбрать источник **GitHub Actions**. Для собственного домена задайте переменные репозитория `SITE_URL` и `BASE_PATH`; GitHub Pages также требует DNS и файл `public/CNAME`. Сборка для другого статического хостинга — `npm run build`, каталог публикации — `dist/`.

## Материалы миграции

- [`MIGRATION_REPORT.md`](./MIGRATION_REPORT.md) — перенесённые страницы, ссылки, вложения и открытые вопросы.
- [`METADATA_SCHEMA.md`](./METADATA_SCHEMA.md) — схема Markdown-метаданных и правила проверки.

ZIP-файлы исходного экспорта оставлены в корне проекта без изменений и исключены из Git через `.gitignore`.
