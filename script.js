let cartCount = 0;

function addToCart(product) {

    cartCount++;

    document.getElementById("cart").innerText =
        "Cart: " + cartCount + " items";

    alert(product + " added to cart!");
}