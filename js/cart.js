/** Корзина в localStorage */
(function () {
  const KEY = "flover-cart-v1";

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      const data = raw ? JSON.parse(raw) : {};
      return data && typeof data === "object" ? data : {};
    } catch {
      return {};
    }
  }

  function write(cart) {
    localStorage.setItem(KEY, JSON.stringify(cart));
    document.dispatchEvent(new CustomEvent("flover:cart", { detail: cart }));
  }

  window.FloverCart = {
    get() {
      return read();
    },
    count() {
      return Object.values(read()).reduce((s, n) => s + n, 0);
    },
    add(id, qty = 1) {
      const cart = read();
      cart[id] = (cart[id] || 0) + qty;
      write(cart);
      return cart;
    },
    setQty(id, qty) {
      const cart = read();
      if (qty <= 0) delete cart[id];
      else cart[id] = qty;
      write(cart);
      return cart;
    },
    remove(id) {
      const cart = read();
      delete cart[id];
      write(cart);
      return cart;
    },
    clear() {
      write({});
    },
    lines() {
      const cart = read();
      return Object.entries(cart)
        .map(([id, qty]) => {
          const product = window.getProduct(id);
          if (!product) return null;
          return { product, qty, sum: product.price * qty };
        })
        .filter(Boolean);
    },
    total() {
      return this.lines().reduce((s, l) => s + l.sum, 0);
    },
  };
})();
