
// Add to Cart
document.querySelectorAll(".cart-btn").forEach(button => {
    button.addEventListener("click", () => {
        alert("Item added to cart successfully! 🤎");
    });
});

// Buy Now
document.querySelectorAll(".buy-btn").forEach(button => {
  document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".buy-btn").forEach(button => {

        button.addEventListener("click", function () {

            let name = this.dataset.name;
            let price = Number(this.dataset.price);

            let customer = prompt("Enter your name:");
            if (!customer) return;

            let address = prompt("Enter your delivery address:");
            if (!address) return;

            let quantity = Number(prompt("Enter quantity:", "1"));

            if (!Number.isInteger(quantity) || quantity < 1) {
                alert("Enter valid quantity!");
                return;
            }

            let total = price * quantity;

            alert("Order Successfully Placed! 🤎\n" +
                "Dessert: " + name +
                "\nCustomer: " + customer +
                "\nAddress: " + address +
                "\nQuantity: " + quantity +
                "\nTotal: ₹" + total);
        });

    });

});  
