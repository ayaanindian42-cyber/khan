const products = [
  { id: 1, name: "iPhone", price: 200, category: "electronics", image: "https://m.media-amazon.com/images/I/61bK6PMOC3L._AC_SL1500_.jpg" },
  { id: 2, name: "Laptop", price: 800, category: "electronics", image: "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_SL1500_.jpg" },
  { id: 3, name: "Shoes", price: 100, category: "sports", image: "https://m.media-amazon.com/images/I/61utX8kBDlL._AC_UL1500_.jpg" },
  { id: 4, name: "Watch", price: 150, category: "electronics", image: "https://m.media-amazon.com/images/I/61y2VVWcGBL._AC_UL1500_.jpg" },
  { id: 5, name: "Smart TV", price: 125, category: "electronics", image: "https://m.media-amazon.com/images/I/612m8K9cEzL.jpg" },
  { id: 6, name: "iPad", price: 160, category: "electronics", image: "https://image2url.com/r2/default/images/1775124709967-1ef96b95-53a2-4a41-b906-ede8d82d00b1.jpg" },
  { id: 7, name: "Remote Cantrol Car", price: 50, category: "toys", image: "https://image2url.com/r2/default/images/1775141609452-bd9b38ea-c4ce-4db3-8a94-89cc887cd78c.webp" },
  { id: 8, name: "Lego Blocks", price: 40, category: "toys", image: "https://image2url.com/r2/default/images/1775142226034-59b7ce5e-97b1-4c4e-9b25-776cbe1cdbf3.jpg" },
  { id: 9, name: "yonex badminton", price: 150, category: "sports", image: "https://image2url.com/r2/default/images/1775144703142-6344b51f-c3cd-40c4-b9d1-660b3aa7a55b.jpg" }
];

const container = document.getElementById("products");
let cart = [];

function filterProducts(category) {
  let filtered;

  if (category === "all") {
    filtered = products;
  } else {
    filtered = products.filter(p => p.category === category);
  }

  displayProducts(filtered);
}

// Show products
function displayProducts(items) {
  container.innerHTML = "";
  items.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart(${p.id})">Add</button>
      </div>
    `;
  });
}

// Add to cart
function addToCart(id) {
  const item = cart.find(p => p.id === id);
  if (item) {
    item.qty++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
}

// Update cart
function updateCart() {
  let total = 0;
  let count = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;
  });
  document.getElementById("cart-count").innerText = count;
  document.getElementById("total-price").innerText = total;
}

// Search
document.getElementById("search").addEventListener("input", function(e) {
  const value = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(value));
  displayProducts(filtered);
});

// Checkout
function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
  } else {
    alert("Order placed successfully 🎉");
    cart = [];
    updateCart();
  }
}

// Change profile image and save in localStorage
const userImg = document.getElementById("user-img");
const fileInput = document.getElementById("image-selector");

// Load saved image from localStorage
window.addEventListener("load", () => {
  const saved = localStorage.getItem("accountImage");
  if (saved) userImg.src = saved;
});

// Click on image opens file selector
userImg.addEventListener("click", () => {
  fileInput.click();
});

// When user selects file
fileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      userImg.src = e.target.result;       // show selected image
      localStorage.setItem("accountImage", e.target.result); // save persistently
    }
    reader.readAsDataURL(file);
  }
});

displayProducts(products);