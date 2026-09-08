let total = 0;


// ADD TO CART

function addToCart(productName, price){

  const cartItems =
    document.getElementById("cart-items");

  const li =
    document.createElement("li");

  li.innerText =
    `${productName} - ₹${price}`;

  cartItems.appendChild(li);

  total += price;

  document.getElementById("total-price")
    .innerText = `Total: ₹${total}`;
}



// PLACE ORDER

function placeOrder(){

  if(total === 0){

    alert("Cart is Empty!");

  } else {

    alert("Order Placed Successfully!");

    document.getElementById("cart-items")
      .innerHTML = "";

    total = 0;

    document.getElementById("total-price")
      .innerText = "Total: ₹0";
  }
}

// CONTACT FORM FUNCTION

document.getElementById("contactForm").addEventListener("submit", function(e){

  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let message = document.getElementById("message").value;

  if(name === "" || email === "" || phone === "" || message === ""){
    alert("Please fill all fields");
    return;
  }

  document.getElementById("msg").innerText =
    "Message sent successfully! 🌱";

  document.getElementById("contactForm").reset();
});

// Footer JavaScript

document.addEventListener("DOMContentLoaded", () => {
  console.log("Agro Fertilizer Shop Footer Loaded");
});