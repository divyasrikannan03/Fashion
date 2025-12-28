const detailContainer = document.getElementById("productDetail");

const productId = Number(
  new URLSearchParams(window.location.search).get("id")
);

const product = products.find(p => p.id === productId);

if (!product) {
  detailContainer.innerHTML = "<h2>Product not found</h2>";
} else {
  detailContainer.innerHTML = `
    <div class="detail-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="detail-info">
      <h2>${product.name}</h2>
      <p class="price">${formatPrice(product.price)}</p>
      <p>Inclusive of GST. Free delivery above ₹999.</p>
      <button id="addToCartBtn">Add to Cart</button>
    </div>
  `;

  document
    .getElementById("addToCartBtn")
    .addEventListener("click", () => {
      CartState.add(product);
    });
}
