# Лабораторная работа № 5
## Риски, изменения и поставка через Pull Request

**Цель:** вести реестры рисков и изменений; выполнить реальные циклы Issue → branch → Pull Request → review → merge; подключить Actions под static-стек Flover; зафиксировать показатели процесса.

**Формат:** индивидуальный сквозной проект. Для студентов заочной формы обучения.

> Минимум **два** полных цикла Issue→PR→review→merge; предпочтительны реальные дефекты MVP. Отдельный отчёт Word не требуется.

## 1. Теоретическая часть

Риск — возможное событие с влиянием на цели; ведётся в реестре с вероятностью, влиянием и реакцией. Change Request (CR) — изменение согласованного содержания, срока или бюджета; не путать с обычной задачей. Поставка изменений в GitHub идёт через ветку и PR с review.

| Артефакт | Назначение |
|----------|------------|
| risk-register.md | Реестр рисков |
| change-register.md | Журнал CR |
| performance.md | Метрики процесса и лёгкие метрики продукта |
| static-checks.yml / pages.yml | Автоматизация под HTML/JS и Pages |

## 2. Практические шаги

1. Заполните `docs/risk-register.md` и `docs/change-register.md` для своего проекта.  
2. Оформите Bug Issue и Change request Issue по шаблонам.  
3. Исправьте дефект в отдельной ветке, откройте PR со ссылкой `Fixes #N`, получите review, выполните merge. Повторите цикл (≥2).  
4. Добавьте workflow проверки static-файлов; при необходимости — deploy на GitHub Pages.  
5. В Projects подготовьте представление **Risk Register** (поля Severity/Status или аналог).

## 3. Демонстрация в Flover

Выполненные учебные циклы:

| Цикл | Issue | PR | Итог |
|------|-------|----|------|
| 1 | [#62](https://github.com/nadkinlyu/flover/issues/62) orchid emoji | [#65](https://github.com/nadkinlyu/flover/pull/65) | **merged** (green) |
| 2 | [#63](https://github.com/nadkinlyu/flover/issues/63) phone validation | [#66](https://github.com/nadkinlyu/flover/pull/66) | **merged** (green) |
| CR | [#64](https://github.com/nadkinlyu/flover/issues/64) Pages | `pages.yml` + deploy | site **HTTP 200** |
| Audit | [#73](https://github.com/nadkinlyu/flover/issues/73) final pack | audit PR | docs/screens |

| Рисунок | Файл | Что показывает |
|---------|------|----------------|
| Рисунок 1 | `screenshots/01-risk-register.png` | Реестр рисков |
| Рисунок 2 | `screenshots/02-change-register.png` | Реестр изменений |
| Рисунок 3 | `screenshots/03-bug-issue.png` | Bug Issue |
| Рисунок 4 | `screenshots/04-change-request-issue.png` | Change request Issue |
| Рисунок 5 | `screenshots/05-pull-request.png` | Pull Request |
| Рисунок 6 | `screenshots/06-pr-review.png` | Review-комментарий |
| Рисунок 7 | `screenshots/07-merged-pr.png` | Merged PR |
| Рисунок 8 | `screenshots/08-actions-workflows.png` | Actions workflows |
| Рисунок 9 | `screenshots/09-actions-run.png` | Успешный / актуальный run |
| Рисунок 10 | `screenshots/10-performance.png` | performance.md |
| Рисунок 11 | `screenshots/11-risk-register-view.png` | Project Risk Register (**needs-owner**) |
| Рисунок 12 | `screenshots/12-pages.png` | Pages live catalog (HTTP 200) |
| Рисунок 13 | `screenshots/13-catalog.png` | Каталог на Pages |
| Рисунок 14 | `screenshots/14-product.png` | Карточка товара |
| Рисунок 15 | `screenshots/15-cart.png` | Корзина с позицией |
| Рисунок 16 | `diagrams/delivery-flow.png` | Схема поставки |

Документы: [`risk-register.md`](../../../docs/risk-register.md), [`change-register.md`](../../../docs/change-register.md), [`performance.md`](../../../docs/performance.md).

## Управленческая ситуация

Интеграционный бот получает FORBIDDEN на GitHub Projects. Что переносится на владельца репозитория, а что всё равно делается в docs и скриншотах? Зафиксируйте ответ в risk-register (R-01) и `links.md`.

## Результат и защита

Предъявите реестры, ≥2 merged PR с review, Actions, performance.md и (если доступно) Risk Register view. Объясните отличие CR от bugfix.

## Контрольные вопросы

1. Чем риск отличается от проблемы?  
2. Когда нужен Change Request, а когда достаточно Bug Issue?  
3. Какие шаги входят в полный цикл поставки?  
4. Почему GitHub Actions не заменяет review руководителя?

## Источники и демонстрационный проект

https://github.com/nadkinlyu/flover  
https://docs.github.com/en/pull-requests  
https://docs.github.com/en/actions  

Демонстрационные материалы: `educational/zaochniki/`. Скриншоты — учебные; закрытый Project доступен приглашённым. Учебные статусы не подтверждают фактическую приёмку.
