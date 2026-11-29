const CART_KEY = "umbra-cart";

const productsContainer = document.getElementById("productos-container");
const cartCount = document.getElementById("cart-count");
const cartButton = document.getElementById("cart-button");
const cartDialog = document.getElementById("cart-dialog");
const cartClose = document.getElementById("cart-close");
const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartTotal = document.getElementById("cart-total");
const cartMessage = document.getElementById("cart-message");
const checkoutButton = document.getElementById("cart-checkout");
const clearButton = document.getElementById("cart-clear");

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

// ---------- Carrito: datos ----------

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

function getCartTotal(cart) {
    let total = 0;

    for (const { price, quantity } of cart) {
        total += price * quantity;
    }

    return total;
}

function updateCartCount() {
    const cart = getCart();
    let units = 0;

    for (const item of cart) {
        units += item.quantity;
    }

    cartCount.textContent = units;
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
    refreshCart();
}

function changeQuantity(productId, change) {
    const cart = getCart();
    const item = cart.find((i) => i.id === productId);

    if (!item) {
        return;
    }

    item.quantity += change;

    // Si la cantidad llega a 0, el producto sale del carrito
    const updatedCart = cart.filter((i) => i.quantity > 0);

    saveCart(updatedCart);
    refreshCart();
}

function removeFromCart(productId) {
    const updatedCart = getCart().filter((item) => item.id !== productId);

    saveCart(updatedCart);
    refreshCart();
}

function clearCart() {
    localStorage.removeItem(CART_KEY);
    refreshCart();
}

// ---------- Carrito: pantalla ----------

function createCartItem({ id, title, price, image, quantity }) {
    return `
        <li class="cart-item">
            <img src="${image}" alt="" class="cart-item-img">
            <div class="cart-item-info">
                <p class="cart-item-title">${title}</p>
                <p class="cart-item-price">${formatPrice(price)}</p>
                <div class="cart-item-qty">
                    <button type="button" data-action="decrease" data-id="${id}"
                        aria-label="Quitar una unidad de ${title}">-</button>
                    <span>${quantity}</span>
                    <button type="button" data-action="increase" data-id="${id}"
                        aria-label="Agregar una unidad de ${title}">+</button>
                </div>
            </div>
            <div class="cart-item-side">
                <p>${formatPrice(price * quantity)}</p>
                <button type="button" data-action="remove" data-id="${id}"
                    aria-label="Eliminar ${title} del carrito">Eliminar</button>
            </div>
        </li>
    `;
}

function renderCart() {
    const cart = getCart();
    const isEmpty = cart.length === 0;

    cartItems.innerHTML = cart.map(createCartItem).join("");
    cartTotal.textContent = formatPrice(getCartTotal(cart));
    cartEmpty.hidden = !isEmpty;
    checkoutButton.disabled = isEmpty;
    clearButton.disabled = isEmpty;

    if (!isEmpty) {
        cartMessage.textContent = "";
    }
}

function refreshCart() {
    updateCartCount();
    renderCart();
}

// ---------- Eventos ----------

productsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-id]");

    if (!button) {
        return;
    }

    addToCart(Number(button.dataset.id));
});

cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "increase") {
        changeQuantity(id, 1);
    } else if (action === "decrease") {
        changeQuantity(id, -1);
    } else if (action === "remove") {
        removeFromCart(id);
    }
});

cartButton.addEventListener("click", () => cartDialog.showModal());
cartClose.addEventListener("click", () => cartDialog.close());
clearButton.addEventListener("click", clearCart);

checkoutButton.addEventListener("click", () => {
    const total = formatPrice(getCartTotal(getCart()));

    clearCart();
    cartMessage.textContent = `¡Gracias por tu compra! Total: ${total} (compra simulada).`;
});

// ---------- Formulario de contacto ----------

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector("button[type='submit']");

const fields = [
    contactForm.elements.nombre,
    contactForm.elements.email,
    contactForm.elements.mensaje
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Cada validador recibe el texto del campo y devuelve el mensaje de error ("" si está bien)
const validators = {
    nombre: (value) => {
        if (value === "") return "Escribí tu nombre.";
        if (value.length < 2) return "El nombre es muy corto.";
        return "";
    },
    email: (value) => {
        if (value === "") return "Escribí tu email.";
        if (!EMAIL_REGEX.test(value)) return "Revisá el email. Ejemplo: nombre@correo.com";
        return "";
    },
    mensaje: (value) => {
        if (value === "") return "Escribí tu mensaje.";
        if (value.length < 10) return "El mensaje es muy corto (mínimo 10 caracteres).";
        return "";
    }
};

function validateField(input) {
    const message = validators[input.name](input.value.trim());

    document.getElementById(`${input.id}-error`).textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");

    return message === "";
}

fields.forEach((field) => {
    // Validamos al salir del campo...
    field.addEventListener("blur", () => validateField(field));

    // ...y mientras corregís un error, se actualiza solo
    field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") {
            validateField(field);
        }
    });
});

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Validamos los tres campos para mostrar todos los errores juntos
    const results = fields.map(validateField);

    if (results.includes(false)) {
        fields[results.indexOf(false)].focus();
        formStatus.textContent = "";
        return;
    }

    submitButton.disabled = true;
    formStatus.textContent = "Enviando...";

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: { Accept: "application/json" }
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        contactForm.reset();
        formStatus.textContent = "¡Mensaje enviado! Te vamos a responder a la brevedad.";
    } catch (error) {
        console.error("Error al enviar el formulario:", error);
        formStatus.textContent = "No pudimos enviar el mensaje. Probá de nuevo en un momento.";
    } finally {
        submitButton.disabled = false;
    }
});

// ---------- Inicio ----------

refreshCart();
loadProducts();