let cart = [];
// Load cart from localStorage if it exists
window.addEventListener("DOMContentLoaded", () => {
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartUI(); // refresh the cart display
  }
});

const products = [
  {
    id: 1,
    title: "Luxury Lipstick",
    price: 19.99,
    image:
      "https://th.bing.com/th/id/OIP.BBPpyzpKuvW4AHjXL7jlMwHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 2,
    title: "Skin Glow Serum",
    price: 29.99,
    image:
      "https://www.shutterstock.com/image-photo/genz-style-cosmetic-model-minimalist-260nw-2581902067.jpg",
  },
  {
    id: 3,
    title: "Rose Gold Compact",
    price: 39.99,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.c6kBFb0oxtAbC_alDHr1hAHaHa?pid=ImgDet&w=474&h=474&rs=1&o=7&rm=3",
  },
  {
    id: 4,
    title: "Luxury Lipstick",
    price: 19.99,
    image:
      "https://th.bing.com/th/id/OIP.BBPpyzpKuvW4AHjXL7jlMwHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

const productContainer = document.querySelector(".pro-container");
products.forEach((product) => {
  const productDiv = document.createElement("div");
  productDiv.classList.add("single-pro");

  productDiv.innerHTML = `
    <div class="pro-details">
            <img src="${product.image}" alt="" style="width: 250px; height: 250px;"/>
            <h2 class="title">${product.title}</h2>
            <p> Price: <span class="price"> ${product.price}</span></p>
          </div>
          <div class="manage-pro">
            <span><i class="fas fa-minus"></i></span>
            <span class="item-amount">1</span>
            <span><i class="fas fa-plus"></i></span>
          </div>

          <button class="addToCart">

            <i class="fas fa-shopping-cart addToCartIcon"></i>

          </button>
`;

  productContainer.appendChild(productDiv);
});

//Add event listeners to plus and minus buttons//

const pluBtn = document.querySelectorAll(".fa-plus");
const minBtn = document.querySelectorAll(".fa-minus");
const priceValue = document.querySelectorAll(".price");
const itemAmount = document.querySelectorAll(".item-amount");

const basePrices = Array.from(priceValue).map((el) => {
  return parseFloat(el.textContent.replace(/[^0-9.]/g, ""));
});

pluBtn.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    let currentAmount = parseInt(itemAmount[index].textContent);
    currentAmount++;
    itemAmount[index].textContent = currentAmount;

    //update prices of products//
    let newPrice = basePrices[index] * currentAmount;
    priceValue[index].textContent = `${newPrice.toFixed(2)}`;
  });
});

minBtn.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    let currentAmount = parseFloat(itemAmount[index].textContent);
    if (currentAmount > 1) {
      currentAmount--;
      itemAmount[index].textContent = currentAmount;

      let newPrices = basePrices[index] * currentAmount;
      priceValue[index].textContent = newPrices.toFixed(2);
    }
  });
});

const searchQuery = document.querySelector(".queryToSearch");
searchQuery.addEventListener("keyup", () => {
  const query = searchQuery.value.toLowerCase();

  const productCardAll = document.querySelectorAll(".single-pro");
  productCardAll.forEach((card) => {
    const titleOfCard = card.querySelector(".title").textContent.toLowerCase();
    if (titleOfCard.includes(query) && query !== "") {
      card.classList.add("getCard");
    } else {
      card.classList.remove("getCard");
    }
  });
});

//cart bag out //
const cartContainer = document.querySelector(".cart-container");
const cartBagNav = document.querySelector(".cartIconBag");
const removeCart = document.querySelector(".cart-remove");
cartBagNav.addEventListener("click", () => {
  if (cartContainer) {
    cartContainer.classList.toggle("showCart");
  }
  removeCart.addEventListener("click", () => {
    cartContainer.classList.remove("showCart");
  });
});

const addToCatBtn = document.querySelectorAll(".addToCart");
addToCatBtn.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    const product = products[index];
    const quantity = parseInt(itemAmount[index].textContent);

    addToCart(product, quantity);
  });
});

function addToCart(product, quantity) {
  const existingItem = cart.find((item) => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const cartContents = document.querySelector(".cart-contents");
  cartContents.innerHTML = "";
  cart.forEach((item) => {
    const cartItem = document.createElement("div");
    cartItem.classList.add("pro-details");

    cartItem.innerHTML = `
 <img src="${item.image}" alt="${item.title}" style="width:80px;height:80px;"/>
      <h2 class="title">${item.title}</h2>
      <p>Price: $${(item.price * item.quantity).toFixed(2)}</p>
      <p>Quantity: ${item.quantity}</p>

<div class="manage-pro">
            <span><i class="fas fa-minus"></i></span>
            <span class="item-amount">1</span>
            <span><i class="fas fa-plus"></i></span>
          </div>

 <button class="removeCartPro">Remove</button>
`;

    cartContents.appendChild(cartItem);
  });
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  document.querySelector(".total-price").textContent =
    `Total: $${totalPrice.toFixed(2)}`;

  document.querySelector(".cart-count").textContent = cart.length;
}
