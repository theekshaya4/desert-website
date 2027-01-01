
let total = 0;

function addToCart(food, price) {

    total = total + price;

    alert(food + " added to cart!");

    document.getElementById("total").innerHTML =
        "Total Amount: Rs." + total;
}

function placeOrder() {

    if (total == 0) {
        alert("Please select your food!");
    }
    else {
        alert("Thank you for ordering!");
        total = 0;

        document.getElementById("total").innerHTML =
            "Total Amount: Rs.0";
    }
}
