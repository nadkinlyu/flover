# Ссылки — Flover заочные ЛР 4–6

Ветка pack: `cursor/zaochniki-labs-46-78af`  
После merge в `main` замените сегмент ветки в raw URL на `main`.

## Репозиторий и pack

| Объект | URL |
|--------|-----|
| Repo | https://github.com/nadkinlyu/flover |
| PR pack | https://github.com/nadkinlyu/flover/pull/72 |
| Pack | https://github.com/nadkinlyu/flover/tree/cursor/zaochniki-labs-46-78af/educational/zaochniki |
| Manifest (raw) | https://raw.githubusercontent.com/nadkinlyu/flover/cursor/zaochniki-labs-46-78af/educational/zaochniki/screenshot-manifest.csv |
| Audit | https://github.com/nadkinlyu/flover/blob/cursor/zaochniki-labs-46-78af/educational/zaochniki/audit-report.md |
| docs/ | https://github.com/nadkinlyu/flover/tree/cursor/zaochniki-labs-46-78af/docs |
| AGENTS.md | https://github.com/nadkinlyu/flover/blob/cursor/zaochniki-labs-46-78af/AGENTS.md |
| ISSUE_TEMPLATE | https://github.com/nadkinlyu/flover/tree/cursor/zaochniki-labs-46-78af/.github/ISSUE_TEMPLATE |

## Демо-циклы Issue→PR→merge

| Issue | PR | Статус |
|-------|-----|--------|
| [#62](https://github.com/nadkinlyu/flover/issues/62) orchid | [#65](https://github.com/nadkinlyu/flover/pull/65) | merged |
| [#63](https://github.com/nadkinlyu/flover/issues/63) phone | [#66](https://github.com/nadkinlyu/flover/pull/66) | merged |
| [#64](https://github.com/nadkinlyu/flover/issues/64) CR Pages | workflow `pages.yml` | owner enable |

## Project / Release / Pages / Actions

| Объект | URL | Примечание |
|--------|-----|------------|
| Project #1 | https://github.com/users/nadkinlyu/projects/1 | Private / auth-gap без доступа |
| Board | https://github.com/users/nadkinlyu/projects/1/views/1 | Существует (владелец) |
| Requirements | …/views/2 | Существует |
| Schedule | …/views/3 | Существует |
| Resources and Budget | _(создать)_ | Owner-only |
| Risk Register | _(создать)_ | Owner-only |
| Project Summary | _(создать)_ | Owner-only |
| Release rc | https://github.com/nadkinlyu/flover/releases/tag/v1.0.0-rc.1 | Published |
| Pages demo | https://nadkinlyu.github.io/flover/ | 404 until enable |
| Actions | https://github.com/nadkinlyu/flover/actions | Static Checks на ветке pack |
| PR #14 (не трогать lab01–05) | https://github.com/nadkinlyu/flover/pull/14 | Очный/прежний pack |

## Только владелец (owner-ops)

1. **Project views** — Resources and Budget, Risk Register, Project Summary (см. IDE-промпт ниже).  
2. **Enable Pages** — Settings → Pages → Source: GitHub Actions (после merge `pages.yml`).  
3. Закрыть probe Issue [#61](https://github.com/nadkinlyu/flover/issues/61) и при желании завершённые EDU.  
4. Merge PR pack заочников, если требуется approval.  
5. По желанию: сделать Project доступным для приглашённых исполнителей ЛР (visibility не менять без решения).  
6. После merge: tag `v1.0.0` (не rc) при финальной приёмке.

### IDE-промпт владельцу (Project views)

```text
Открой https://github.com/users/nadkinlyu/projects/1 (Flover — Project Management).
Не меняй visibility без отдельного решения.
Создай три view (имена точно):
1) Resources and Budget — Table; покажи Title, Status, Priority, Estimated time, Actual time, Assignees; filter label management или поле AI Role.
2) Risk Register — Table; покажи Title, Status, Priority; filter label risk; при отсутствии кастомных полей Severity/Likelihood добавь Single select Risk level: High/Medium/Low.
3) Project Summary — Board или Table со Status Backlog/Todo/In progress/Review/Done; группировка по Status.
Сделай скриншоты EN light ≥1440×900 и замени auth-gap файлы:
educational/zaochniki/lab04/screenshots/10-resources-budget-view.png
educational/zaochniki/lab05/screenshots/11-risk-register-view.png
educational/zaochniki/lab06/screenshots/06-project-summary-view.png
Обнови status в screenshot-manifest.csv с auth-gap на ok.
```

## Сокращённый курс ЛР 1–3

Методички владельца (store uploads, не коммитить без нужды): стиль Цель / Формат для заочников / Рисунок N — / защита без Word. ЛР 4–6 продолжают этот стиль в `lab04–06/README.md`.
