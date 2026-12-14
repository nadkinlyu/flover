# Аудит — educational/zaochniki (ЛР 4–6) + заключительная проверка

Дата: 2026-12-14 (Europe/Chisinau).  
Ветка аудита: `cursor/final-audit-6lr-0997` (Issue [#73](https://github.com/nadkinlyu/flover/issues/73)).  
База pack: merged PR [#72](https://github.com/nadkinlyu/flover/pull/72) → `main`.

## Контекст

Владелец сократил методички **5→3** (ЛР 1–3). Pack ЛР 4–6 в `educational/zaochniki/`.  
`educational/lab01–05` **не удалялись** (доступны на ветке PR [#14](https://github.com/nadkinlyu/flover/pull/14)).  
Единая навигация 6 ЛР: [`../README.md`](../README.md). Глоссарий: [`../glossary-ru.md`](../glossary-ru.md).

## Соответствие ТЗ (финал)

| Требование | Статус |
|------------|--------|
| Pages HTTP | **200** https://nadkinlyu.github.io/flover/ (workflow success) |
| Скрины каталог/карточка/корзина | Done (lab05/13–15) |
| ISSUE_TEMPLATE / AGENTS / docs ЛР4–6 | Done |
| ≥2 Issue→PR→review→merge | Done (#62→#65, #63→#66) + audit task #73 |
| Actions static + Pages | Done |
| Release | **`v1.0.0-rc.1`** оставлен (причины ниже) |
| Project views Budget/Risk/Summary | **needs-owner** (кадры не соответствуют именованным view / полям) |
| glossary-ru + билингвальность без смены id | Done |
| Единая навигация 6 ЛР | Done (`educational/README.md`) |
| Auth-gap Pages | **снят** (переснят live 200) |
| Не пилить фичи магазина / не трогать lab01–05 / visibility | Соблюдено |

## Скриншоты (сводка после аудита)

| Lab | ok | needs-owner | generated-diagram |
|-----|----|-------------|-------------------|
| 04 | 9 | 1 (Budget view) | 1 |
| 05 | 14 | 1 (Risk view) | 1 |
| 06 | 7 | 1 (Summary view) | 1 |

Manifest: [`screenshot-manifest.csv`](screenshot-manifest.csv).  
Owner steps: [`owner-ops-ru.md`](owner-ops-ru.md).

### Почему Project views не «ok»

1. На кадрах доминируют вкладки **Board** / **Requirements**, а не отдельные view с именами ТЗ.  
2. Поля (Estimated/Actual time, Risk level, Status workflow) не дозаполнены / не показаны.  
3. Status vs факт: закрытые #62/#63 и живой Pages (#64) не отражены в Summary.  
4. Часть PNG — mosaic/tiled (непригодно как «Рисунок N»).  
5. Project private → без сессии владельца API/браузер агента дают 404 (visibility не меняли).

## Demo cycles (полный bug→fix→green)

| # | Issue | Branch / commits | PR | Review | Merge / CI |
|---|-------|------------------|----|--------|------------|
| 1 | [#62](https://github.com/nadkinlyu/flover/issues/62) orchid emoji | `cursor/fix-orchid-emoji-78af` | [#65](https://github.com/nadkinlyu/flover/pull/65) | EDU review comment | **merged** → `ba48551` |
| 2 | [#63](https://github.com/nadkinlyu/flover/issues/63) phone validation | fix branch | [#66](https://github.com/nadkinlyu/flover/pull/66) | EDU review | **merged** → `b3400d3` |
| 3 | [#64](https://github.com/nadkinlyu/flover/issues/64) CR Pages | `pages.yml` on pack | via [#72](https://github.com/nadkinlyu/flover/pull/72) | — | Deploy run [success](https://github.com/nadkinlyu/flover/actions/runs/49322279793); site **200** |
| 4 | [#73](https://github.com/nadkinlyu/flover/issues/73) final audit docs | `cursor/final-audit-6lr-0997` | (этот PR) | educational | pending merge |

## Release decision

Оставляем **`v1.0.0-rc.1`**, не повышаем до `v1.0.0`, потому что:

1. Человеческая подпись приёмки в `docs/acceptance.md` ещё не проставлена.  
2. Project views 4–6 не доведены до ТЗ (needs-owner).  
3. Продуктовый MVP + Pages при этом **готовы** к demo; после owner-ops и подписи — tag `v1.0.0`.

## Секреты / ссылки

- Секретов в tree не найдено (быстрый scan).  
- Ссылки: [`links.md`](links.md). Изображения — только educational PNG/SVG.
