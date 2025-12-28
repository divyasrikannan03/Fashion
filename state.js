const CartState = {
  _key: "cart",

  get() {
    try {
      return JSON.parse(localStorage.getItem(this._key)) || [];
    } catch {
      return [];
    }
  },

  set(cart) {
    localStorage.setItem(this._key, JSON.stringify(cart));
    return cart;
  },

  add(product) {
    if (!product || !product.id) return this.get();

    const cart = this.get();
    const index = cart.findIndex(i => i.id === product.id);

    const updatedCart =
      index > -1
        ? cart.map(i =>
            i.id === product.id
              ? { ...i, qty: i.qty + 1 }
              : i
          )
        : [...cart, { ...product, qty: 1 }];

    return this.set(updatedCart);
  },

  update(id, delta) {
    if (!id || !delta) return this.get();

    const updatedCart = this.get().map(item =>
      item.id === id
        ? { ...item, qty: Math.max(1, item.qty + delta) }
        : item
    );

    return this.set(updatedCart);
  },

  remove(id) {
    if (!id) return this.get();
    return this.set(this.get().filter(item => item.id !== id));
  },

  clear() {
    localStorage.removeItem(this._key);
  }
};
