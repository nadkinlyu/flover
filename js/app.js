(function () {
  function updateBadge() {
    const el = document.querySelector("[data-cart-count]");
    if (!el) return;
    const n = window.FloverCart.count();
    el.textContent = String(n);
    el.hidden = n === 0;
  }

  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("toast--show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("toast--show"), 2200);
  }

  function renderCatalog() {
    const root = document.querySelector("[data-catalog]");
    if (!root) return;
    const filter = document.querySelector("[data-filter]");
    const q = (filter && filter.value) || "all";

    const items = window.FLOVER_PRODUCTS.filter(
      (p) => q === "all" || p.category === q
    );

    root.innerHTML = items
      .map(
        (p) => `
      <article class="card-product" style="--accent:${p.color}">
        <a class="card-product__media" href="product.html?id=${encodeURIComponent(p.id)}" aria-label="${p.name}">
          <span class="card-product__emoji" aria-hidden="true">${p.emoji === "orchid" ? "🌺" : p.emoji}</span>
        </a>
        <div class="card-product__body">
          <p class="card-product__cat">${p.category}</p>
          <h2 class="card-product__title"><a href="product.html?id=${encodeURIComponent(p.id)}">${p.name}</a></h2>
          <p class="card-product__short">${p.short}</p>
          <div class="card-product__row">
            <span class="price">${window.formatPrice(p.price)}</span>
            <button type="button" class="btn btn--primary" data-add="${p.id}">В корзину</button>
          </div>
        </div>
      </article>`
      )
      .join("");

    root.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.FloverCart.add(btn.getAttribute("data-add"));
        updateBadge();
        toast("Добавлено в корзину");
      });
    });
  }

  function renderProduct() {
    const root = document.querySelector("[data-product]");
    if (!root) return;
    const id = new URLSearchParams(location.search).get("id");
    const p = window.getProduct(id);
    if (!p) {
      root.innerHTML = `<p class="empty">Товар не найден. <a href="index.html">Вернуться в каталог</a></p>`;
      return;
    }
    document.title = `${p.name} — Flover`;
    root.innerHTML = `
      <div class="product" style="--accent:${p.color}">
        <div class="product__media">
          <span class="product__emoji" aria-hidden="true">${p.emoji === "orchid" ? "🌺" : p.emoji}</span>
        </div>
        <div class="product__info">
          <p class="card-product__cat">${p.category}</p>
          <h1>${p.name}</h1>
          <p class="price price--lg">${window.formatPrice(p.price)}</p>
          <p class="product__desc">${p.description}</p>
          <div class="product__actions">
            <label class="qty">
              Количество
              <input type="number" min="1" max="99" value="1" data-qty />
            </label>
            <button type="button" class="btn btn--primary" data-add-detail>В корзину</button>
            <a class="btn btn--ghost" href="cart.html">Перейти в корзину</a>
          </div>
        </div>
      </div>`;

    root.querySelector("[data-add-detail]").addEventListener("click", () => {
      const qty = Math.max(1, Number(root.querySelector("[data-qty]").value) || 1);
      window.FloverCart.add(p.id, qty);
      updateBadge();
      toast("Добавлено в корзину");
    });
  }

  function renderCartPage() {
    const root = document.querySelector("[data-cart-page]");
    if (!root) return;

    function paint() {
      const lines = window.FloverCart.lines();
      if (!lines.length) {
        root.innerHTML = `
          <div class="empty">
            <h1>Корзина пуста</h1>
            <p>Добавьте букеты из <a href="index.html">каталога</a>.</p>
          </div>`;
        updateBadge();
        return;
      }

      root.innerHTML = `
        <h1>Корзина</h1>
        <div class="cart-layout">
          <ul class="cart-list">
            ${lines
              .map(
                (l) => `
              <li class="cart-item" data-id="${l.product.id}">
                <div class="cart-item__media" style="--accent:${l.product.color}">
                  <span aria-hidden="true">${l.product.emoji === "orchid" ? "🌺" : l.product.emoji}</span>
                </div>
                <div class="cart-item__info">
                  <a href="product.html?id=${l.product.id}"><strong>${l.product.name}</strong></a>
                  <p>${window.formatPrice(l.product.price)} × 
                    <input type="number" min="1" max="99" value="${l.qty}" data-line-qty />
                  </p>
                  <button type="button" class="linkish" data-remove>Удалить</button>
                </div>
                <div class="cart-item__sum">${window.formatPrice(l.sum)}</div>
              </li>`
              )
              .join("")}
          </ul>
          <aside class="checkout">
            <h2>Оформление заказа</h2>
            <p class="checkout__total">Итого: <strong data-total>${window.formatPrice(window.FloverCart.total())}</strong></p>
            <form class="checkout__form" data-checkout>
              <label>Имя<input name="name" required placeholder="Анна" /></label>
              <label>Телефон<input name="phone" type="tel" required pattern="^[+0-9][0-9\-\s()]{8,20}$" title="Укажите телефон: цифры, пробелы, +, скобки (9–21 символ)" placeholder="+7 900 000-00-00" /></label>
              <label>Адрес / комментарий<textarea name="address" rows="3" placeholder="Доставка завтра после 18:00"></textarea></label>
              <p class="hint">Оплата при получении. Онлайн-оплата в учебном MVP не подключена.</p>
              <button class="btn btn--primary" type="submit">Оформить заказ</button>
            </form>
            <div class="success" data-success hidden></div>
          </aside>
        </div>`;

      root.querySelectorAll(".cart-item").forEach((row) => {
        const id = row.getAttribute("data-id");
        row.querySelector("[data-line-qty]").addEventListener("change", (e) => {
          window.FloverCart.setQty(id, Number(e.target.value) || 1);
          paint();
        });
        row.querySelector("[data-remove]").addEventListener("click", () => {
          window.FloverCart.remove(id);
          paint();
        });
      });

      const form = root.querySelector("[data-checkout]");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const phoneInput = form.querySelector('input[name="phone"]');
        if (phoneInput && !phoneInput.checkValidity()) {
          phoneInput.reportValidity();
          return;
        }
        const fd = new FormData(form);
        const orderId =
          "FL-" + Date.now().toString(36).toUpperCase().slice(-8);
        const success = root.querySelector("[data-success]");
        success.hidden = false;
        success.innerHTML = `
          <h3>Заявка принята</h3>
          <p>Номер заказа: <strong>${orderId}</strong></p>
          <p>${fd.get("name")}, мы свяжемся по телефону ${fd.get("phone")}.</p>
          <p class="hint">Это учебный демо-заказ — оплата не списывалась.</p>
          <a class="btn btn--ghost" href="index.html">В каталог</a>`;
        form.hidden = true;
        window.FloverCart.clear();
        updateBadge();
        root.querySelector(".cart-list").innerHTML =
          "<li class=\"hint\">Корзина очищена после оформления.</li>";
        root.querySelector("[data-total]").textContent = window.formatPrice(0);
      });

      updateBadge();
    }

    paint();
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateBadge();
    document.addEventListener("flover:cart", updateBadge);

    const filter = document.querySelector("[data-filter]");
    if (filter) filter.addEventListener("change", renderCatalog);

    renderCatalog();
    renderProduct();
    renderCartPage();

    document.body.classList.add("is-ready");
  });
})();
