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
| Project views Budget/Risk/Summary | Blocked API/auth → owner-ops + IDE-промпт |
| Скрины EN light ≥1440×900 | Done (width 1440); auth-gaps помечены |
| Магазин не сломан | Bugfixes merged to main; pack не ломает UI |

## Скриншоты (сводка)

| Lab | ok | auth-gap | not-found | generated-diagram |
|-----|----|----------|-----------|-------------------|
| 04 | 9 | 1 (Budget view) | 0 | 1 |
| 05 | 10 | 1 (Risk view) | 1 (Pages) | 1 |
| 06 | 7 | 1 (Summary view) | 0 | 1 |

Manifest: [`screenshot-manifest.csv`](screenshot-manifest.csv).

## Demo cycles

1. Bug #62 → PR #65 → educational review comment → **merged** (orchid emoji).  
2. Bug #63 → PR #66 → educational review comment → **merged** (phone validation).  
3. CR #64 Pages — docs + workflow; enable Settings = owner.

## Blockers / owner-only

См. [`links.md`](links.md) § «Только владелец». Integration token: нет mutate Projects; close Issue 403; Pages settings недоступны без сессии владельца.

## Критерий готовности pack

Другой исполнитель по ссылке на репозиторий + `educational/zaochniki/` собирает иллюстрированные ЛР 4–6 без самостоятельной съёмки GitHub, кроме трёх Project views и живого Pages (зафиксированы как gap с ручными шагами).
