# Аудит — educational/zaochniki (ЛР 4–6)

Дата: 2026-12-14 (Europe/Chisinau).  
Ветка: `cursor/zaochniki-labs-46-78af`.  
Подробный стартовый аудит: store `internal/flover-zaochniki-audit.md`.

## Контекст курса

Владелец сократил методички **5→3** (ЛР 1–3 заочники). Pack ЛР 4–6 выровнен по стилю DOCX: Цель, Формат для заочников, «Рисунок N —», Результат и защита, Контрольные вопросы, без отдельного Word-отчёта.  
`educational/lab01–05` не удалялись и не перезаписывались (PR #14).

## Соответствие ТЗ

| Требование | Статус |
|------------|--------|
| ISSUE_TEMPLATE задача/bug/change | Done |
| AGENTS.md | Done |
| docs: communication, budget, quality, test, DoD, risk, change, performance, acceptance, closure, retrospective, final-report | Done |
| educational/zaochniki/lab04–06 + diagrams + README | Done |
| ≥2 Issue→PR→review→merge | Done (#62→#65, #63→#66) |
| Actions под static Flover | Done (`static-checks.yml`, `pages.yml`) |
| Pages | Workflow готов; site 404 до enable владельцем |
| Release v1.0.0 или rc | Done `v1.0.0-rc.1` |
| Project views Budget/Risk/Summary | Owner capture `0743ff6` → manifest ok |
| Скрины EN light ≥1440×900 | Done (Project views 1440×900); Pages still not-found |
| Магазин не сломан | Bugfixes merged to main; pack не ломает UI |

## Скриншоты (сводка)

| Lab | ok | auth-gap | not-found | generated-diagram |
|-----|----|----------|-----------|-------------------|
| 04 | 10 | 0 | 0 | 1 |
| 05 | 11 | 0 | 1 (Pages) | 1 |
| 06 | 8 | 0 | 0 | 1 |

Manifest: [`screenshot-manifest.csv`](screenshot-manifest.csv).

## Demo cycles

1. Bug #62 → PR #65 → educational review comment → **merged** (orchid emoji).  
2. Bug #63 → PR #66 → educational review comment → **merged** (phone validation).  
3. CR #64 Pages — docs + workflow; enable Settings = owner.

## Blockers / owner-only (остаток)

См. [`links.md`](links.md). Осталось: Enable Pages; закрыть probe #61; по желанию переснять Risk/Summary, если на защите заметен артефакт захвата (узкие вертикальные полосы). Project views уже в pack.

## Критерий готовности pack

Другой исполнитель по ссылке на репозиторий + `educational/zaochniki/` собирает иллюстрированные ЛР 4–6 без самостоятельной съёмки GitHub; живой Pages URL — после enable владельцем (`12-pages.png` = not-found до этого).
