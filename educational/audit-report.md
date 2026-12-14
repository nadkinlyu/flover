# Audit report — Flover educational pack

Дата аудита/сборки: 2026-12-14 (Europe/Chisinau).  
Репозиторий: https://github.com/nadkinlyu/flover  
Ветка pack: `cursor/educational-labs-bb7a` · PR: https://github.com/nadkinlyu/flover/pull/14

## 1. Исходное состояние (до доработки)

| Объект | Было |
|--------|------|
| Shop MVP (HTML/CSS/JS) | Есть, сохранён |
| docs/ | Частично (charter, team, raci, decisions, requirements, user-stories) |
| Labels | management/analysis/… есть |
| Milestone | 1× «Initiation and Planning» |
| Issues | 5 открытых lab issues |
| Project | Нет |
| educational/ | Нет |
| WBS sub-issues | Нет |

## 2. Сделано

### docs/ (ЛР2–5)

Добавлены/обновлены: `project-charter`, `stakeholders`, `team`, `raci` (≥10), `project-scope`, `decisions`, `interview`, `requirements` (≥15 FR + ≥5 NFR), `user-stories` (≥8), `requirements-review`, `technical-specification`, `mvp`, `wbs`, `wbs-dictionary`, `traceability-matrix`, `schedule`, `dependencies`, `critical-path`, `milestones`.

### GitHub объекты

| Объект | Результат |
|--------|-----------|
| Labels | + `edu-demo`, `wbs`, `requirement` (через Actions) |
| Milestones | 6 учебных + legacy Initiation and Planning |
| Demo issues | ≥12 с явными `[EDU][Backlog/Todo/In progress/Review/Done]` |
| WBS | 34 узла; parent #27 → sub-issues; листья с WBS ID/результатом/ролью/effort/deps |
| Closed Done examples | #22 #23 #24 |
| Project | https://github.com/users/nadkinlyu/projects/1 — Board / Requirements / Project Schedule; fields + ≥10 items с AI Role/Priority |

### Диаграммы

`educational/lab04/diagrams/wbs-tree.{svg,png}`  
`educational/lab05/diagrams/{cpm-network,gantt}.{svg,png}`

### Скрины

67 целевых имён в `lab01`…`lab05/screenshots/` + manifest.  
Магазин не ломался; существующие материалы не удалялись.

## 3. Counts (после setup)

| Метрика | Значение |
|---------|----------|
| Issues (all, approx) | 59 |
| EDU-titled | 47 |
| WBS-titled | 34 |
| Parent with children | #27 (6 L2) + L2 packages with leaves |
| Milestones | 7 (6 EDU + 1 legacy) |
| Screenshot files | 67 |
| Diagram files | 6 (3× svg+png) |

## 4. Недоступные скрины / операции (с причиной)

| Файл / операция | Причина | Ручные шаги |
|-----------------|---------|-------------|
| `lab01/01-signup.png` | GitHub **rate-limit / unusual activity** с IP агента на `/signup` | Снять у владельца: открыть https://github.com/signup в браузере, EN light, ≥1440×900 |
| `02-email-verify`, `03-profile-settings`, `04-new-repository`, `06-edit-readme`, `07-commit-changes`, `09-new-issue`, `15-create-milestone`, `lab02/01-create-docs-file`, `lab05/01-create-milestone` | **Sign-in gate** — нет сессии владельца `nadkinlyu` в браузере агента | Войти как nadkinlyu и повторить операцию |
| Project screens `16–20`, `lab03/07–08`, `lab04/08`, `lab05/04/06/08` | **сняты** 2026-12-14 (EN light, 1440×900) с Project #1 | — |
| Issue comments / close через cursor bot token | REST/GraphQL update/comment часто **403** | Статусы заложены в body при create; Done закрыт через Actions |

Не подменялись: board ≠ список Issues; roadmap = view **Project Schedule** (не список milestones); sub-issues сняты с реальных parent pages (#27/#28).

## 5. Theme / language

Публичные страницы снимались с `locale=en-US`, `colorScheme=light`, cookies `color_mode=light`. Viewport **1440×900**.

## 6. Visibility

Публичный репозиторий; закрытые Projects не трогались (их не было). Visibility не менялась.

## 7. Raw URL check

После push ветки проверить:

```bash
curl -sI "https://raw.githubusercontent.com/nadkinlyu/flover/cursor/educational-labs-bb7a/educational/lab01/screenshots/05-repo-readme.png" | head -5
```

Ожидается `HTTP/2 200` и `content-type: image/png`.

## 8. Blockers / остаток

1. ~~Project~~ — **снято**: https://github.com/users/nadkinlyu/projects/1 (Board / Requirements / Project Schedule). Project **private** (lock); visibility не менялась без разрешения.  
2. Часть auth-only скринов ЛР1/2/5 всё ещё sign-in gate / signup rate-limit (см. §4) — не критично при наличии реальных Project-скринов.  
3. (Опционально) Merge PR #14 в `main` для raw URL на `main`.  
