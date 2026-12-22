const products = window.teroProducts;
let selectedCategory = "Todos";
let cart = window.loadTeroCart();

document.getElementById("weeklyMenuTitle").textContent = window.teroWeeklyMenu.label;
document.getElementById("weeklyMenuText").textContent = window.teroWeeklyMenu.message;
const weeklyMenuItems = document.getElementById("weeklyMenuItems");
const weeklyItems = window.teroWeeklyMenu.items;

if (weeklyItems.length) {
  weeklyItems.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    weeklyMenuItems.append(listItem);
  });
  weeklyMenuItems.hidden = false;
}

function renderProducts() {
  const grid = document.getElementById("catalogueGrid");
  const filtered = selectedCategory === "Todos"
    ? products
    : products.filter((product) => product.category === selectedCategory);

  grid.innerHTML = filtered.map((product) => {
    const quantity = cart.find((item) => item.id === product.id)?.quantity || 0;
    const photo = product.photo
      ? `<img src="${product.photo}" alt="${product.name}" loading="lazy" width="640" height="480">`
      : `<span aria-hidden="true">${product.icon}</span>`;
    const imageClass = product.photo ? "dish-image" : "dish-image dish-image-placeholder";
    const imageLabel = product.photo
      ? `${product.name}`
      : `${product.name}; fotografia real por adicionar`;
    return `
      <article class="dish-card">
        <div class="${imageClass}" role="img" aria-label="${imageLabel}">
          ${photo}
        </div>
        <div class="dish-details">
          <p class="dish-category">${product.category}</p>
          <h2>${product.name}</h2>
          <p class="dish-description">${product.description}</p>
          <details class="dish-info">
            <summary>Ingredientes e alergénios (a validar)</summary>
            <dl>
              <div><dt>Ingredientes</dt><dd>${product.ingredients}</dd></div>
              <div><dt>Alergénios</dt><dd>${product.allergens}</dd></div>
              <div><dt>Conservação</dt><dd>${product.storage}</dd></div>
              <div><dt>Preparação</dt><dd>${product.preparation}</dd></div>
            </dl>
          </details>
          <div class="dish-card-footer">
            <strong>${window.formatTeroPrice(product.price)}</strong>
            <button type="button" class="btn btn-primary add-catalogue-product" data-product-id="${product.id}">
              ${quantity ? `Adicionar · ${quantity}` : "Adicionar à encomenda"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".add-catalogue-product").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = button.dataset.productId;
      const item = cart.find((entry) => entry.id === productId);
      if (item) item.quantity += 1;
      else cart.push({ id: productId, quantity: 1 });
      localStorage.setItem("teroCart", JSON.stringify(cart));
      document.getElementById("catalogueFeedback").textContent = `${products.find((product) => product.id === productId).name} adicionado à encomenda demonstrativa.`;
      renderProducts();
    });
  });
}

document.querySelectorAll(".category-button").forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    document.querySelectorAll(".category-button").forEach((entry) => {
      const active = entry === button;
      entry.classList.toggle("active", active);
      entry.setAttribute("aria-pressed", String(active));
    });
    renderProducts();
  });
});

renderProducts();
