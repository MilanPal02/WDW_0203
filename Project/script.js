
// PRODUCT DATABASE

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1499,
        oldPrice: 2499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 1999,
        oldPrice: 2999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Fashion",
        price: 1799,
        oldPrice: 2999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Men's Jacket",
        category: "Fashion",
        price: 2499,
        oldPrice: 3499,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },
    {
        id: 5,
        name: "Backpack",
        category: "Accessories",
        price: 999,
        oldPrice: 1599,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 6,
        name: "Sunglasses",
        category: "Accessories",
        price: 699,
        oldPrice: 1199,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 7,
        name: "Coffee Mug",
        category: "Home",
        price: 299,
        oldPrice: 499,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500"
    },
    {
        id: 8,
        name: "Laptop",
        category: "Electronics",
        price: 45999,
        oldPrice: 52999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    }
];

// LOAD SAVED DATA

let cart = JSON.parse(localStorage.getItem("shopCart")) || [];

let favorites =
    JSON.parse(localStorage.getItem("shopFavorites")) || [];

let currentCategory = "All";
let currentSearch = "";

// SAVE DATA

function saveData() {
    localStorage.setItem("shopCart", JSON.stringify(cart));
    localStorage.setItem(
        "shopFavorites",
        JSON.stringify(favorites)
    );
}

// DISPLAY PRODUCTS

function displayProducts(list = products, containerId = "productContainer") {

    const container = document.getElementById(containerId);

    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = "<p>No products found!</p>";
        return;
    }

    container.innerHTML = list.map(product => `

        <div class="product-card">

            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <div class="price">
                ₹${product.price}
                <span class="old-price">
                    ₹${product.oldPrice}
                </span>
            </div>

            <button class="add-btn"
                onclick="addToCart(${product.id})">
                Add to Cart
            </button>

            <button class="fav-btn"
                onclick="toggleFavorite(${product.id})">
                ${favorites.includes(product.id)
                    ? "❤️"
                    : "🤍"}
            </button>

        </div>

    `).join("");
}

// ADD TO CART

function addToCart(id) {

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    saveData();
    updateCart();

    alert("Product added to cart!");
}

// REMOVE FROM CART

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveData();
    updateCart();
}

// CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    saveData();
    updateCart();
}

// UPDATE CART

function updateCart() {

    const container = document.getElementById("cartItems");

    let subtotal = 0;

    container.innerHTML = "";

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const itemTotal = product.price * item.quantity;

        subtotal += itemTotal;

        container.innerHTML += `

            <div class="cart-item">

                <img src="${product.image}"
                     alt="${product.name}">

                <div>
                    <h3>${product.name}</h3>
                    <p>₹${product.price}</p>
                </div>

                <div>
                    <button class="quantity-btn"
                        onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    ${item.quantity}

                    <button class="quantity-btn"
                        onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>
                </div>

                <strong>₹${itemTotal}</strong>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>

        `;
    });

    if (cart.length === 0) {
        container.innerHTML = "<h3>Your cart is empty!</h3>";
    }

    const delivery = subtotal === 0 || subtotal >= 999
        ? 0 : 49;

    document.getElementById("subtotal").innerText =
        "₹" + subtotal;

    document.getElementById("delivery").innerText =
        "₹" + delivery;

    document.getElementById("total").innerText =
        "₹" + (subtotal + delivery);

    document.getElementById("cartCount").innerText =
        cart.reduce((sum, item) => sum + item.quantity, 0);
}

// FAVOURITES

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);

    }

    saveData();
    updateFavorites();
    displayProducts(getFilteredProducts());
}

function updateFavorites() {

    const favoriteProducts = products.filter(
        product => favorites.includes(product.id)
    );

    document.getElementById("favCount").innerText =
        favorites.length;

    displayProducts(favoriteProducts, "favoriteContainer");
}

// SEARCH

function searchProducts() {

    currentSearch = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    showSection("home");

    displayProducts(getFilteredProducts());
}

document.getElementById("searchInput")
    .addEventListener("input", searchProducts);

function getFilteredProducts() {

    return products.filter(product => {

        const matchesCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(currentSearch) ||
            product.category.toLowerCase().includes(currentSearch);

        return matchesCategory && matchesSearch;
    });
}

// CATEGORY FILTER

function filterCategory(category) {

    currentCategory = category;

    showSection("home");

    displayProducts(getFilteredProducts());
}

// NAVIGATION

function showSection(section) {

    document.getElementById("home").classList.remove("hidden");

    document.getElementById("products").classList.add("hidden");
    document.getElementById("favorites").classList.add("hidden");
    document.getElementById("cart").classList.add("hidden");

    if (section === "home") {

        document.getElementById("products")
            .classList.remove("hidden");

        displayProducts(getFilteredProducts());

    } else if (section === "favorites") {

        document.getElementById("home").classList.add("hidden");

        document.getElementById("favorites")
            .classList.remove("hidden");

        updateFavorites();

    } else if (section === "cart") {

        document.getElementById("home").classList.add("hidden");

        document.getElementById("cart")
            .classList.remove("hidden");

        updateCart();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// SCROLL TO PRODUCTS

function scrollToProducts() {

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

// CHECKOUT

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");
        return;

    }

    const total = cart.reduce((sum, item) => {

        const product = products.find(p => p.id === item.id);

        return sum + product.price * item.quantity;

    }, 0);

    const delivery = total >= 999 ? 0 : 49;

    const finalAmount = total + delivery;

    const confirmOrder = confirm(
        "Your order total is ₹" + finalAmount +
        ". Do you want to place this demo order?"
    );

    if (confirmOrder) {

        alert(
            "Congratulations! Your demo order has been placed successfully!"
        );

        cart = [];

        saveData();
        updateCart();
    }
}

// INITIALIZE WEBSITE

displayProducts();
updateCart();
updateFavorites();
