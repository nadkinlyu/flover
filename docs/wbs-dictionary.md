# WBS Dictionary — Flover (ЛР4)

Для каждого **конечного** пакета: WBS ID, результат, критерии, роль, трудозатраты (мин), зависимости, связанные требования.

| WBS ID | Результат | Критерии приёмки | Роль | Мин | Зависимости | Требования |
|--------|-----------|------------------|------|-----|-------------|------------|
| 1.1.1 | `docs/project-charter.md` | SMART + критерии успеха | Analyst | 90 | — | Business goal |
| 1.1.2 | `docs/stakeholders.md` | Все роли, в т.ч. виртуальные ИИ | Analyst | 60 | 1.1.1 | — |
| 1.1.3 | `docs/team.md` | Без фиктивных GitHub-аккаунтов ИИ | Analyst | 45 | 1.1.2 | — |
| 1.1.4 | `docs/raci.md` | ≥10 работ, один A | Analyst | 60 | 1.1.3 | — |
| 1.1.5 | `docs/project-scope.md` | In/Out + SMART | Analyst | 45 | 1.1.1 | — |
| 1.1.6 | `docs/decisions.md` | ≥3 ADR | Architect | 40 | 1.1.5 | — |
| 1.2.1 | `docs/interview.md` | ≥10 вопросов; гипотезы помечены | Analyst | 90 | 1.1.2 | — |
| 1.2.2 | `docs/requirements.md` | ≥15 FR + ≥5 NFR, MoSCoW | Analyst | 120 | 1.2.1 | FR-001+ |
| 1.2.3 | `docs/user-stories.md` | ≥8 историй, ≥3 AC | Analyst | 100 | 1.2.2 | US-01+ |
| 1.2.4 | `docs/requirements-review.md` | Gaps/hypotheses; не выдавать за QA кода | Tester | 60 | 1.2.3 | Must |
| 1.2.5 | `docs/technical-specification.md` | Стек, страницы, ограничения | Architect | 90 | 1.2.2 | FR/NFR |
| 1.2.6 | `docs/mvp.md` | Must-срез | Analyst | 45 | 1.2.3 | Must |
| 1.3.1 | IA страниц | Описано в ТЗ | Architect | 60 | 1.2.5 | FR-001…008 |
| 1.3.2 | `docs/wbs.md` | ≥3 уровня, ≥25 элементов | Analyst | 90 | 1.2.6 | Scope |
| 1.3.3 | `docs/wbs-dictionary.md` | Полные атрибуты листьев | Analyst | 75 | 1.3.2 | — |
| 1.3.4 | `docs/traceability-matrix.md` | Req→WBS→AC | Analyst | 60 | 1.3.3 | Must FR |
| 1.4.1 | Каталог | ≥8 товаров | Developer | 120 | 1.3.1 | FR-001/002, US-01 |
| 1.4.2 | Карточка товара | Описание + в корзину | Developer | 90 | 1.4.1 | FR-003, US-02 |
| 1.4.3 | Корзина + localStorage | Persist; qty/remove | Developer | 120 | 1.4.2 | FR-004…006 |
| 1.4.4 | Checkout без оплаты | Валидация + номер заказа | Developer | 90 | 1.4.3 | FR-007/008 |
| 1.4.5 | Адаптив | ~375px usable | Developer | 60 | 1.4.1 | FR-010, US-06 |
| 1.5.1 | Чек-лист Must | Все Must stories | Tester | 90 | 1.4.4 | Must US |
| 1.5.2 | Smoke catalog/cart | Add/remove/checkout OK | Tester | 60 | 1.5.1 | FR-001…008 |
| 1.6.1 | `docs/schedule.md` | ES/EF/LS/LF + float | Analyst | 75 | 1.3.3 | — |
| 1.6.2 | CPM docs + diagrams | A–B–D–E=7d; float C=1 | Analyst | 60 | 1.6.1 | — |
| 1.6.3 | `docs/milestones.md` | 6 вех с датами | Analyst | 40 | 1.6.1 | — |
| 1.6.4 | `educational/` pack | Manifest + raw URLs | DevOps | 180 | 1.6.3 | — |
