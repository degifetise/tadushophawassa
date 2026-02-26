// Initialize cart from localStorage or empty
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Attach event listeners to all Add to Cart buttons
document.addEventListener("click", (e) => {
  if (e.target.closest(".addToCart")) {
    const button = e.target.closest(".addToCart");
    const id = parseInt(button.dataset.id);

    // Find product by id
    const product = products.find((p) => p.id === id);

    // Check if product already in cart
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    // Save cart back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update cart count in navbar
    document.querySelector(".cart-count").textContent = cart.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );
  }
});


const cartContainer = document.querySelector(".cart-container");
const cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length === 0) {
  cartContainer.innerHTML = "<p>Your cart is empty.</p>";
} else {
  cart.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.title}" style="width:100px;height:100px;"/>
      <h3>${item.title}</h3>
      <p>Price: ${item.price} birr</p>
      <p>Quantity: ${item.quantity}</p>
      <button class="remove-item" data-id="${item.id}">Remove</button>
    `;
    cartContainer.appendChild(div);
  });
}

// Remove item functionality
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-item")) {
    const id = parseInt(e.target.dataset.id);
    const updatedCart = cart.filter((item) => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    location.reload(); // refresh cart page
  }
});
