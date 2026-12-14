# Приёмка MVP — Flover

| Поле | Значение |
|------|----------|
| Версия | 1.0 |
| Принимающий | Руководитель проекта (студент) |
| Основание | Must user stories + DoD + test-plan |
| Дата аудита pack | 2026-12-14 (Europe/Chisinau) |

## 1. Объект приёмки

Учебный static MVP: каталог, карточка товара, корзина (`localStorage`), оформление заявки без оплаты; пакет документов заочных ЛР 4–6; демонстрация процесса GitHub; демо URL Pages.

## 2. Чек-лист приёмки продукта

| # | Критерий | Evidence | Статус |
|---|----------|----------|--------|
| A1 | Каталог показывает товары и фильтр категорий | Pages + `lab05/13-catalog.png` | Ready for human sign-off |
| A2 | Карточка товара открывается по `id` | `lab05/14-product.png` | Ready for human sign-off |
| A3 | Корзина сохраняется между перезагрузками | `lab05/15-cart.png` | Ready for human sign-off |
| A4 | Checkout создаёт учебный номер заказа и чистит корзину | phone fix #66 | Ready for human sign-off |
| A5 | Нет Blocker-дефектов | Issues #62/#63 fixed | Ready for human sign-off |
| A6 | GitHub Pages отвечает 200 | https://nadkinlyu.github.io/flover/ · `lab05/12-pages.png` | Done |
| A7 | Известные gaps задокументированы | Project views needs-owner; rc release | Done (rc) |

## 3. Чек-лист приёмки процесса/документов

| # | Критерий | Статус |
|---|----------|--------|
| B1 | ISSUE_TEMPLATE: задача, bug, change request | Done |
| B2 | AGENTS.md актуален | Done |
| B3 | Docs ЛР4–6 полный набор | Done |
| B4 | ≥2 полных Issue→PR→review→merge | Done (#65, #66) |
| B5 | educational/zaochniki + glossary + навигация 6 ЛР | Done |
| B6 | Release v1.0.0 или rc | **`v1.0.0-rc.1`** (см. решение) |

## 4. Решение по релизу (аудит)

| Поле | Значение |
|------|----------|
| Рекомендация ИИ | Оставить **`v1.0.0-rc.1`**, не публиковать `v1.0.0` до подписи человека |
| Причины | (1) Нет подписи руководителя ниже; (2) Project views 4–6 = needs-owner; (3) продукт+Pages готовы к demo |
| После устранения gaps | Owner: tag `v1.0.0` + обновить `docs/final-report.md` |

## 5. Подпись (только человек)

| Поле | Значение |
|------|----------|
| Дата | _заполняет руководитель_ |
| Решение | Accepted / Accepted with reservations / Rejected |
| Оговорки | |
| Подпись (учебная) | Руководитель проекта |

> ИИ не подписывает приёмку. Учебный AI-review ≠ независимая приёмка заказчиком.
