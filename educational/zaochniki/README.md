# Educational pack — Flover (заочные ЛР 4–6)

Демонстрационные материалы для **заочной** траектории курса «Управление проектами в условиях использования ИИ».

Репозиторий: [nadkinlyu/flover](https://github.com/nadkinlyu/flover).

> Очная / прежняя нумерация `educational/lab01–05` **не удаляется и не перезаписывается**. Этот каталог — отдельный pack для ЛР 4–6 после сокращённого курса ЛР 1–3.

Единая карта **всех 6 ЛР**: [`../README.md`](../README.md) · глоссарий [`../glossary-ru.md`](../glossary-ru.md) · owner-ops [`owner-ops-ru.md`](owner-ops-ru.md).

## Связь с сокращённым курсом (ЛР 1–3)

Методички владельца (DOCX / store): стиль «Цель / Формат для заочников / Рисунок N — / Результат и защита / Контрольные вопросы / без отдельного Word-отчёта». Pack скринов ЛР1–5: ветка PR [#14](https://github.com/nadkinlyu/flover/pull/14).

| ЛР | Содержание сокращённого курса |
|----|-------------------------------|
| 1 | GitHub: репозиторий, Issues, Labels, Project Board, Milestone |
| 2 | Инициация + требования + MVP + Decisions |
| 3 | WBS + трассировка + CPM/schedule + Roadmap + Milestones |
| **4–6** | Коммуникации/бюджет/качество → риски/CR/PR/Actions → приёмка/закрытие/релиз |

## Структура

```
educational/zaochniki/
  README.md
  screenshot-manifest.csv
  audit-report.md
  links.md
  lab04/  # коммуникации, бюджет, качество
  lab05/  # риски, изменения, PR/Actions/производительность
  lab06/  # приёмка, закрытие, ретро, релиз, итог
```

## Содержание лабораторных 4–6

| ЛР | Фокус | Ключевые docs |
|----|-------|---------------|
| 4 | Коммуникации, ресурсы/бюджет, качество, DoD, шаблоны Issues, AGENTS | `communication-plan`, `budget`, `quality-plan`, `test-plan`, `definition-of-done` |
| 5 | Риски, CR, цикл Issue→PR→review→merge, Actions/Pages, performance | `risk-register`, `change-register`, `performance` |
| 6 | Приёмка, закрытие, ретроспектива, final-report, release | `acceptance`, `closure`, `retrospective`, `final-report` |

## Скриншоты

- GitHub UI: **EN, light, ≥1440×900**
- Статусы и raw URL — в [`screenshot-manifest.csv`](screenshot-manifest.csv)
- Auth-gaps и Project API gaps — явно в manifest / [`audit-report.md`](audit-report.md)

## Быстрый старт

1. Repo → `docs/` → этот каталог → Issues/PRs/Actions/Release.  
2. Project views Budget/Risk/Summary — см. [`links.md`](links.md) (часто только владелец).
