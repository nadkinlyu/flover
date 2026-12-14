# Итоговый отчёт — Flover, заочные ЛР 4–6

| Поле | Значение |
|------|----------|
| Версия | 1.0 |
| Дата | 2026-12-14 |
| Репозиторий | https://github.com/nadkinlyu/flover |

## 1. Краткий итог

В существующем репозитории Flover подготовлен учебный контур управления для **заочных лабораторных 4–6**: шаблоны Issues, AGENTS.md, пакет docs (коммуникации, бюджет, качество, риски, изменения, производительность, приёмка, закрытие, ретро, финальный отчёт), каталог `educational/zaochniki/`, автоматизация под static-стек и демонстрационные циклы Issue→PR→merge. Старые материалы `educational/lab01–05` не удалялись и не перезаписывались. Магазин сохранён как рабочий MVP.

## 2. Ссылки (п.9 ТЗ)

| Объект | URL |
|--------|-----|
| Repo | https://github.com/nadkinlyu/flover |
| AGENTS.md | https://github.com/nadkinlyu/flover/blob/cursor/zaochniki-labs-46-78af/AGENTS.md |
| ISSUE_TEMPLATE | https://github.com/nadkinlyu/flover/tree/cursor/zaochniki-labs-46-78af/.github/ISSUE_TEMPLATE |
| docs/ | https://github.com/nadkinlyu/flover/tree/cursor/zaochniki-labs-46-78af/docs |
| educational/zaochniki | https://github.com/nadkinlyu/flover/tree/cursor/zaochniki-labs-46-78af/educational/zaochniki |
| Manifest | https://raw.githubusercontent.com/nadkinlyu/flover/cursor/zaochniki-labs-46-78af/educational/zaochniki/screenshot-manifest.csv |
| Audit | https://github.com/nadkinlyu/flover/blob/cursor/zaochniki-labs-46-78af/educational/zaochniki/audit-report.md |
| Links | https://github.com/nadkinlyu/flover/blob/cursor/zaochniki-labs-46-78af/educational/zaochniki/links.md |
| Project | https://github.com/users/nadkinlyu/projects/1 |
| PR educational (очники, не трогать) | https://github.com/nadkinlyu/flover/pull/14 |
| PR заочники | https://github.com/nadkinlyu/flover/compare/main...cursor/zaochniki-labs-46-78af (открывается ManagePullRequest) |
| Demo PRs | https://github.com/nadkinlyu/flover/pull/65 · https://github.com/nadkinlyu/flover/pull/66 (merged) |
| Release | https://github.com/nadkinlyu/flover/releases/tag/v1.0.0-rc.1 |
| Pages | https://nadkinlyu.github.io/flover/ _(404 до enable владельцем)_ |

## 3. Counts (обновлять по факту)

| Метрика | Значение |
|---------|----------|
| Новые docs ЛР4–6 | 12 |
| Issue templates | 3 (+ config) |
| Demo PR cycles (merge) | 2 (#65, #66) |
| Screenshots zaochniki | 30 UI + 3 diagrams (см. manifest) |
| Owner-only ops | см. educational/zaochniki/links.md |

## 4. Только владелец репозитория

1. Создать/проверить Project views: **Resources and Budget**, **Risk Register**, **Project Summary**.  
2. Закрыть probe Issue #61 и при необходимости массово закрыть старые EDU.  
3. Enable GitHub Pages (Settings → Pages → GitHub Actions), если workflow смержен, а сайт 404.  
4. Merge PR при отсутствии прав у бота; при желании — сделать Project public для внешнего доступа.  
5. Создать/подтвердить Release, если API release недоступен боту.  
6. IDE-промпт для views — в `educational/zaochniki/links.md`.

## 5. Соответствие критерию курса

Другой исполнитель по ссылке на репозиторий и `educational/zaochniki/` собирает иллюстрированные ЛР 4–6 без самостоятельной съёмки GitHub (с оговорками auth-gap в manifest).
