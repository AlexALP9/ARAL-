# ARAL — утверждённая сборка

Монобрендовый сайт ARAL: каталог продукции, розничные точки продаж и оптовые заявки.

## Начало работы

**Рабочая ветка: `aral-approved`.** Не использовать `main` или старые снимки вместо согласованной версии.

Для разработчика и любого ИИ-агента: даже если запрос звучит просто «изучи репозиторий» или «подготовься к работе», сначала прочитайте:

1. [AGENTS.md](AGENTS.md) — обязательные правила хранения, именования, изменения и публикации файлов.
2. [PROJECT_STATUS.md](PROJECT_STATUS.md) — существующий реестр задач, завершённые работы, ограничения и контрольные версии.

Сверьте HEAD с согласованным состоянием, не начинайте повторный аудит и не изменяйте файлы при запросе только на изучение. Если открыта не рабочая ветка, перейдите к чтению [aral-approved](https://github.com/AlexALP9/ARAL-/tree/aral-approved). Если доступ к инструкции или реестру отсутствует, сообщите об этом.

Запросы «Проанализируй ARAL», «Изучи ARAL», «Продолжим работу над ARAL» без конкретного задания означают восстановление контекста в режиме чтения, а не запуск задач из реестра. Кратко сообщите рабочую версию, текущий приоритет, существенные ограничения и готовность к заданию пользователя. В новом и старом чате используйте актуальные документы репозитория, а не устаревшие решения из переписки. При конкретном задании работайте только в его согласованном объёме. Текущий приоритет указан в PROJECT_STATUS.md; правила выбора задач — в AGENTS.md.

## Структура проекта

| Путь | Назначение |
| --- | --- |
| `site/` | Рабочее дерево сайта. Для публикации используйте только очищенную копию. |
| `templates/r12/` | Семь исходных HTML-шаблонов с прежней структурой путей. Не публиковать. |
| `site/pages/` | Внутренние страницы и прежний вход в каталог |
| `site/catalog/`, `site/products/` | Каталог, сравнение, 8 категорий SAE и 16 карточек |
| `site/index.php`, `site/{about,advantages,partners,where-to-buy,drivers}/index.php` | Главная и пять основных разделов |
| `tools/build-catalog.cjs`, `tools/site-pages.cjs` | Генератор SEO/GEO BASE 1.0 и подготовка шаблонов R12 |
| `site/media/` | Изображения продукции, главной и остальных страниц |
| `site/assets/` | Общие стили, скрипты и графика интерфейса |
| `site/current/catalog/` | Публичные товарные данные |
| `site/docs/` | Документы продукции и существующий отчёт миграции |
| `aral-b2b-private/` | Почтовый модуль и пример конфигурации, вне `site/` |

Рабочая локальная копия: `%USERPROFILE%/source/repos/ARAL/`. Внешние исходные и архивные материалы: `%USERPROFILE%/source/ARAL-materials/`. Подробные ограничения — в AGENTS.md.

## Локальный запуск

Главная открывается по адресу `/` через `site/index.php`. Для просмотра из корня репозитория запустите PHP 8.3, если порт 8014 свободен. Сначала подготовьте отдельную пустую папку `public_html/` вне Git. Скопируйте туда содержимое `site/` вместе с `.htaccess`, исключив `pages/b11-test.php`, `pages/b11-email-template.php` и `docs/ARAL_IMAGE_MIGRATION_BROWSER_TEST_REPORT.md`. PHP CLI не применяет .htaccess. Для проверки редиректов используйте Apache с mod_rewrite.

    php -S 127.0.0.1:8014 -t public_html

[Главная](http://127.0.0.1:8014/) · [О бренде](http://127.0.0.1:8014/about/) · [Интересное](http://127.0.0.1:8014/about/#interesting) · [Преимущества](http://127.0.0.1:8014/advantages/) · [Сотрудничество](http://127.0.0.1:8014/partners/) · [Где купить](http://127.0.0.1:8014/where-to-buy/) · [Для водителей](http://127.0.0.1:8014/drivers/)

[Каталог](http://127.0.0.1:8014/catalog/) · [Сравнение](http://127.0.0.1:8014/catalog/compare/) · [B11](http://127.0.0.1:8014/pages/ARAL-business-preview-B11.html)

B11 работает только для выбора товаров и связи по телефону. Ввод, отправка и POST отключены. Политика V1.2 доступна на /privacy/. До публикации подтвердить адрес по ЕГРЮЛ и проверить SSL.

### SEO/GEO BASE 1.0

| Категория | Карточки с постоянными адресами |
| --- | --- |
| [5W-30](http://127.0.0.1:8014/catalog/5w-30/) | [HighTronic F](http://127.0.0.1:8014/products/hightronic-f-5w-30/) · [HighTronic J](http://127.0.0.1:8014/products/hightronic-j-5w-30/) · [HighTronic R](http://127.0.0.1:8014/products/hightronic-r-5w-30/) · [SuperTronic K](http://127.0.0.1:8014/products/supertronic-k-5w-30/) |
| [5W-40](http://127.0.0.1:8014/catalog/5w-40/) | [HighTronic](http://127.0.0.1:8014/products/hightronic-5w-40/) · [HighTronic M](http://127.0.0.1:8014/products/hightronic-m-5w-40/) |
| [0W-20](http://127.0.0.1:8014/catalog/0w-20/) | [SuperTronic Longlife IV FE](http://127.0.0.1:8014/products/supertronic-longlife-iv-fe-0w-20/) |
| [0W-30](http://127.0.0.1:8014/catalog/0w-30/) | [SuperTronic E](http://127.0.0.1:8014/products/supertronic-e-0w-30/) · [SuperTronic Longlife III](http://127.0.0.1:8014/products/supertronic-longlife-iii-0w-30/) |
| [0W-40](http://127.0.0.1:8014/catalog/0w-40/) | [SuperTronic G](http://127.0.0.1:8014/products/supertronic-g-0w-40/) |
| [5W-20](http://127.0.0.1:8014/catalog/5w-20/) | [EcoTronic F](http://127.0.0.1:8014/products/ecotronic-f-5w-20/) |
| [10W-40](http://127.0.0.1:8014/catalog/10w-40/) | [BlueTronic II](http://127.0.0.1:8014/products/bluetronic-ii-10w-40/) · [MegaTurboral](http://127.0.0.1:8014/products/megaturboral-10w-40/) · [MegaTurboral LA](http://127.0.0.1:8014/products/megaturboral-la-10w-40/) · [ExtraTurboral SAE](http://127.0.0.1:8014/products/extraturboral-10w-40/) |
| [15W-40](http://127.0.0.1:8014/catalog/15w-40/) | [Turboral (Plus)](http://127.0.0.1:8014/products/turboral-plus-15w-40/) |

Всего 32 постоянных маршрута. У 28 нет запрета индексации, включая 0W-20 с памяткой по выбору и артикулами ARAL-012. У 0W-40, 5W-20, 15W-40 и сравнения остаётся `noindex`. «Интересное» — раздел страницы бренда. B11 сохраняет прежний адрес и учитывается отдельно.

Шесть старых HTML-адресов перенаправляются через 301 с сохранением параметров и обычных якорей. В `site/pages/products-employer-feedback-r12-preview.html` остаётся только переходник для #/product/ARAL-001 и #/compare. При изменении productPaths синхронизируйте карту переходника.

### Сборка и проверка

Готовые страницы можно смотреть без Node.js. Чтобы проверить их воспроизводимость без записи, из корня репозитория выполните

    node tools/build-catalog.cjs --check

Ожидаемый вывод — `Routes: 32 Differences: 0`. При согласованных правках редактируйте исходные шаблоны R12 и общие компоненты, включая [каталог](site/assets/aral-catalog.js), [шаблон главной](templates/r12/design/hero/prototypes/hero-4s-k-views/ARAL_home_links_preview.html) и [обработку основных разделов](tools/site-pages.cjs). Сгенерированные `index.php` обновляет `node tools/build-catalog.cjs`. После генерации повторите проверку и просмотрите diff.

[Статус и отложенные задачи](PROJECT_STATUS.md#base-10).

[Отчёт о миграции изображений](site/docs/ARAL_IMAGE_MIGRATION_BROWSER_TEST_REPORT.md).

### Проверка шаблонов

Для tools/aral-preview-preflight.py указывайте исходный репозиторий с --git-repo, полный ZIP репозитория либо каталог site/ рядом с templates/. В режиме интеграции для ZIP и каталога передайте --templates-tree со значением git rev-parse HEAD:templates/r12 той же версии, что и --tree для site/. Параметр --integration-page принимает прежний относительный путь внутри templates/r12/. B11 читается из site/pages/. Проверка исходных шаблонов не заменяет проверку PHP-маршрутов. При переносе самого проекта сохраняйте оригинальные байты шаблонов.
