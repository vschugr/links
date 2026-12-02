# Единый статический сайт

Сайт-визитка и библиотека Dynamo публикуются одной статической сборкой Astro. Исходники визитки остаются в корне репозитория, статьи библиотеки — в `dynamo-library/src/content/articles/`.

Вступительный абзац каталога Dynamo редактируется в поле `intro` файла [library-copy.ts](./dynamo-library/src/data/library-copy.ts). Поле `metaDescription` задаёт описание страницы для поисковиков. Чтобы видеть правки при сохранении, запустите `npm run dev` из `dynamo-library/` и откройте `/dynamo/` на адресе Astro. Файлы в `dist/` создаются заново при сборке.

Адреса `/profile/`, `/hytte/` и `/impressum/` сохранены без изменений для совместимости с QR-кодами. Библиотека открывается по `/dynamo/`, статьи — по `/dynamo/articles/<slug>/`. Локальный запуск, добавление статей и подготовка GitHub Pages описаны в [`dynamo-library/README.md`](./dynamo-library/README.md).
