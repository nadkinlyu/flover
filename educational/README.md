# Educational pack — Flover (ЛР 1–5)

Демонстрационные материалы курса **«Управление проектами в условиях использования искусственного интеллекта»** для репозитория [nadkinlyu/flover](https://github.com/nadkinlyu/flover).

Концепция: **человек — руководитель; нейросети — исполнители; GitHub — единая среда**.

## Быстрый старт для сборки ЛР

1. Откройте репозиторий: https://github.com/nadkinlyu/flover  
2. Документы PM: [`docs/`](../docs/)  
3. Этот каталог: скрины, диаграммы, manifest, audit  
4. Issues / Milestones / Sub-issues уже созданы с пометкой `[EDU]`  
5. **Project** «Flover — Project Management» — создать вручную (см. [links.md](links.md); bot без scope `project`)

## Структура

```
educational/
  README.md
  screenshot-manifest.csv
  audit-report.md
  links.md
  lab01/ … lab05/
    README.md
    screenshots/*.png
  lab04/diagrams/   # WBS SVG+PNG
  lab05/diagrams/   # CPM + Gantt SVG+PNG
```

## Скриншоты

- Реальный UI GitHub, целевой формат: **EN, light, ≥1440×900**  
- Имена файлов и статусы — в [`screenshot-manifest.csv`](screenshot-manifest.csv)  
- Raw URL (ветка с pack):  
  `https://raw.githubusercontent.com/nadkinlyu/flover/cursor/educational-labs-bb7a/educational/...`  
- После merge в `main` замените сегмент ветки на `main`.

Недоступное (signup rate-limit, sign-in gates, отсутствие Project) зафиксировано в [`audit-report.md`](audit-report.md) **с причиной** — без подмены другими экранами.

## Диаграммы (разрешена генерация)

| Артефакт | Путь |
|----------|------|
| WBS tree | `lab04/diagrams/wbs-tree.svg` / `.png` |
| CPM network | `lab05/diagrams/cpm-network.svg` / `.png` |
| Gantt | `lab05/diagrams/gantt.svg` / `.png` |

CPM рассчитан **вручную** (A–B–D–E = 7 дней, резерв C = 1). GitHub Roadmap критический путь **не считает**.

## Связанные объекты GitHub

| Объект | Где смотреть |
|--------|----------------|
| Demo issues ≥10 | Issues с `[EDU][Backlog|Todo|In progress|Review|Done]` |
| WBS ≥25 + sub-issues | Parent [#27](https://github.com/nadkinlyu/flover/issues/27) |
| Milestones (6 + legacy) | [Milestones](https://github.com/nadkinlyu/flover/milestones) |
| Labels | [Labels](https://github.com/nadkinlyu/flover/labels) |
| Project Board/Table/Roadmap | **создать вручную** — [links.md](links.md) |
