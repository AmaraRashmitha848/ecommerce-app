let cart = [];

function addToCart(product) {
  cart.push(product);
  renderCart();
}

function renderCart() {
  let cartList = document.getElementById("cartList");

  cartList.innerHTML = "";

  cart.forEach(item => {
    cartList.innerHTML += `<li>${item}</li>`;
  });
}

function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
  } else {
    alert("Order placed successfully!");

    cart = [];

    renderCart();
  }
}