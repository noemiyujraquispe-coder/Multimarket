
// LISTA DE PRODUCTOS

const products = [
    {
        id: 1,
        name: "Sofá moderno",
        category: "Muebles",
        price: 1250,
        emoji: "🛋️",
        desc: "Sofá cómodo y elegante para tu sala."
    },
    {
        id: 2,
        name: "Mesa de madera",
        category: "Muebles",
        price: 450,
        emoji: "🪑",
        desc: "Diseño práctico y resistente para el hogar."
    },
    {
        id: 3,
        name: "Desarrollo de página web",
        category: "Programación",
        price: 350,
        emoji: "💻",
        desc: "Diseño de página web para tu negocio."
    },
    {
        id: 4,
        name: "Sistema de inventario",
        category: "Programación",
        price: 600,
        emoji: "🖥️",
        desc: "Control y organización de tus productos."
    },
    {
        id: 5,
        name: "Ramo de flores eternas",
        category: "Detalles",
        price: 80,
        emoji: "💐",
        desc: "Un detalle especial para toda ocasión."
    },
    {
        id: 6,
        name: "Caja de regalo",
        category: "Detalles",
        price: 65,
        emoji: "🎁",
        desc: "Presentación especial para sorprender."
    },
    {
        id: 7,
        name: "Audífonos",
        category: "Tecnología",
        price: 120,
        emoji: "🎧",
        desc: "Accesorio práctico para música y llamadas."
    },
    {
        id: 8,
        name: "Mantenimiento de PC",
        category: "Servicios",
        price: 100,
        emoji: "🔧",
        desc: "Revisión y limpieza básica de equipos."
    }
];

// VARIABLES

let cart = [];
let currentCategory = "Todos";

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");

// MOSTRAR PRODUCTOS

function renderProducts(list = products) {

    productList.innerHTML = "";

    if (list.length === 0) {
        productList.innerHTML =
            '<p class="empty">No se encontraron productos.</p>';
        return;
    }

    list.forEach(product => {

        productList.innerHTML += `
            <article class="card">

                <div class="product-img">
                    ${product.emoji}
                </div>

                <div class="card-body">

                    <span class="tag">
                        ${product.category}
                    </span>

                    <h3>${product.name}</h3>

                    <p class="description">
                        ${product.desc}
                    </p>

                    <div class="price">
                        Bs ${product.price.toFixed(2)}
                    </div>

                    <button class="add"
                        onclick="addToCart(${product.id})">
                        Agregar al carrito
                    </button>

                </div>
            </article>
        `;
    });
}

// FILTRAR CATEGORÍAS

function filterCategory(category) {

    currentCategory = category;

    document.querySelectorAll("#navCategories button")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.category === category
            );
        });

    document.getElementById("catalogTitle").textContent =
        category === "Todos"
            ? "Productos y servicios"
            : category;

    const filtered = category === "Todos"
        ? products
        : products.filter(p => p.category === category);

    renderProducts(filtered);
}

// EVENTO DEL MENÚ

document.getElementById("navCategories")
    .addEventListener("click", event => {

        if (event.target.matches("button[data-category]")) {
            filterCategory(event.target.dataset.category);
        }
    });

// BUSCADOR

function searchProducts() {

    const term = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const filtered = products.filter(product => {

        const matchesCategory =
            currentCategory === "Todos" ||
            product.category === currentCategory;

        const matchesText =
            product.name.toLowerCase().includes(term) ||
            product.category.toLowerCase().includes(term) ||
            product.desc.toLowerCase().includes(term);

        return matchesCategory && matchesText;
    });

    renderProducts(filtered);
}

document.getElementById("searchInput")
    .addEventListener("input", searchProducts);

// AGREGAR AL CARRITO

function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    renderCart();

    alert(product.name + " se agregó al carrito.");
}

// CAMBIAR CANTIDAD

function changeQuantity(id, amount) {

    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    renderCart();
}

// ELIMINAR PRODUCTO

function removeItem(id) {

    cart = cart.filter(p => p.id !== id);

    renderCart();
}

// MOSTRAR CARRITO Y TOTAL

function renderCart() {

    const count = cart.reduce(
        (sum, p) => sum + p.quantity, 0
    );

    const total = cart.reduce(
        (sum, p) => sum + p.price * p.quantity, 0
    );

    document.getElementById("cartCount").textContent = count;

    document.getElementById("cartTotal").textContent =
        "Bs " + total.toFixed(2);

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty">Tu carrito todavía está vacío.</p>';

        return;
    }

    cartItems.innerHTML = cart.map(product => `

        <div class="cart-item">

            <div class="cart-emoji">
                ${product.emoji}
            </div>

            <div>

                <h4>${product.name}</h4>

                <small>
                    Bs ${product.price.toFixed(2)} por unidad
                </small>

                <div class="qty">

                    <button onclick="changeQuantity(${product.id}, -1)">
                        −
                    </button>

                    <strong>${product.quantity}</strong>

                    <button onclick="changeQuantity(${product.id}, 1)">
                        +
                    </button>

                </div>

            </div>

            <div>

                <strong>
                    Bs ${(product.price * product.quantity).toFixed(2)}
                </strong>

                <br>

                <button class="remove"
                    onclick="removeItem(${product.id})">
                    Eliminar
                </button>

            </div>

        </div>

    `).join("");
}

// ABRIR CARRITO

function openCart() {

    document.getElementById("cartPanel")
        .classList.add("open");

    document.getElementById("overlay")
        .classList.add("show");
}

// CERRAR CARRITO

function closeCart() {

    document.getElementById("cartPanel")
        .classList.remove("open");

    document.getElementById("overlay")
        .classList.remove("show");
}

// FINALIZAR PEDIDO

function finishOrder() {

    if (cart.length === 0) {

        alert("Tu carrito está vacío.");

        return;
    }

    const total = cart.reduce(
        (sum, p) => sum + p.price * p.quantity, 0
    );

    const summary = cart.map(p =>
        p.name + " x " + p.quantity
    ).join("\n");

    alert(
        "RESUMEN DEL PEDIDO\n\n" +
        summary +
        "\n\nTotal: Bs " + total.toFixed(2) +
        "\n\nEsta es una demostración académica."
    );

    cart = [];

    renderCart();

    closeCart();
}

// FORMULARIO DE VENDEDORES

document.getElementById("sellerForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        alert(
            "Gracias por tu interés. " +
            "El formulario funciona como demostración académica."
        );

        event.target.reset();
    });

// INICIAR PÁGINA

renderProducts();

renderCart();
