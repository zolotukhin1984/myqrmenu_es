# myqrmenu_es

Испанские сайты для продвижения MyQRMenu. Один репозиторий, каждый сайт в своей папке `sites/*`.

| Папка | Сайт | Состояние |
| --- | --- | --- |
| `sites/carta-servida` | Продуктовый лендинг, рабочее имя Carta Servida | собран, закрыт от индексации |
| `sites/…` | Бесплатные инструменты для ресторатора | в плане |
| `sites/…` | Обзорник сервисов carta digital | в плане |

Один интент закреплён за одним сайтом. Прежде чем добавить страницу, проверьте, что её темы нет у соседа.

## Команды

Нужен Node 22.23.4 или новее.

```bash
npm install
npm run dev      # локальный сервер
npm run check    # типы
npm run build    # статика в sites/carta-servida/dist
npm test         # проверка собранного сайта, запускать после build
```

## Сменить имя или домен

Всё лежит в `sites/carta-servida/src/site.config.ts`: `brand`, `domain`, `utmSource`. Тест следит, чтобы имя и домен не появились в других файлах. Картинка `public/og.png` имени не содержит.

## Цены

`prices` в том же файле. Источник: `COUNTRIES.ES.freePro` в `myqrmenu`. Если цена меняется там, поменяйте её и здесь.

## Хостинг: Cloudflare Workers

Каждый сайт — отдельный Worker со статикой. Настройки в `sites/carta-servida/wrangler.jsonc`, заголовки в `public/_headers`.

| Поле в Cloudflare | Значение |
| --- | --- |
| Project name | `carta-servida` (совпадает с `name` в `wrangler.jsonc`) |
| Git branch | `main` |
| Root directory | `sites/carta-servida` |
| Build command | `npm --prefix ../.. ci && npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` (нужен блок `previews` в `wrangler.jsonc`) |

## Запуск

1. Дать тексты на вычитку испанцу из hostelería, юридические страницы — юристу.
2. Купить домен и привязать его к Worker.
3. В Cloudflare добавить переменную сборки `SITE_INDEXABLE=true` и пересобрать. Без неё на всех страницах стоит `noindex`.
4. Отключить адрес `workers.dev`: в `wrangler.jsonc` добавить `"workers_dev": false`, чтобы у сайта не было второй копии.
5. Добавить сайт в Search Console и отправить `/sitemap.xml`.

`updated` в `src/data/pages.ts` попадает в `lastmod`. Меняйте дату только вместе с текстом страницы.

## Фото

Лежат в `sites/carta-servida/src/assets/fotos`, при сборке превращаются в WebP нескольких размеров. Сторонних серверов на сайте нет.

Все снимки взяты с Unsplash по бесплатной лицензии, автор и номер каждого записаны в `src/data/fotos.ts`. Тест не пропустит фото без записи. Список авторов выводится на `/aviso-legal/`.

- Фото с Unsplash+ и iStock не берём: это другая лицензия.
- Лицензия Unsplash не заменяет согласия людей в кадре. Крупных узнаваемых лиц не ставим.
- В примере меню название и описание блюда должны совпадать с тем, что на снимке.
- Заведения на фото не клиенты. Не пишите рядом с ними так, будто они пользуются сервисом.

## Чего на сайте нет

Cookies, аналитики и форм. Если подключаете аналитику, сначала перепишите `/privacidad/` и добавьте согласие на cookies.
