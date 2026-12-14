# Итоговый отчёт — Flover, заочные ЛР 4–6 (+ заключительный аудит)

| Поле | Значение |
|------|----------|
| Версия | 1.1 (audit) |
| Дата | 2026-12-14 (Europe/Chisinau) |
| Репозиторий | https://github.com/nadkinlyu/flover |
| Issue аудита | https://github.com/nadkinlyu/flover/issues/73 |

## 1. Краткий итог

В репозитории Flover собран учебный контур УП для **заочных ЛР 4–6** и единая навигация на **6 лабораторных**. Pack zaochniki на `main` (#72). Заключительный аудит: Pages **HTTP 200**, пересняты каталог/карточка/корзина, добавлены `glossary-ru.md` и `educational/README.md`, статусы Project views 4–6 честно помечены **needs-owner**. `educational/lab01–05` не удалялись. Релиз остаётся **`v1.0.0-rc.1`**.

## 2. Ссылки

| Объект | URL |
|--------|-----|
| Repo | https://github.com/nadkinlyu/flover |
| Pages | https://nadkinlyu.github.io/flover/ (**200**) |
| Навигация 6 ЛР | https://github.com/nadkinlyu/flover/blob/main/educational/README.md |
| Glossary | https://github.com/nadkinlyu/flover/blob/main/educational/glossary-ru.md |
| zaochniki | https://github.com/nadkinlyu/flover/tree/main/educational/zaochniki |
| Manifest | https://raw.githubusercontent.com/nadkinlyu/flover/main/educational/zaochniki/screenshot-manifest.csv |
| Audit | https://github.com/nadkinlyu/flover/blob/main/educational/zaochniki/audit-report.md |
| Links | https://github.com/nadkinlyu/flover/blob/main/educational/zaochniki/links.md |
| Owner-ops | https://github.com/nadkinlyu/flover/blob/main/educational/zaochniki/owner-ops-ru.md |
| Project | https://github.com/users/nadkinlyu/projects/1 |
| PR #14 (lab01–05) | https://github.com/nadkinlyu/flover/pull/14 |
| PR #72 (zaochniki) | https://github.com/nadkinlyu/flover/pull/72 |
| Demo PRs | [#65](https://github.com/nadkinlyu/flover/pull/65) · [#66](https://github.com/nadkinlyu/flover/pull/66) |
| Release | https://github.com/nadkinlyu/flover/releases/tag/v1.0.0-rc.1 |
| Actions Pages | https://github.com/nadkinlyu/flover/actions/runs/49322279793 |

## 3. Counts

| Метрика | Значение |
|---------|----------|
| Docs ЛР4–6 | 12 |
| Issue templates | 3 (+ config) |
| Merged bugfix cycles | 2 (#65, #66) |
| Screenshots zaochniki UI | 33 + 3 diagrams (см. manifest) |
| needs-owner slots | 3 (Project views) |
| Release | v1.0.0-rc.1 |

## 4. Только владелец

1. Project views **Resources and Budget / Risk Register / Project Summary** — поля, статусы vs факт, пересъёмка (см. `owner-ops-ru.md`).  
2. Закрыть #61, #64.  
3. Подписать `acceptance.md` → tag `v1.0.0`.  
4. Visibility Project **не менять** без разрешения.  
5. Опционально merge #14.

## 5. Критерий курса

Исполнитель по `educational/README.md` + `zaochniki/` собирает иллюстрированные ЛР 4–6; ЛР 1–3 — по DOCX/ветке lab01–05. Project views 4–6 требуют владельца.
