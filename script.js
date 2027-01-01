
// Add to Cart
document.querySelectorAll(".cart-btn").forEach(button => {
    button.addEventListener("click", () => {
        alert("Item added to cart successfully! 🤎");
    });
});

// Buy Now
document.querySelectorAll(".buy-btn").forEach(button => {
    button.addEventListener("click", () => {

        let name = button.dataset.name;
        let price = Number(button.dataset.price);

        let customer = prompt("Enter your name:");

        if (!customer || !customer.trim()) return;

        let address = prompt("Enter your delivery address:");

        if (!address || !address.trim()) return;

        let quantity = prompt("Enter quantity:", "1");
        quantity = Number(quantity);

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("Please enter a valid quantity!");
            return;
        }

        let total = price * quantity;

        alert(
            "Order Successfully Placed! 🤎\n\n" +
            "Dessert: " + name +
            "\nCustomer: " + customer +
            "\nAddress: " + address +
            "\nQuantity: " + quantity +
            "\nTotal Price: ₹" + total +
            "\n\nThank you for ordering at Daily Drizzle!"
        );
    });
});
