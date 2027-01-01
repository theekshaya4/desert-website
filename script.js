
let selectedName = "";
let selectedPrice = 0;
let cart = [];

// BUY NOW
document.querySelectorAll(".buy-btn").forEach(button => {
    button.addEventListener("click", () => {
        selectedName = button.dataset.name;
        selectedPrice = Number(button.dataset.price);

        document.getElementById("product-name").innerText = selectedName;
        document.getElementById("product-price").innerText = selectedPrice;
        document.getElementById("quantity").value = 1;
        document.getElementById("total-price").innerText = selectedPrice;

        document.getElementById("order-form").style.display = "block";
        document.getElementById("success-message").style.display = "none";
        document.getElementById("order-box").style.display = "flex";
    });
});

// QUANTITY AND TOTAL
document.getElementById("quantity").addEventListener("input", function() {
    let quantity = Math.max(1, Number(this.value) || 1);
    document.getElementById("total-price").innerText = selectedPrice * quantity;
});

// CLOSE ORDER
document.getElementById("close-order").addEventListener("click", () => {
    document.getElementById("order-box").style.display = "none";
});

// PLACE ORDER
document.getElementById("order-form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("customer-name").value.trim();
    let address = document.getElementById("customer-address").value.trim();
    let phone = document.getElementById("customer-phone").value.trim();
    let quantity = Number(document.getElementById("quantity").value);

    if (!name || !address || !/^[0-9]{10}$/.test(phone) || !Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter valid order details!");
        return;
    }

    document.getElementById("order-form").style.display = "none";
    document.getElementById("success-message").style.display = "block";
});

// ADD TO CART
document.querySelectorAll(".cart-btn").forEach(button => {
    button.addEventListener("click", () => {
        let name = button.dataset.name;
        let price = Number(button.dataset.price);

        let item = cart.find(product => product.name === name);

        if (item) {
            item.quantity++;
        } else {
            cart.push({name, price, quantity: 1});
        }

        updateCart();
        document.getElementById("cart-box").style.display = "block";
        alert(name + " added to cart!");
    });
});

// UPDATE CART
function updateCart() {
    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <p>${item.name} × ${item.quantity} = ₹${item.price * item.quantity}</p>
        `;
    });

    document.getElementById("cart-total").innerText = total;
}

// CART BUY NOW
document.getElementById("cart-buy-btn").addEventListener("click", () => {
    if (cart.length === 0) return;

    selectedName = cart.map(item => item.name + " × " + item.quantity).join(", ");
    selectedPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById("product-name").innerText = selectedName;
    document.getElementById("product-price").innerText = selectedPrice;
    document.getElementById("quantity").value = 1;
    document.getElementById("quantity").disabled = true;
    document.getElementById("total-price").innerText = selectedPrice;

    document.getElementById("order-form").style.display = "block";
    document.getElementById("success-message").style.display = "none";
    document.getElementById("order-box").style.display = "flex";
});

// RESET AFTER SUCCESS
document.getElementById("order-form").addEventListener("submit", function() {
    cart = [];
    updateCart();
    document.getElementById("cart-box").style.display = "none";
});

// ENABLE QUANTITY FOR NORMAL ORDER
document.querySelectorAll(".buy-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.getElementById("quantity").disabled = false;
    });
});
