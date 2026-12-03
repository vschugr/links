# Единый статический сайт

Сайт-визитка и раздел Projects публикуются одной статической сборкой Astro из папки `projects/`. Исходники визитки остаются в корне репозитория, материалы проектов — в `projects/src/content/articles/`.

Текст вступления Projects хранится в поле `intro` файла [project-copy.ts](./projects/src/data/project-copy.ts). Поле `metaDescription` задаёт описание страницы для поисковиков. Чтобы видеть правки при сохранении, запустите `npm run dev` из `projects/` и откройте `/projects/` на адресе Astro. Файлы в `dist/` создаются заново при сборке.

Адреса `/profile/`, `/hytte/` и `/impressum/` сохранены без изменений для совместимости с QR-кодами. Раздел Projects открывается по `/projects/`, материалы — по `/projects/articles/<slug>/`. Старые адреса `/dynamo/` перенаправляют на новые. Запуск и публикация описаны в [`projects/README.md`](./projects/README.md).
