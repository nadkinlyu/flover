# Инструкция владельцу (RU) — остаток ЛР 4–6

Не меняйте **visibility** Project без отдельного решения.

## 1. GitHub Pages — статус

Сайт **уже отвечает HTTP 200**: https://nadkinlyu.github.io/flover/  
Workflow: `.github/workflows/pages.yml` (Source = GitHub Actions).  
Issue [#64](https://github.com/nadkinlyu/flover/issues/64) можно закрыть вручную (у integration токена close иногда 403).

## 2. Project views 4–6 (обязательно владельцем)

Откройте https://github.com/users/nadkinlyu/projects/1 (Flover — Project Management).

Сейчас на скринах pack видны в основном вкладки **Board** и **Requirements**; кадры «Budget / Risk / Summary» **не соответствуют** именованным view ТЗ (фильтр на Requirements / колонка No Status / mosaic). Их нужно **создать или поправить** и переснять одним кадром 1440×900 EN light.

### Создать / проверить view (имена точно)

1. **Resources and Budget** — Table.  
   Колонки: Title, Status, Priority, Estimated time, Actual time, Assignees (если полей нет — добавить Number/Text).  
   Filter: `label:management` **или** поле AI Role.  
   Файл замены: `educational/zaochniki/lab04/screenshots/10-resources-budget-view.png`

2. **Risk Register** — Table.  
   Колонки: Title, Status, Priority; при необходимости Single select **Risk level** High/Medium/Low.  
   Filter: `label:risk`.  
   Файл: `educational/zaochniki/lab05/screenshots/11-risk-register-view.png`

3. **Project Summary** — Board или Table.  
   Status: Backlog / Todo / In progress / Review / Done.  
   Сверьте статусы с фактом (закрытые bugs ≠ Backlog; #62/#63 Done; #64 Done после Pages).  
   Файл: `educational/zaochniki/lab06/screenshots/06-project-summary-view.png`

После съёмки: в `screenshot-manifest.csv` статус `needs-owner` → `ok`.

### IDE-промпт (копипаст)

```text
Открой https://github.com/users/nadkinlyu/projects/1.
Не меняй visibility.
Создай/поправь views: Resources and Budget, Risk Register, Project Summary
по owner-ops-ru.md. Заполни поля и статусы vs факт Issues.
Сними EN light ≥1440×900 (один кадр, без mosaic) и замени PNG в educational/zaochniki/…
Обнови screenshot-manifest.csv needs-owner → ok.
```

## 3. Прочее

- Закрыть probe [#61](https://github.com/nadkinlyu/flover/issues/61) и [#64](https://github.com/nadkinlyu/flover/issues/64) при согласии.  
- Merge PR заключительного аудита (ветка `cursor/final-audit-6lr-0997`).  
- После человеческой приёмки MVP — tag **`v1.0.0`** (сейчас остаётся `v1.0.0-rc.1`).  
- Опционально: merge PR [#14](https://github.com/nadkinlyu/flover/pull/14), чтобы `educational/lab01–05` появились на `main` (сейчас доступны с ветки).
