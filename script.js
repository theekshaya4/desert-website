
let cart = [];

const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
const orderTotal = document.getElementById("order-total");

// UPDATE CART
function updateCart() {
    cartItems.innerHTML = "";
    let grandTotal = 0;
    let count = 0;

    cart.forEach((item, index) => {
        let amount = item.price * item.quantity;
        grandTotal += amount;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>₹${item.price} × ${item.quantity} = ₹${amount}</p>
                <button onclick="changeQty(${index}, -1)">−</button>
                ${item.quantity}
                <button onclick="changeQty(${index}, 1)">+</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    total.innerText = grandTotal;
    orderTotal.innerText = grandTotal;

    document.querySelector('a[href="#cart"]').innerText =
        `Cart 🛒 (${count})`;
}

// ADD TO CART
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", function () {

        let dessert = this.closest(".dessert");
        let name = dessert.dataset.name;
        let price = Number(dessert.dataset.price);
        let quantity = Number(dessert.querySelector(".quantity").value);

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("Enter a valid quantity!");
            return;
        }

        let item = cart.find(i => i.name === name);

        if (item) {
            item.quantity += quantity;
        } else {
            cart.push({ name, price, quantity });
        }

        updateCart();
        alert("Added to Cart!");
    });
});

// BUY NOW
document.querySelectorAll(".buy-btn").forEach(button => {
    button.addEventListener("click", function () {

        let dessert = this.closest(".dessert");
        let name = dessert.dataset.name;
        let price = Number(dessert.dataset.price);
        let quantity = Number(dessert.querySelector(".quantity").value);

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("Enter a valid quantity!");
            return;
        }

        cart = [{ name, price, quantity }];
        updateCart();

        document.getElementById("cart").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// CHANGE QUANTITY
function changeQty(index, value) {
    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// REMOVE ITEM
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// CART NAVIGATION
document.querySelector('a[href="#cart"]').addEventListener("click", function(event) {
    event.preventDefault();

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
});

// PROCEED TO ORDER
document.getElementById("order-btn").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });
});

// CONFIRM ORDER
document.getElementById("order-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("customer-name").value.trim();
    let address = document.getElementById("address").value.trim();

    if (!name || !address) {
        alert("Enter your name and address!");
        return;
    }

    let amount = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    document.getElementById("order-message").innerHTML = `
        <h3>Thank You, ${name}!</h3>
        <p>Your order is confirmed!</p>
        <p>Address: ${address}</p>
        <h3>Total Amount: ₹${amount}</h3>
    `;

    cart = [];
    updateCart();
    this.reset();
});

updateCart();
