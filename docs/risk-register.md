# Реестр рисков — Flover

| Поле | Значение |
|------|----------|
| Версия | 1.0 |
| Дата | 2026-12-14 |
| Шкала вероятности/влияния | 1–5; Score = P × I |

## Активные риски

| ID | Риск | Категория | P | I | Score | Триггер | Реакция | Владелец | Статус |
|----|------|-----------|---|---|-------|---------|---------|----------|--------|
| R-01 | Bot без scope `project` не создаёт/не правит Project views | Process | 5 | 3 | 15 | GraphQL пуст / FORBIDDEN | Owner-ops + IDE-промпт; docs/screenshots не блокировать | Руководитель | Open |
| R-02 | Невозможность close Issue у integration | Process | 5 | 2 | 10 | API 403 на close | Владелец закрывает; бот создаёт | DevOps/Owner | Open |
| R-03 | Регрессия корзины при правках JS | Product | 3 | 4 | 12 | PR трогает `cart.js`/`app.js` | Smoke S1–S3 + DoD bug | Tester | Open |
| R-04 | Путаница очной и заочной нумерации lab0x | Educational | 3 | 3 | 9 | Правка `educational/lab01–05` | Только `educational/zaochniki/` | Analyst | Mitigated |
| R-05 | Pages не включены — нет публичного демо URL | Delivery | 1 | 2 | 2 | site 404 | Workflow + owner enable | DevOps | **Mitigated** (200 on 2026-12-14) |
| R-06 | Scope creep за пределы MVP (оплата, бэкенд) | Scope | 2 | 5 | 10 | Запрос «добавить оплату» | Change Request; отклонение в Won't | Руководитель | Open |
| R-07 | Private Project недоступен внешнему исполнителю ЛР | Educational | 4 | 3 | 12 | 404/нет доступа к Project URL | Скрины в репо; visibility не менять без разрешения | Руководитель | Accepted |
| R-08 | Auth-gaps скринов (signup/settings) | Educational | 3 | 2 | 6 | Sign-in / rate limit | Пометить в manifest; не подменять | Analyst | Accepted |

## Закрытые / сниженные

| ID | Итог |
|----|------|
| R-05 | Pages live: https://nadkinlyu.github.io/flover/ (deploy success) |

## Правила

1. Score ≥12 — еженедельный (учебный) контроль в Project view **Risk Register**.  
2. Новый риск → Issue label `risk` + строка в этой таблице.  
3. Риск, ставший проблемой → запись в retrospective / change-register при необходимости.
