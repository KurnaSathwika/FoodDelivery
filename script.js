let total = 0;
const cartTotal = document.getElementById("cartTotal");
const paymentOptionsDiv = document.getElementById("paymentOptions");
const paymentActionDiv = document.getElementById("paymentAction");
const checkoutBtn = document.getElementById("checkoutBtn");
const resetBtn = document.getElementById("resetBtn");

// ----------------------- ADD TO CART -----------------------
document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", function () {
    const price = parseInt(this.parentElement.getAttribute("data-price"));
    total += price;
    cartTotal.textContent = total;
  });
});

// -------------------- ABSTRACT FACTORY FOR PAYMENT --------------------
const paymentMethodsData = [
  { id: "upi", name: "UPI", img: "https://cdn-icons-png.flaticon.com/512/5968/5968381.png", buttonText: "Pay via UPI" },
  { id: "wallet", name: "Wallet", img: "https://cdn-icons-png.flaticon.com/512/2972/2972557.png", buttonText: "Pay via Wallet" },
  { id: "cod", name: "Cash on Delivery", img: "https://cdn-icons-png.flaticon.com/512/2331/2331943.png", buttonText: "Pay on Delivery" },
  { id: "card", name: "Credit Card", img: "https://cdn-icons-png.flaticon.com/512/633/633611.png", buttonText: "Pay with Card" },
];

let selectedPaymentMethod = null;

function renderPaymentOptions() {
  paymentOptionsDiv.innerHTML = "";
  paymentMethodsData.forEach(method => {
    const card = document.createElement("div");
    card.className = "payment-card";
    card.innerHTML = `<img src="${method.img}" alt="${method.name}" /><p>${method.name}</p>`;
    card.onclick = () => selectPaymentMethod(method);
    paymentOptionsDiv.appendChild(card);
  });
}

function selectPaymentMethod(method) {
  if (total === 0) return alert("Add items to cart first!");

  selectedPaymentMethod = method;
  [...paymentOptionsDiv.children].forEach(card => {
    card.classList.toggle("selected", card.querySelector("p").textContent === method.name);
  });

  paymentActionDiv.innerHTML = `<button style="padding:10px 20px; background:#ff4e4e; color:white; border:none; border-radius:5px; cursor:pointer;">${method.buttonText}</button>`;

  paymentActionDiv.querySelector("button").onclick = () => {
    alert(`Payment successful via ${method.name}!`);
    resetCart();
  };
}

// ----------------------- CHECKOUT & RESET -----------------------
checkoutBtn.addEventListener("click", () => {
  if (total === 0) return alert("Your cart is empty!");
  alert("Select a payment method below");
});

resetBtn.addEventListener("click", resetCart);

function resetCart() {
  total = 0;
  cartTotal.textContent = total;
  paymentActionDiv.innerHTML = "";
  [...paymentOptionsDiv.children].forEach(card => card.classList.remove("selected"));
}

// ----------------------- INIT FACTORY -----------------------
renderPaymentOptions();