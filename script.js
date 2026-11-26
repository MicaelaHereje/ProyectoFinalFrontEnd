const CART_KEY = "umbra-cart";

const productsContainer = document.getElementById("productos-container");
const cartCount = document.getElementById("cart-count");

let allProducts = [];

const formatPrice = (price) => `$${price.toLocaleString("es-AR")}`;

// ---------- Productos ----------

function createProductCard({ id, title, price, image }) {
    return `
        <article class="producto">
            <img src="${image}" alt="${title}" loading="lazy">
            <h3>${title}</h3>
            <p class="precio">${formatPrice(price)}</p>
            <button type="button" class="btn btn-solid" data-id="${id}">
                Agregar al carrito<span class="sr-only">: ${title}</span>
            </button>
        </article>
    `;
}

function renderProducts(products) {
    productsContainer.innerHTML = products.map(createProductCard).join("");
}

async function loadProducts() {
    productsContainer.textContent = "Cargando productos...";

    try {
        const response = await fetch("products.json");

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const products = await response.json();
        allProducts = products;
        renderProducts(products);
    } catch (error) {
        console.error("Error al cargar los productos:", error);
        productsContainer.textContent = "No pudimos cargar los productos. Intentá de nuevo más tarde.";
    }
}

// ---------- Carrito ----------

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    let total = 0;

    for (const item of cart) {
        total += item.quantity;
    }

    cartCount.textContent = total;
}

function addToCart(productId) {
    const product = allProducts.find((p) => p.id === productId);

    if (!product) {
        return;
    }

    const cart = getCart();
    const existing = cart.find((item) => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);
    updateCartCount();
}

productsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-id]");

    if (!button) {
        return;
    }

    addToCart(Number(button.dataset.id));
});

// ---------- Inicio ----------

updateCartCount();
loadProducts();