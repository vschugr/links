# Единый статический сайт и Projects

Astro и TypeScript собирают визитку и раздел Projects в обычные HTML, CSS и JavaScript-файлы. Сервер, база данных и аккаунты не используются. Материалы хранятся отдельно от компонентов в Markdown-файлах.

## Пути сайта

- `/` — главная страница-визитка.
- `/profile/`, `/hytte/`, `/impressum/` — прежние папки визитки; их адреса сохранены для QR-кодов.
- `/projects/` — каталог материалов.
- `/projects/articles/<slug>/` — отдельная статья.
- Старые пути `/dynamo/`, `/dynamo/articles/<slug>/` и `/articles/<slug>/` перенаправляют на новые адреса.

Редактируйте визитку в корневых `index.html`, `style.css`, `assets/`, `profile/`, `hytte/` и `impressum/`. При сохранении HTML, стилей или изображений `npm run dev` обновляет открытую вкладку. Astro создаёт копии стилей и изображений в `projects/public/` из корневых исходников.

## Локальный запуск

Используйте Node.js 24 или совместимую версию не ниже 22.23.4. Основная версия GitHub Actions — Node.js 24.

```powershell
cd projects
npm install
npm run dev
```

Astro покажет локальный адрес; по умолчанию это `http://127.0.0.1:4321/`. Визитка и Projects доступны на этом одном локальном хосте. Чтобы собрать сайт и проверить статический результат:

```powershell
npm run build
npm run preview
```

Полный сайт появится в `dist/`. Команда `npm run preview` показывает последнюю сборку. Для просмотра изменений при каждом сохранении используйте адрес, который напечатал `npm run dev`.

## Добавить статью

1. Создайте `src/content/articles/<slug>.md`.
2. Добавьте YAML-метаданные в начале файла. Обязательные поля и их форматы описаны в [`METADATA_SCHEMA.md`](./METADATA_SCHEMA.md).
3. Небольшие изображения, GIF и файлы для скачивания поместите в `public/media/`. В `attachments[].url` укажите путь от `public/`, например `media/example/script.zip`.
4. В Markdown используйте ссылку от страницы статьи до файла: маршрут `/projects/articles/<slug>/` ведёт к `public/media/file.gif` по пути `../../../media/file.gif`.
5. Запустите `npm run build`. Astro проверяет обязательные поля, типы, даты и slug по схеме в `src/content.config.ts`.

Уникальный `slug` создаёт адрес `/projects/articles/<slug>/`. Исходный язык каждой статьи задаёт поле `language` (`en` или `ru`); текст статьи сохраняйте на исходном языке.

## Адрес сайта и базовый путь

В GitHub Actions origin и путь сайта по умолчанию определяются из `GITHUB_REPOSITORY`: репозиторий `owner/repo` собирается для `https://owner.github.io/repo/`, а репозиторий `owner/owner.github.io` использует корень `/`.

Путь и домен можно задать переменными окружения:

- `SITE_URL` — origin сайта, например `https://example.com`.
- `BASE_PATH` — путь сайта, например `/repo`; для корневого домена используйте `/`.

Для локальной сборки PowerShell:

```powershell
$env:SITE_URL = "https://example.com"
$env:BASE_PATH = "/"
npm run build
```

Корневые ссылки визитки относительны, поэтому её папки остаются рабочими и при публикации в подпути GitHub Pages.

## GitHub Pages

Workflow [`../.github/workflows/deploy-projects.yml`](../.github/workflows/deploy-projects.yml) собирает единый сайт из `projects/`. Изменения статей и исходников визитки запускают одну сборку и публикацию Pages. Workflow подготовлен, сайт не публиковался, настройки GitHub не менялись.

Для первой публикации в настройках репозитория GitHub Pages выберите источник **GitHub Actions**. Для собственного домена настройте DNS и переменные `SITE_URL`, `BASE_PATH`; дополнительно настройте `CNAME` согласно требованиям GitHub Pages. Для другого статического хостинга выполните `npm run build` и опубликуйте `dist/`.

## Материалы миграции

- [`MIGRATION_REPORT.md`](./MIGRATION_REPORT.md) — перенесённые страницы, ссылки, вложения и открытые вопросы.
- [`METADATA_SCHEMA.md`](./METADATA_SCHEMA.md) — схема Markdown-метаданных и правила проверки.

ZIP-файлы исходного экспорта оставлены в корне без изменений и исключены из Git через `.gitignore`.
