//console.log("script.js conectado");

// 1. Buscamos en la página el lugar donde van las tarjetas
const productsContainer = document.getElementById("productos-container");

// 2. Una función chica que convierte 32000 en "$32.000"
const formatPrice = (price) => `$${price.toLocaleString("es-AR")}`;

// 3. Una función que recibe UN producto y devuelve el HTML de su tarjeta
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

// 4. Una función que recibe TODOS los productos y los dibuja
function renderProducts(products) {
    productsContainer.innerHTML = products.map(createProductCard).join("");
}

// 5. La función principal: pide los datos y los dibuja
async function loadProducts() {
    productsContainer.textContent = "Cargando productos...";

    try {
        const response = await fetch("products.json");

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const products = await response.json();
        renderProducts(products);
    } catch (error) {
        console.error("Error al cargar los productos:", error);
        productsContainer.textContent = "No pudimos cargar los productos. Intentá de nuevo más tarde.";
    }
}

// 6. Ponemos todo en marcha
loadProducts();