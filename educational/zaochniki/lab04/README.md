# Лабораторная работа № 4
## Коммуникации, ресурсы и качество

**Цель:** организовать коммуникации стейкхолдеров, оценить ресурсы и бюджет, задать стандарты качества и Definition of Done, настроить шаблоны Issues и правила для ИИ-исполнителей.

**Формат:** индивидуальный сквозной проект. Для студентов заочной формы обучения.

> Продолжение сокращённого курса (ЛР 1–3 уже объединяют знакомство с GitHub, инициацию/требования и WBS/календарь). Отдельный отчёт Word не требуется.

## 1. Теоретическая часть

Коммуникации в проекте с ИИ-исполнителями идут через **единый канал записи** — GitHub (Issues, PR, docs/), а не только через чат с моделью. Бюджет в учебном проекте учитывается в условных единицах и минутах труда. Качество задаётся планом, тестами и DoD до начала массовой реализации.

| Артефакт | Назначение |
|----------|------------|
| communication-plan.md | Кто, что, когда, каким каналом |
| budget.md | Ресурсы, трудозатраты, резерв |
| quality-plan.md / test-plan.md | Цели качества и smoke |
| definition-of-done.md | Условия готовности задачи/релиза |
| AGENTS.md | Правила для ИИ-ролей |
| ISSUE_TEMPLATE | Задача / Bug / Change request |

## 2. Практические шаги

1. Изучите демо-репозиторий https://github.com/nadkinlyu/flover и файлы в `docs/` (список выше).  
2. В своём репозитории создайте аналогичные документы; не копируйте чужие секреты.  
3. Добавьте `.github/ISSUE_TEMPLATE` (задача, bug, change request) и `AGENTS.md`.  
4. Создайте Issue по шаблону задачи с критериями приёмки.  
5. В GitHub Projects подготовьте (или попросите владельца демо) представление **Resources and Budget** с полями Estimated/Actual time.

## 3. Демонстрационные материалы Flover

| Рисунок | Файл | Что показывает |
|---------|------|----------------|
| Рисунок 1 | `screenshots/01-issue-template-task.png` | Шаблон «Задача» |
| Рисунок 2 | `screenshots/02-issue-template-bug.png` | Шаблон Bug report |
| Рисунок 3 | `screenshots/03-issue-template-change.png` | Шаблон Change request |
| Рисунок 4 | `screenshots/04-communication-plan.png` | План коммуникаций |
| Рисунок 5 | `screenshots/05-budget.png` | Бюджет и ресурсы |
| Рисунок 6 | `screenshots/06-quality-plan.png` | План качества |
| Рисунок 7 | `screenshots/07-test-plan.png` | План тестирования |
| Рисунок 8 | `screenshots/08-definition-of-done.png` | Definition of Done |
| Рисунок 9 | `screenshots/09-agents-md.png` | AGENTS.md |
| Рисунок 10 | `screenshots/10-resources-budget-view.png` | Project: Resources and Budget (или gap) |
| Рисунок 11 | `diagrams/communication-channels.png` | Схема каналов коммуникаций |

Связанные пути в репозитории:

- [`docs/communication-plan.md`](../../../docs/communication-plan.md)
- [`docs/budget.md`](../../../docs/budget.md)
- [`docs/quality-plan.md`](../../../docs/quality-plan.md)
- [`docs/test-plan.md`](../../../docs/test-plan.md)
- [`docs/definition-of-done.md`](../../../docs/definition-of-done.md)
- [`AGENTS.md`](../../../AGENTS.md)
- [`.github/ISSUE_TEMPLATE`](../../../.github/ISSUE_TEMPLATE)

## Управленческая ситуация

Заказчик просит ежедневные созвоны «для контроля ИИ», а бюджет времени руководителя ограничен. Предложите частоту и канал, которые сохраняют контроль без раздувания коммуникаций. Зафиксируйте решение в `docs/decisions.md`.

## Результат и защита

Предъявите план коммуникаций, бюджет, качество/тесты/DoD, AGENTS.md, шаблоны Issues и (если доступно) view Resources and Budget. Отдельный отчёт Word не требуется.

## Контрольные вопросы

1. Почему чат с ИИ не заменяет Issue?  
2. Чем Estimated time отличается от Actual time?  
3. Что входит в базовый Definition of Done?  
4. Зачем отдельные шаблоны Bug и Change request?

## Источники и демонстрационный проект

https://github.com/nadkinlyu/flover  
https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository  

Демонстрационные материалы: `educational/zaochniki/`. Скриншоты показывают состояние демонстрационного проекта; закрытая доска доступна только приглашённым. Учебные статусы не подтверждают фактическую приёмку. Все действия выполняются в собственном проекте.
