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
| Project #1 | https://github.com/users/nadkinlyu/projects/1 | Private; скрины в pack |
| Board | https://github.com/users/nadkinlyu/projects/1/views/1 | Существует |
| Requirements | …/views/2 | Существует |
| Schedule | …/views/3 | Существует |
| Resources and Budget | …/views/4+ (имя view) | Скрин ok (owner `0743ff6`) |
| Risk Register | … | Скрин ok (owner) |
| Project Summary | … | Скрин ok (owner) |
| Release rc | https://github.com/nadkinlyu/flover/releases/tag/v1.0.0-rc.1 | Published |
| Pages demo | https://nadkinlyu.github.io/flover/ | 404 until enable |
| Actions | https://github.com/nadkinlyu/flover/actions | Static Checks на ветке pack |
| PR #14 (не трогать lab01–05) | https://github.com/nadkinlyu/flover/pull/14 | Очный/прежний pack |

## Только владелец (owner-ops) — остаток

1. **Enable Pages** — Settings → Pages → Source: GitHub Actions (после merge `pages.yml`).  
2. Закрыть probe Issue [#61](https://github.com/nadkinlyu/flover/issues/61) и при желании завершённые EDU.  
3. Merge [#72](https://github.com/nadkinlyu/flover/pull/72), если требуется approval.  
4. По желанию: доступ к Project для приглашённых (visibility не менять без решения).  
5. После merge: tag `v1.0.0` (не rc) при финальной приёмке.  
6. Опционально: переснять Risk Register / Project Summary одним окном без артефакта «полос», если защита требует идеальный кадр.

### IDE-промпт (опциональный re-capture)

```text
Открой Project https://github.com/users/nadkinlyu/projects/1, EN light, окно ≥1440×900.
Сними Resources and Budget / Risk Register / Project Summary одним кадром без тайлинга окна.
Замени PNG в educational/zaochniki/lab04|05|06/screenshots/ и оставь status=ok в manifest.
```

## Сокращённый курс ЛР 1–3

Методички владельца (store uploads, не коммитить без нужды): стиль Цель / Формат для заочников / Рисунок N — / защита без Word. ЛР 4–6 продолжают этот стиль в `lab04–06/README.md`.
