const products = [
    {
        id: "macbook-pro-14",
        name: "MacBook Pro 14",
        brand: "Apple",
        category: "computadoras",
        price: "$42.999",
        img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200",
        description: "Laptop premium para edicion, desarrollo y productividad de alto nivel.",
        offer: true
    },
    {
        id: "rog-strix-g16",
        name: "ROG Strix G16",
        brand: "ASUS",
        category: "computadoras",
        price: "$35.999",
        img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1200",
        description: "Portatil gamer con alto rendimiento para juegos y tareas exigentes.",
        offer: false
    },
    {
        id: "dell-xps-15",
        name: "Dell XPS 15",
        brand: "Dell",
        category: "computadoras",
        price: "$33.999",
        img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200",
        description: "Diseno compacto con pantalla de alta calidad para trabajo creativo.",
        offer: true
    },
    {
        id: "samsung-s24-ultra",
        name: "Samsung S24 Ultra",
        brand: "Samsung",
        category: "celulares",
        price: "$28.999",
        img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=1200",
        description: "Smartphone de gama alta con camara avanzada y excelente autonomia.",
        offer: true
    },
    {
        id: "xiaomi-14",
        name: "Xiaomi 14",
        brand: "Xiaomi",
        category: "celulares",
        price: "$17.499",
        img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=1200",
        description: "Celular equilibrado en potencia, pantalla y precio.",
        offer: false
    },
    {
        id: "motorola-edge-40",
        name: "Motorola Edge 40",
        brand: "Motorola",
        category: "celulares",
        price: "$14.399",
        img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200",
        description: "Equipo ligero y fluido para uso diario con buena bateria.",
        offer: true
    }
];

const container = document.getElementById("productContainer");
const cartCount = document.getElementById("cartCount");
const resultsCount = document.getElementById("resultsCount");
const offersNotice = document.getElementById("offersNotice");
const exitOffersBtn = document.getElementById("exitOffersBtn");
const searchInput = document.getElementById("searchInput");
const clearFiltersBtn = document.getElementById("clearFilters");
const specialOffersBtn = document.getElementById("specialOffersBtn");
const brandSelect = document.getElementById("brandSelect");
const sortSelect = document.getElementById("sortSelect");
const categoryButtons = document.querySelectorAll("[data-category]");

const activeFilters = {
    search: "",
    category: "all",
    sort: "none",
    brand: "",
    offers: false
};

let cart = 0;

function normalizeText(value) {
    return value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function parsePrice(value) {
    return Number(value.replace(/[^\d]/g, ""));
}

function promoCardTemplate() {
    return `
    <article class="promo-card">
        <div class="promo-content">
            <p class="promo-tag">BITCLICK SPACE DEALS</p>
            <h3>Ofertas especiales</h3>
            <p>Precios rebajados en equipos seleccionados por tiempo limitado.</p>
            <button class="promo-offers-btn" type="button">Ver ofertas</button>
        </div>
    </article>
    `;
}

function productCardTemplate(product) {
    return `
    <article class="card">
        <div class="card-head">
            <div class="brand-label">${product.brand}</div>
            ${product.offer ? '<span class="offer-badge">Oferta</span>' : ""}
        </div>
        <img src="${product.img}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="card-desc">${product.description}</p>
        <div class="price">${product.price}</div>
        <div class="card-actions">
            <button class="add-btn" onclick="addToCart()">Agregar</button>
            <a class="view-btn" href="producto.html?id=${product.id}">Ver mas</a>
        </div>
    </article>
    `;
}

function displayProducts(list) {
    container.innerHTML = "";

    if (!list.length) {
        container.innerHTML = '<p class="results no-results">No hay productos para esos filtros.</p>';
        resultsCount.textContent = "0 productos encontrados";
        return;
    }

    const cards = list.map((product) => productCardTemplate(product));

    if (!activeFilters.offers && cards.length >= 3) {
        cards.splice(1, 0, promoCardTemplate());
    }

    container.innerHTML = cards.join("");
    resultsCount.textContent = `${list.length} productos encontrados`;
}

function applyFilters() {
    let filtered = [...products];

    if (activeFilters.category !== "all") {
        filtered = filtered.filter((product) => product.category === activeFilters.category);
    }

    if (activeFilters.brand) {
        filtered = filtered.filter((product) => product.brand === activeFilters.brand);
    }

    if (activeFilters.offers) {
        filtered = filtered.filter((product) => product.offer);
    }

    if (activeFilters.search) {
        const query = normalizeText(activeFilters.search);
        filtered = filtered.filter((product) => {
            const searchable = normalizeText(`${product.name} ${product.brand}`);
            return searchable.includes(query);
        });
    }

    if (activeFilters.sort === "asc") {
        filtered.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (activeFilters.sort === "desc") {
        filtered.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }

    displayProducts(filtered);
}

function updateActiveStates() {
    categoryButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.category === activeFilters.category);
    });

    specialOffersBtn.classList.toggle("active", activeFilters.offers);
    offersNotice.hidden = !activeFilters.offers;
    document.body.classList.toggle("offers-mode", activeFilters.offers);
    brandSelect.value = activeFilters.brand;
    sortSelect.value = activeFilters.sort;
}

// simple auth UI update (muestra login o saludo)
function updateAuthState() {
    const loginLink = document.getElementById('loginLink');
    const userGreeting = document.getElementById('userGreeting');
    const userNameSpan = document.getElementById('userName');

    const nombre = localStorage.getItem('nombre');
    if (nombre) {
        if (loginLink) loginLink.style.display = 'none';
        if (userGreeting) {
            userGreeting.style.display = 'inline';
            userNameSpan.textContent = nombre;
        }
    } else {
        if (loginLink) loginLink.style.display = '';
        if (userGreeting) userGreeting.style.display = 'none';
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('nombre');
    localStorage.removeItem('esVendedor');
    updateAuthState();
    window.location.href = 'index.html';
}

// attach logout handler on load
window.addEventListener('load', () => {
    updateAuthState();
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
});

function resetFilters() {
    activeFilters.search = "";
    activeFilters.category = "all";
    activeFilters.sort = "none";
    activeFilters.brand = "";
    activeFilters.offers = false;
    searchInput.value = "";
    updateActiveStates();
    applyFilters();
}

function addToCart() {
    cart += 1;
    cartCount.textContent = cart;
}

categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeFilters.category = button.dataset.category;
        updateActiveStates();
        applyFilters();
    });
});

specialOffersBtn.addEventListener("click", () => {
    activeFilters.offers = !activeFilters.offers;
    updateActiveStates();
    applyFilters();
});

brandSelect.addEventListener("change", (event) => {
    activeFilters.brand = event.target.value;
    applyFilters();
});

sortSelect.addEventListener("change", (event) => {
    activeFilters.sort = event.target.value;
    applyFilters();
});

searchInput.addEventListener("input", (event) => {
    activeFilters.search = event.target.value.trim();
    applyFilters();
});

clearFiltersBtn.addEventListener("click", resetFilters);
exitOffersBtn.addEventListener("click", () => {
    activeFilters.offers = false;
    updateActiveStates();
    applyFilters();
});

container.addEventListener("click", (event) => {
    if (event.target.classList.contains("promo-offers-btn")) {
        activeFilters.offers = true;
        updateActiveStates();
        applyFilters();
    }
});

updateActiveStates();
applyFilters();

