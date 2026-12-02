# Единый статический сайт

Сайт-визитка и библиотека Dynamo публикуются одной статической сборкой Astro. Исходники визитки остаются в корне репозитория, статьи библиотеки — в `dynamo-library/src/content/articles/`.

Адреса `/profile/`, `/hytte/` и `/impressum/` сохранены без изменений для совместимости с QR-кодами. Библиотека открывается по `/dynamo/`, статьи — по `/dynamo/articles/<slug>/`. Локальный запуск, добавление статей и подготовка GitHub Pages описаны в [`dynamo-library/README.md`](./dynamo-library/README.md).
