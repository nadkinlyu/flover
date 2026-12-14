# Реестр изменений (Change Register) — Flover

| Поле | Значение |
|------|----------|
| Версия | 1.1 |
| Дата | 2026-12-14 |
| Процесс | Issue template **Change request** → оценка → решение руководителя → реализация/отклонение |

## Журнал CR

| CR ID | Дата | Кратко | Impact | Решение | Issue/PR | Статус |
|-------|------|--------|--------|---------|----------|--------|
| CR-001 | 2026-12-14 | Пакет docs/educational для заочных ЛР 4–6 без удаления lab01–05 | Scope+, Cost+трудозатраты | Approved | [#72](https://github.com/nadkinlyu/flover/pull/72) | **Done** (merged) |
| CR-002 | 2026-12-14 | Включить GitHub Pages для static MVP | Delivery+, Cost 0 | Approved | [#64](https://github.com/nadkinlyu/flover/issues/64) · `pages.yml` · deploy success | **Done** (site HTTP 200); close Issue — owner |
| CR-003 | 2026-12-14 | Bugfix emoji орхидеи + валидация телефона | Quality+ | Approved | [#62](https://github.com/nadkinlyu/flover/issues/62)/[#65](https://github.com/nadkinlyu/flover/pull/65), [#63](https://github.com/nadkinlyu/flover/issues/63)/[#66](https://github.com/nadkinlyu/flover/pull/66) | **Done** |
| CR-004 | 2026-12-14 | Заключительный аудит: скрины Pages, glossary, навигация 6 ЛР | Docs only | Approved | [#73](https://github.com/nadkinlyu/flover/issues/73) | In progress (audit PR) |

## Шаблон оценки влияния

Для каждого CR фиксировать:

- **Scope** — что добавляется/убирается из MVP  
- **Schedule** — сдвиг учебных вех  
- **Cost** — минуты / УЕ из `budget.md`  
- **Quality** — влияние на DoD/тесты  
- **Risks** — новые или снимаемые риски

## Правила

1. Молчаливое расширение MVP запрещено (см. AGENTS.md).  
2. Отклонённый CR остаётся в реестре со статусом Rejected.  
3. Approved CR без Issue не считается принятым к исполнению.
