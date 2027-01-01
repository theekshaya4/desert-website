document.querySelectorAll('.buy-btn').forEach(button => {

    button.addEventListener('click', function() {

        let name = this.dataset.name;
        let price = Number(this.dataset.price);

        let quantity = prompt("Enter Quantity:", "1");

        if (quantity === null) return;

        quantity = Number(quantity);

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("Please enter a valid quantity!");
            return;
        }

        let total = price * quantity;

        alert(
            "🎉 ORDER PLACED SUCCESSFULLY!\n\n" +
            "Dessert: " + name +
            "\nQuantity: " + quantity +
            "\nTotal Price: ₹" + total +
            "\n\nThank you for choosing Daily Drizzle!"
        );

    });

});
