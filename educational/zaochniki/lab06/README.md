# Лабораторная работа № 6
## Приёмка, закрытие, ретроспектива и релиз

**Цель:** провести учебную приёмку MVP, административное закрытие этапа, ретроспективу; опубликовать итоговый отчёт и release `v1.0.0` или release candidate.

**Формат:** индивидуальный сквозной проект. Для студентов заочной формы обучения.

> ИИ не подписывает приёмку. Решение Accepted / Rejected принимает руководитель (студент). Отдельный отчёт Word не требуется.

## 1. Теоретическая часть

Приёмка сверяет результат с согласованными Must-критериями и DoD. Закрытие фиксирует передачу артефактов и судьбу открытых работ. Ретроспектива улучшает процесс (Start / Stop / Continue). Релиз фиксирует воспроизводимую версию продукта.

| Артефакт | Назначение |
|----------|------------|
| acceptance.md | Чек-лист и решение приёмки |
| closure.md | Чек-лист закрытия этапа |
| retrospective.md | Уроки и действия |
| final-report.md | Сводные ссылки и counts |
| GitHub Release | Tag v1.0.0 / rc |

## 2. Практические шаги

1. Заполните чек-листы `acceptance.md` и `closure.md` по факту своего проекта.  
2. Проведите ретроспективу; внесите 3–5 действий.  
3. Обновите `final-report.md` со ссылками на repo, docs, educational pack, Project, Release, Pages.  
4. Создайте GitHub Release (`v1.0.0` или `v1.0.0-rc.1`) с notes: что вошло и известные ограничения.  
5. В Projects подготовьте представление **Project Summary** (или зафиксируйте owner-ops).

## 3. Демонстрационные материалы Flover

| Рисунок | Файл | Что показывает |
|---------|------|----------------|
| Рисунок 1 | `screenshots/01-acceptance.png` | acceptance.md |
| Рисунок 2 | `screenshots/02-closure.png` | closure.md |
| Рисунок 3 | `screenshots/03-retrospective.png` | retrospective.md |
| Рисунок 4 | `screenshots/04-final-report.png` | final-report.md |
| Рисунок 5 | `screenshots/05-release.png` | Releases / tag |
| Рисунок 6 | `screenshots/06-project-summary-view.png` | Project Summary (или gap) |
| Рисунок 7 | `screenshots/07-zaochniki-tree.png` | Дерево educational/zaochniki |
| Рисунок 8 | `screenshots/08-repo-readme.png` | Паспорт README |
| Рисунок 9 | `diagrams/closure-flow.png` | Схема закрытия этапа |

Документы: [`acceptance.md`](../../../docs/acceptance.md), [`closure.md`](../../../docs/closure.md), [`retrospective.md`](../../../docs/retrospective.md), [`final-report.md`](../../../docs/final-report.md).

## Управленческая ситуация

Часть EDU Issues остаётся открытой после релиза rc. Что закрываете сейчас, что оставляете в backlog и почему это не мешает учебной приёмке этапа ЛР 4–6?

## Результат и защита

Предъявите acceptance (с решением руководителя), closure, retrospective, final-report, Release и ссылку на pack `educational/zaochniki/`. Покажите, что `educational/lab01–05` (если есть) не удалялись.

## Контрольные вопросы

1. Чем приёмка отличается от успешного merge?  
2. Что обязательно фиксируется при закрытии этапа?  
3. Зачем нужен tag Release, если код уже в `main`?  
4. Почему ИИ не может утвердить Accepted?

## Источники и демонстрационный проект

https://github.com/nadkinlyu/flover  
https://docs.github.com/en/repositories/releasing-projects-on-github  

Демонстрационные материалы: `educational/zaochniki/`. Скриншоты показывают учебный проект; доступ к закрытой доске — отдельно. Учебные статусы не подтверждают фактическую приёмку.
