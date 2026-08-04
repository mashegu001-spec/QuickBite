let total = 0;

function addToCart(food, price){
    const cart = document.getElementById("cart");

    const item = document.createElement("li");
    item.textContent = food + " - ₦" + price;

    cart.appendChild(item);

    total += price;
    document.getElementById("total").textContent = total;
}

function placeOrder(){
    alert("Thank you! Your order has been placed.");
}