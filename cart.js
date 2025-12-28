const cartContainer = document.getElementById("cartItems");

function renderCart() {
  const cart = CartState.get();
  cartContainer.innerHTML = "";

  if (!cart.length) {
    cartContainer.innerHTML = "<h3>Your cart is empty</h3>";
    return;
  }

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <span>${item.name}</span>
      <span>${formatPrice(item.price)}</span>
      <button data-id="${item.id}" data-action="dec">-</button>
      <span>${item.qty}</span>
      <button data-id="${item.id}" data-action="inc">+</button>
      <button data-id="${item.id}" data-action="remove">Remove</button>
    `;

    cartContainer.appendChild(div);
  });

  const t = calculateTotals(cart);
  cartContainer.innerHTML += `
    <hr>
    <p>Subtotal: ${formatPrice(t.subtotal)}</p>
    <p>GST (18%): ${formatPrice(t.gst)}</p>
    <p>Shipping: ${formatPrice(t.shipping)}</p>
    <h3>Total: ${formatPrice(t.total)}</h3>
  `;
}

cartContainer.addEventListener("click", e => {
  const id = Number(e.target.dataset.id);
  const action = e.target.dataset.action;
  if (!id) return;

  if (action === "inc") CartState.update(id, 1);
  if (action === "dec") CartState.update(id, -1);
  if (action === "remove") CartState.remove(id);

  renderCart();
});

renderCart();
