# Реестр изменений (Change Register) — Flover

| Поле | Значение |
|------|----------|
| Версия | 1.0 |
| Дата | 2026-12-14 |
| Процесс | Issue template **Change request** → оценка → решение руководителя → реализация/отклонение |

## Журнал CR

| CR ID | Дата | Кратко | Impact | Решение | Issue/PR | Статус |
|-------|------|--------|--------|---------|----------|--------|
| CR-001 | 2026-12-14 | Добавить пакет docs/educational для заочных ЛР 4–6 без удаления lab01–05 | Scope+, Cost+трудозатраты, Schedule учебный | Approved | (pack PR) | In progress |
| CR-002 | 2026-12-14 | Включить GitHub Pages для static MVP | Delivery+, Cost 0 | Approved (условно: owner settings) | Actions workflow | Pending owner |
| CR-003 | 2026-12-14 | Исправить emoji орхидеи и валидацию телефона как багфиксы процесса | Quality+, Schedule малый | Approved | Bug issues → PRs | Planned |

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
