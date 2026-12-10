// ===============================
// TECHWORLD PRODUCTS
// ===============================

const products = [
    {
        id: 1,
        name: "Wireless Earbuds Pro",
        price: 1799,
        oldPrice: 2999,
        image: "images/earbuds.jpg"
    },
    {
        id: 2,
        name: "Smart Watch Series 9",
        price: 2999,
        oldPrice: 4599,
        image: "images/smartwatch.jpg"
    },
    {
        id: 3,
        name: "Premium Smartphone",
        price: 45999,
        oldPrice: 52999,
        image: "images/phone.jpg"
    },
    {
        id: 4,
        name: "Fast Charger 33W",
        price: 699,
        oldPrice: 999,
        image: "images/charger.jpg"
    },
    {
        id: 5,
        name: "Power Bank 20000mAh",
        price: 1099,
        oldPrice: 1999,
        image: "images/powerbank.jpg"
    },
    {
        id: 6,
        name: "Wireless Headphones",
        price: 2499,
        oldPrice: 3499,
        image: "images/headphones.jpg"
    },
    {
        id: 7,
        name: "Premium Mobile Cover",
        price: 499,
        oldPrice: 999,
        image: "images/cover.jpg"
    },
    {
        id: 8,
        name: "Bluetooth Speaker",
        price: 1999,
        oldPrice: 2999,
        image: "images/speaker.jpg"
    },
    {
        id: 9,
        name: "Fast Charging Cable",
        price: 399,
        oldPrice: 699,
        image: "images/cable.jpg"
    },
    {
        id: 10,
        name: "Everyday Smartphone",
        price: 32999,
        oldPrice: 37999,
        image: "images/phone2.jpg"
    }
];


// ===============================
// PRICE FORMAT
// ===============================

function formatPrice(price) {
    return "Rs. " + price.toLocaleString("en-PK");
}


// ===============================
// DISPLAY PRODUCTS
// ===============================

function showProducts(productList = products) {

    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    productGrid.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <div class="rating">★★★★★</div>

            <div class="price">
                ${formatPrice(product.price)}
                <span class="old-price">
                    ${formatPrice(product.oldPrice)}
                </span>
            </div>

            <button class="buy-btn" data-id="${product.id}">
                Buy Now →
            </button>
        `;

        productGrid.appendChild(card);

    });

    productGrid.querySelectorAll(".buy-btn").forEach(button => {

        button.addEventListener("click", () => {
            buyNow(Number(button.dataset.id));
        });

    });

}


// ===============================
// BUY NOW
// ===============================

function buyNow(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    localStorage.setItem("selectedProduct", JSON.stringify(product));

    window.location.href = "checkout.html";
}


// ===============================
// PRODUCT SEARCH
// ===============================

function searchProducts() {

    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    showProducts(filteredProducts);

}


// ===============================
// START WEBSITE
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    showProducts();

    const searchButton = document.getElementById("searchBtn");

    const searchInput = document.getElementById("searchInput");

    if (searchButton) {
        searchButton.addEventListener("click", searchProducts);
    }

    if (searchInput) {
        searchInput.addEventListener("input", searchProducts);
    }

});