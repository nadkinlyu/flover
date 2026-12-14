# Flover — учебный интернет-магазин цветов

Публичный учебный репозиторий для лабораторных работ по **Project Management**.  
Интерфейс сайта — на русском; оформление GitHub (Issues, Labels, Project) ведётся на **английском**, чтобы скриншоты UI были читаемыми.

> **Итоговый URL репозитория:** https://github.com/nadkinlyu/flover  
> Имя `internet-shop` / `online-shop-lab` создать через API не удалось (ограничение integration-токена), поэтому магазин размещён в пустом репозитории `nadkinlyu/flover`.

---

## Паспорт проекта (для лабораторных)

| Поле | Значение |
|------|----------|
| **Название** | Flover — интернет-магазин цветов (MVP) |
| **Цель** | Спроектировать и реализовать учебный MVP магазина: каталог, карточка товара, корзина, оформление заказа без реальной оплаты |
| **Руководитель / студент** | nadkinlyu (студент); роль Product Owner / Scrum Master — учебные |
| **Группа** | ПМ-00 (заглушка) |
| **Этап** | Инициация и планирование → требования → MVP-разработка |
| **Тема** | Цветы и букеты (небольшой e-commerce) |
| **Стек** | Статический сайт (HTML / CSS / vanilla JS), корзина в `localStorage` |

---

## Как запустить локально

### Вариант A — без сборки (рекомендуется)

```bash
git clone https://github.com/nadkinlyu/flover.git
cd flover
# любой статический сервер, например:
npx --yes serve .
# или:
python3 -m http.server 8080
```

Откройте в браузере адрес, который покажет сервер (обычно `http://localhost:3000` или `http://localhost:8080`).

### Вариант B — открыть файл

Можно открыть `index.html` напрямую в браузере.  
Корзина (`localStorage`) работает и в этом режиме.

### Демо онлайн

GitHub Pages: https://nadkinlyu.github.io/flover/  
(HTTP 200; workflow `.github/workflows/pages.yml`)

### Учебные материалы (6 ЛР)

Единая навигация: [`educational/README.md`](educational/README.md) · глоссарий [`educational/glossary-ru.md`](educational/glossary-ru.md) · заочные ЛР 4–6 [`educational/zaochniki/`](educational/zaochniki/).

---

## Заочные ЛР 4–6

Демо-pack: [`educational/zaochniki/`](educational/zaochniki/) (ветка `cursor/zaochniki-labs-46-78af` до merge).  
Не путать с `educational/lab01–05` (прежняя нумерация / PR #14).  
Release candidate: https://github.com/nadkinlyu/flover/releases/tag/v1.0.0-rc.1

## Структура репозитория

```
flover/
├── README.md                 # паспорт и инструкция
├── index.html                # витрина / каталог
├── product.html              # карточка товара
├── cart.html                 # корзина и оформление заказа
├── css/styles.css            # стили
├── js/
│   ├── data.js               # каталог товаров (10 позиций)
│   ├── cart.js               # localStorage-корзина
│   └── app.js                # UI каталога / карточки / заказа
├── docs/
│   ├── project-charter.md    # устав (ЛР2)
│   ├── team.md               # команда (ЛР2)
│   ├── raci.md               # матрица RACI (ЛР2)
│   ├── decisions.md          # журнал решений (ЛР2)
│   ├── requirements.md       # требования (ЛР3)
│   └── user-stories.md       # пользовательские истории (ЛР3)
├── .github/workflows/        # вспомогательные workflow
└── .gitignore
```

---

## GitHub Project Management (лабораторные)

### Labels (ожидаемые)

`management`, `analysis`, `architecture`, `development`, `testing`, `risk`, `rework`

Если labels ещё не созданы автоматикой, добавьте их вручную:  
**Repository → Issues → Labels → New label**.

### Milestone

**Initiation and Planning** — этап инициации и планирования.

### Issues (минимум 5)

1. Domain study — изучение предметной области  
2. Project goals — цели проекта  
3. Team setup — команда и роли  
4. Requirements draft — черновик требований  
5. Delivery plan — план поставки MVP  

У каждой issue есть **Acceptance Criteria**.

### Project Board (создать вручную под аккаунтом nadkinlyu)

Cloud Agent / `cursor[bot]` **не может** создать Projects v2 (нет scope `project`).  
Сделайте один раз в UI (English):

1. Откройте https://github.com/nadkinlyu/flover → вкладка **Projects** → **New project**  
   или https://github.com/users/nadkinlyu/projects?query=is%3Aopen → **New project**
2. Название: `Flower Shop Lab Board`
3. Шаблон Board; статусы колонок: **Backlog / Todo / In progress / Review / Done**
4. Link repository `nadkinlyu/flover`, добавьте Issues `#2 #3 #5 #7 #9`
5. Custom fields (Settings → Fields):
   - **AI Role** (Single select): Analyst, Architect, Developer, QA, PM  
   - **Priority** (Single select): P0, P1, P2, P3
6. Вставьте URL доски сюда после создания: `_TBD — https://github.com/users/nadkinlyu/projects/N_`

### Issues (открытые, milestone Initiation and Planning)

| # | Title | Labels |
|---|-------|--------|
| [#2](https://github.com/nadkinlyu/flover/issues/2) | Domain study: flower e-commerce context | analysis, management |
| [#3](https://github.com/nadkinlyu/flover/issues/3) | Define project goals and success criteria | management |
| [#5](https://github.com/nadkinlyu/flover/issues/5) | Team roles and RACI draft | management, analysis |
| [#7](https://github.com/nadkinlyu/flover/issues/7) | Draft requirements and user stories | analysis, development |
| [#9](https://github.com/nadkinlyu/flover/issues/9) | MVP delivery plan and board setup | management, architecture |

**Milestone:** [Initiation and Planning](https://github.com/nadkinlyu/flover/milestone/1)

---

## Возможности MVP

- Каталог из **10** букетов/композиций  
- Карточка товара с описанием и ценой  
- Корзина в `localStorage` (добавление, изменение количества, удаление)  
- Оформление заказа (форма без реальной оплаты; номер заказа генерируется локально)  
- Адаптивная вёрстка для десктопа и мобильного  

---

## Лицензия

Учебный пример. Код можно свободно использовать в лабораторных работах.
