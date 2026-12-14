
// Product data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 5,
        name: "Sunglasses",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 6,
        name: "Camera",
        price: 4999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    }
];

let cart = [];

// Display products dynamically
function displayProducts() {
    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}"
                 alt="${product.name}"
                 onerror="this.onerror=null;this.src='https://placehold.co/400x250/e2e8f0/334155?text=Product+Image'">

            <h3>${product.name}</h3>

            <p class="price">₹${product.price.toLocaleString("en-IN")}</p>

            <button class="add-btn"
                onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

// Add product to cart
function addToCart(id) {
    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Update cart
function updateCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>
                    ${item.name} × ${item.quantity}
                </span>

                <strong>
                    ₹${(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    document.getElementById("cart-count").textContent = count;

    document.getElementById("cart-total").textContent =
        "₹" + total.toLocaleString("en-IN");
}

// Remove product
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Scroll to cart
function scrollToCart() {
    document.getElementById("cart-section").scrollIntoView({
        behavior: "smooth"
    });
}

// Open checkout modal
function openCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add products.");
        return;
    }

    const modal = document.getElementById("checkout-modal");
    const checkoutItems = document.getElementById("checkout-items");

    let total = 0;

    checkoutItems.innerHTML = cart.map(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        return `
            <div class="checkout-row">
                ${item.name} × ${item.quantity}
                <strong> - ₹${subtotal.toLocaleString("en-IN")}</strong>
            </div>
        `;
    }).join("");

    document.getElementById("checkout-total").textContent =
        "₹" + total.toLocaleString("en-IN");

    modal.style.display = "flex";
}

// Close modal
function closeCheckout() {
    document.getElementById("checkout-modal").style.display = "none";
}

// Confirm order preview
function confirmOrder() {
    alert("Thank you for visiting Priya's Store! 🎉");

    cart = [];
    updateCart();
    closeCheckout();
}

// Close modal when clicking outside
window.addEventListener("click", function(event) {
    const modal = document.getElementById("checkout-modal");

    if (event.target === modal) {
        closeCheckout();
    }
});

// Initial display
displayProducts();
updateCart();
