
let cart = [];

const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
const orderTotal = document.getElementById("order-total");

// Update Cart
function updateCart() {
    cartItems.innerHTML = "";
    let grandTotal = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {
        let amount = item.price * item.quantity;
        grandTotal += amount;

        cartItems.innerHTML += `
            <p>
                ${item.name} × ${item.quantity}
                - ₹${amount}
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;
    });

    total.innerText = grandTotal;
    orderTotal.innerText = grandTotal;
}

// Add to Cart
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", function () {
        let dessert = this.closest(".dessert");
        let name = dessert.dataset.name;
        let price = Number(dessert.dataset.price);
        let quantity = Number(dessert.querySelector(".quantity").value);

        if (quantity < 1) return;

        let existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ name, price, quantity });
        }

        updateCart();
        alert(name + " added to cart!");
    });
});

// Buy Now
document.querySelectorAll(".buy-btn").forEach(button => {
    button.addEventListener("click", function () {
        let dessert = this.closest(".dessert");
        let name = dessert.dataset.name;
        let price = Number(dessert.dataset.price);
        let quantity = Number(dessert.querySelector(".quantity").value);

        if (quantity < 1) return;

        cart = [{ name, price, quantity }];
        updateCart();

        document.getElementById("order").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Remove Cart Item
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Proceed to Order
document.getElementById("order-btn").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Please add a dessert to your cart!");
        return;
    }

    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });
});

// Confirm Order
document.getElementById("order-form").addEventListener("submit", function (event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("customer-name").value;
    let grandTotal = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    document.getElementById("order-message").innerHTML =
        "<h3>Thank you, " + name + "!</h3>" +
        "<p>Your order has been confirmed.</p>" +
        "<p>Total Amount: ₹" + grandTotal + "</p>";

    cart = [];
    updateCart();
    this.reset();
});
