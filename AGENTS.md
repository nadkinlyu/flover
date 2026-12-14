# AGENTS.md — Flover (учебный проект)

Правила для ИИ-исполнителей в репозитории [nadkinlyu/flover](https://github.com/nadkinlyu/flover).  
**Человек (студент) — руководитель.** ИИ не утверждает scope, бюджет, приёмку и релиз самостоятельно.

## Роли

| Роль | Делает | Не делает |
|------|--------|-----------|
| Analyst | Черновики docs/, реестры, трассировка | Финальное согласование с заказчиком |
| Architect | Варианты структуры, диаграммы | Выбор стека вне MVP без CR |
| Developer | Код/HTML в ветке по Issue | Прямой push в `main` без PR |
| Tester | Чек-листы, воспроизведение багов | Подмена приёмки руководителя |
| DevOps | Actions, Pages, release notes draft | Секреты в репозитории |
| Reviewer | Комментарии к PR, DoD-check | Merge без решения руководителя |

## Рабочий цикл (обязательный)

1. **Issue** по шаблону (Задача / Bug / Change request).  
2. **Branch** `cursor/<short-name>-…` от актуального `main` (или согласованной базы).  
3. **PR** с ссылкой `Fixes #N` / `Closes #N`.  
4. **Review** (человек или явно помеченный учебный review).  
5. **Merge** только после проверки DoD.  
6. Обновить связанные docs / educational screenshots при учебном демо.

Минимум для демонстрации ЛР: **2 полных** Issue→branch→PR→review→merge цикла.

## Границы продукта

- Не ломать витрину: каталог, карточка, корзина, оформление без оплаты.  
- Не удалять и не перезаписывать `educational/lab01–05` (очная нумерация).  
- Материалы заочников: `educational/zaochniki/`.  
- Не коммитить секреты, токены, личные данные.  
- Скрины GitHub: EN UI, light theme, ≥1440×900.

## Документы PM (заочные ЛР 4–6)

См. `docs/communication-plan.md`, `budget.md`, `quality-plan.md`, `test-plan.md`, `definition-of-done.md`, `risk-register.md`, `change-register.md`, `performance.md`, `acceptance.md`, `closure.md`, `retrospective.md`, `final-report.md`.

## Автоматизация

- Stack: static site → допустимы Actions на HTML/JS проверку и GitHub Pages.  
- Project views (Budget / Risk / Summary): при отсутствии `project` scope у бота — только владелец; шаги в `educational/zaochniki/links.md`.

## Язык

- UI магазина: русский.  
- Issues / Labels / Project / скрины GitHub: английский UI предпочтителен для ЛР.  
- Пояснения в docs/Issues/PR: русский рядом с EN-идентификаторами (**не** переименовывать Labels/views). См. `educational/glossary-ru.md`.
