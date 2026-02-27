const products = [
    {
        id: "macbook-pro-14",
        name: "MacBook Pro 14",
        brand: "Apple",
        category: "computadoras",
        price: "$42.999",
        img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200",
        description: "Laptop premium para edicion, desarrollo y productividad de alto nivel.",
        details: "Pantalla de alta definicion, gran rendimiento y autonomia para trabajo continuo.",
        stock: 9,
        rating: 4.8,
        vendor: {
            name: "NovaTech Store",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300",
            profile: "https://example.com/vendors/novatech"
        }
    },
    {
        id: "rog-strix-g16",
        name: "ROG Strix G16",
        brand: "ASUS",
        category: "computadoras",
        price: "$35.999",
        img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1200",
        description: "Portatil gamer con alto rendimiento para juegos y tareas exigentes.",
        details: "Procesador potente, buen sistema termico y pantalla fluida para gaming.",
        stock: 7,
        rating: 4.7,
        vendor: {
            name: "Orbit Devices",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
            profile: "https://example.com/vendors/orbit-devices"
        }
    },
    {
        id: "dell-xps-15",
        name: "Dell XPS 15",
        brand: "Dell",
        category: "computadoras",
        price: "$33.999",
        img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200",
        description: "Diseno compacto con pantalla de alta calidad para trabajo creativo.",
        details: "Equipo premium con gran construccion y rendimiento estable para productividad.",
        stock: 6,
        rating: 4.6,
        vendor: {
            name: "Byte Market",
            image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=300",
            profile: "https://example.com/vendors/byte-market"
        }
    },
    {
        id: "samsung-s24-ultra",
        name: "Samsung S24 Ultra",
        brand: "Samsung",
        category: "celulares",
        price: "$28.999",
        img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=1200",
        description: "Smartphone de gama alta con camara avanzada y excelente autonomia.",
        details: "Camara profesional, pantalla brillante y gran rendimiento para uso intensivo.",
        stock: 12,
        rating: 4.9,
        vendor: {
            name: "Galaxy Hub",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
            profile: "https://example.com/vendors/galaxy-hub"
        }
    },
    {
        id: "xiaomi-14",
        name: "Xiaomi 14",
        brand: "Xiaomi",
        category: "celulares",
        price: "$17.499",
        img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=1200",
        description: "Celular equilibrado en potencia, pantalla y precio.",
        details: "Relacion precio calidad muy competitiva para uso diario y multimedia.",
        stock: 15,
        rating: 4.5,
        vendor: {
            name: "Mobile Point",
            image: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=300",
            profile: "https://example.com/vendors/mobile-point"
        }
    },
    {
        id: "motorola-edge-40",
        name: "Motorola Edge 40",
        brand: "Motorola",
        category: "celulares",
        price: "$14.399",
        img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200",
        description: "Equipo ligero y fluido para uso diario con buena bateria.",
        details: "Diseno comodo, buen rendimiento y bateria confiable durante todo el dia.",
        stock: 11,
        rating: 4.4,
        vendor: {
            name: "Andromeda Shop",
            image: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=300",
            profile: "https://example.com/vendors/andromeda-shop"
        }
    }
];

const detail = document.getElementById("productDetail");
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const product = products.find((item) => item.id === id);

function buildGallery(baseImage) {
    return [
        `${baseImage}&sat=-10`,
        `${baseImage}&sat=10&contrast=5`,
        `${baseImage}&sat=20&brightness=5`
    ];
}

function renderStars(value) {
    const rounded = Math.round(value);
    return "★".repeat(rounded) + "☆".repeat(5 - rounded);
}

function initDetailInteractions() {
    const mainImage = document.getElementById("detailMainImage");
    const thumbButtons = detail.querySelectorAll(".detail-thumb");
    const qtyValue = document.getElementById("qtyValue");
    const minusBtn = document.getElementById("qtyMinus");
    const plusBtn = document.getElementById("qtyPlus");

    thumbButtons.forEach((button) => {
        button.addEventListener("click", () => {
            mainImage.src = button.dataset.image;
            thumbButtons.forEach((thumb) => thumb.classList.remove("active"));
            button.classList.add("active");
        });
    });

    minusBtn.addEventListener("click", () => {
        const current = Number(qtyValue.textContent);
        qtyValue.textContent = current > 1 ? current - 1 : 1;
    });

    plusBtn.addEventListener("click", () => {
        const current = Number(qtyValue.textContent);
        qtyValue.textContent = current + 1;
    });
}

if (!product) {
    detail.innerHTML = `
    <section class="detail-card">
        <p class="results no-results">No encontramos ese producto. Vuelve al catalogo para seleccionar otro.</p>
    </section>
    `;
} else {
    const gallery = buildGallery(product.img);

    detail.innerHTML = `
    <section class="detail-card detail-card-upgraded">
        <div class="detail-gallery">
            <div class="detail-main-media">
                <img src="${gallery[0]}" alt="${product.name}" class="detail-image" id="detailMainImage">
            </div>

            <div class="detail-thumb-row">
                ${gallery
                    .map(
                        (image, index) => `
                    <button class="detail-thumb ${index === 0 ? "active" : ""}" data-image="${image}" type="button">
                        <img src="${image}" alt="Vista ${index + 1} de ${product.name}">
                    </button>
                `
                    )
                    .join("")}
            </div>

            <div class="detail-extra-box">
                <h4>Detalles del producto</h4>
                <p>${product.details}</p>
            </div>
        </div>

        <aside class="detail-info detail-side">
            <span class="brand-label">${product.brand}</span>
            <h1>${product.name}</h1>
            <p class="detail-description">${product.description}</p>

            <div class="detail-meta-block">
                <p class="detail-label">Precio</p>
                <p class="price">${product.price}</p>
            </div>

            <div class="detail-meta-block">
                <p class="detail-label">Stock disponible</p>
                <div class="qty-control">
                    <button id="qtyMinus" type="button">-</button>
                    <span id="qtyValue">1</span>
                    <button id="qtyPlus" type="button">+</button>
                </div>
                <small>${product.stock} unidades</small>
            </div>

            <div class="detail-meta-block">
                <p class="detail-label">Calificacion</p>
                <p class="detail-rating">${renderStars(product.rating)} <span>${product.rating.toFixed(1)}</span></p>
            </div>

            <div class="vendor-row">
                <img src="${product.vendor.image}" alt="${product.vendor.name}">
                <a href="${product.vendor.profile}" target="_blank" rel="noopener noreferrer">${product.vendor.name}</a>
            </div>

            <div class="detail-actions">
                <a href="pago.html" class="add-btn">Comprar ahora</a>
                <a href="carrito.html" class="view-btn">Agregar al carrito</a>
            </div>
        </aside>
    </section>
    `;

    initDetailInteractions();
}
