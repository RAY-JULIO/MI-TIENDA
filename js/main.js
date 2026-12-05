const grid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const productCount = document.getElementById("product-count");
const searchInput = document.getElementById("search");
const categoryFilters = document.getElementById("category-filters");
const yearEl = document.getElementById("year");

const formatPrice = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

let activeCategory = "Todas";

function getCategories() {
  return ["Todas", ...new Set(PRODUCTS.map((p) => p.category))];
}

function renderFilters() {
  categoryFilters.innerHTML = "";
  getCategories().forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "filter" + (category === activeCategory ? " filter--active" : "");
    button.textContent = category;
    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderProducts();
    });
    categoryFilters.appendChild(button);
  });
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = PRODUCTS.filter((p) => {
    const matchesCategory =
      activeCategory === "Todas" || p.category === activeCategory;
    const matchesQuery =
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  grid.innerHTML = "";
  visible.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card" + (product.stock === 0 ? " product-card--soldout" : "");

    const media = document.createElement("div");
    media.className = "product-card__media";
    media.textContent = product.emoji;
    card.appendChild(media);

    const badge = document.createElement("span");
    badge.className =
      "product-card__badge " +
      (product.stock === 0
        ? "product-card__badge--out"
        : "product-card__badge--in");
    badge.textContent = product.stock === 0 ? "Agotado" : `Stock: ${product.stock}`;
    card.appendChild(badge);

    const title = document.createElement("h3");
    title.className = "product-card__name";
    title.textContent = product.name;
    card.appendChild(title);

    const category = document.createElement("p");
    category.className = "product-card__category";
    category.textContent = product.category;
    card.appendChild(category);

    const description = document.createElement("p");
    description.className = "product-card__description";
    description.textContent = product.description;
    card.appendChild(description);

    const price = document.createElement("p");
    price.className = "product-card__price";
    price.textContent = formatPrice.format(product.price);
    card.appendChild(price);

    grid.appendChild(card);
  });

  emptyState.hidden = visible.length > 0;
  productCount.textContent = `${visible.length} producto${visible.length === 1 ? "" : "s"}`;
}

searchInput.addEventListener("input", renderProducts);

yearEl.textContent = new Date().getFullYear();
renderFilters();
renderProducts();
