/** Каталог товаров — учебный MVP Flover */
window.FLOVER_PRODUCTS = [
  {
    id: "rose-classic",
    name: "Классика роз",
    price: 2890,
    category: "Букеты",
    short: "25 красных роз в крафте",
    description:
      "Традиционный букет из 25 красных роз премиум-сорта. Упаковка — крафт и атласная лента. Подходит для признаний и юбилеев.",
    color: "#c23b4b",
    emoji: "🌹",
  },
  {
    id: "peony-cloud",
    name: "Пионовый облак",
    price: 3490,
    category: "Букеты",
    short: "Нежные пионы и эустома",
    description:
      "Воздушная композиция из пионов и эустомы пастельных оттенков. Идеален для дня рождения и фотосессий.",
    color: "#e8a0bf",
    emoji: "🌸",
  },
  {
    id: "sun-meadow",
    name: "Солнечный луг",
    price: 2190,
    category: "Букеты",
    short: "Подсолнухи и полевые травы",
    description:
      "Яркий букет с подсолнухами, ромашками и зеленью. Создаёт летнее настроение даже зимой.",
    color: "#e6b422",
    emoji: "🌻",
  },
  {
    id: "orchid-grace",
    name: "Грация орхидеи",
    price: 4290,
    category: "Композиции",
    short: "Белая орхидея в керамике",
    description:
      "Фаленопсис в матовом керамическом кашпо. Долговечный подарок для дома и офиса.",
    color: "#6b5b95",
    emoji: "orchid",
  },
  {
    id: "tulip-spring",
    name: "Весенние тюльпаны",
    price: 1990,
    category: "Букеты",
    short: "21 тюльпан микс",
    description:
      "Микс из розовых, белых и жёлтых тюльпанов. Лёгкий весенний букет без лишней зелени.",
    color: "#f7a1c4",
    emoji: "🌷",
  },
  {
    id: "lavender-box",
    name: "Лавандовая коробка",
    price: 2590,
    category: "Коробки",
    short: "Сухоцветы в шляпной коробке",
    description:
      "Композиция из лаванды и сухоцветов в круглой коробке. Не требует воды, долго сохраняет аромат.",
    color: "#8e7cc3",
    emoji: "💜",
  },
  {
    id: "wedding-white",
    name: "Свадебный белый",
    price: 5190,
    category: "Букеты",
    short: "Розы, ранункулюсы, зелень",
    description:
      "Элегантный свадебный букет: белые розы, ранункулюсы и эвкалипт. Лента на выбор.",
    color: "#f5f0e8",
    emoji: "🤍",
  },
  {
    id: "mini-succulent",
    name: "Мини-суккуленты",
    price: 990,
    category: "Композиции",
    short: "Набор из 3 кашпо",
    description:
      "Три маленьких суккулента в бетонных кашпо. Неприхотливый подарок коллеге или себе.",
    color: "#6a994e",
    emoji: "🪴",
  },
  {
    id: "berry-autumn",
    name: "Ягодная осень",
    price: 2790,
    category: "Букеты",
    short: "Хризантемы, ягоды, зелень",
    description:
      "Тёплый осенний букет с хризантемами, гиперкумом и декоративной зеленью.",
    color: "#c96a3d",
    emoji: "🍂",
  },
  {
    id: "mono-eustoma",
    name: "Моноэустома",
    price: 2390,
    category: "Букеты",
    short: "15 веток эустомы",
    description:
      "Лаконичный монобукет из эустомы одного оттенка. Выберите цвет при заказе в комментарии.",
    color: "#9bb7d4",
    emoji: "💐",
  },
];

window.formatPrice = function formatPrice(n) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(n);
};

window.getProduct = function getProduct(id) {
  return window.FLOVER_PRODUCTS.find((p) => p.id === id) || null;
};
