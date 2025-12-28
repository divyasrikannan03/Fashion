const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("search");

if (grid) {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const isHomePage = window.location.pathname.includes("index.html");

  let list = products;

  if (category) {
    list = products.filter(p => p.category === category);
  }

  if (isHomePage) {
    list = products.slice(0, 6); // FEATURED PRODUCTS
  }

  function renderProducts(items) {
    grid.innerHTML = "";

    if (!items.length) {
      grid.innerHTML = "<p>No products found</p>";
      return;
    }

    items.forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card";

      card.innerHTML = `
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}">
          <h4>${product.name}</h4>
        </a>
        <p>${formatPrice(product.price)}</p>
        <button>Add to Cart</button>
      `;

      card.querySelector("button").addEventListener("click", () => {
        CartState.add(product);
      });

      grid.appendChild(card);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", e => {
      const value = e.target.value.toLowerCase();
      renderProducts(
        list.filter(p => p.name.toLowerCase().includes(value))
      );
    });
  }

  renderProducts(list);
}
