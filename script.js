// 1. Initial Fish Data (loads from localStorage if available)
const defaultFish = [
  { id: 1, name: "Neon Tetra", price: 3.50, category: "Freshwater", seller: "BlueFin Aquatics", icon: "🐟" },
  { id: 2, name: "Clownfish", price: 24.00, category: "Saltwater", seller: "Reef World", icon: "🐠" },
  { id: 3, name: "Halfmoon Betta", price: 15.00, category: "Freshwater", seller: "Zen Tanks", icon: "🐡" },
  { id: 4, name: "Blue Tang", price: 45.00, category: "Exotic", seller: "Oceanic Gems", icon: "🐟" }
];

let fishList = JSON.parse(localStorage.getItem("aquastore_fish")) || defaultFish;
let cart = [];

// 2. DOM Elements
const fishGrid = document.getElementById("fish-grid");
const sellForm = document.getElementById("sell-form");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// 3. Render Fish Cards to the Page
function renderFish() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filtered = fishList.filter(fish => {
    const matchesSearch = fish.name.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "All" || fish.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  fishGrid.innerHTML = "";

  if (filtered.length === 0) {
    fishGrid.innerHTML = "<p>No fish found matching your search.</p>";
    return;
  }

  filtered.forEach(fish => {
    const card = document.createElement("div");
    card.className = "fish-card";
    card.innerHTML = `
      <div>
        <div class="fish-icon">${fish.icon}</div>
        <span class="badge">${fish.category}</span>
        <h3>${fish.name}</h3>
        <p class="seller">Seller: ${fish.seller}</p>
      </div>
      <div>
        <p class="price">$${fish.price.toFixed(2)}</p>
        <button class="btn-primary" style="width: 100%;" onclick="addToCart(${fish.id})">
          Add to Cart
        </button>
      </div>
    `;
    fishGrid.appendChild(card);
  });
}

// 4. Sell a Fish (Add New Listing)
sellForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newFish = {
    id: Date.now(),
    name: document.getElementById("fish-name").value,
    price: parseFloat(document.getElementById("fish-price").value),
    category: document.getElementById("fish-category").value,
    seller: document.getElementById("fish-seller").value,
    icon: "🐠"
  };

  fishList.unshift(newFish);
  localStorage.setItem("aquastore_fish", JSON.stringify(fishList));

  sellForm.reset();
  renderFish();
  alert(`${newFish.name} is now listed for sale!`);
});

// 5. Shopping Cart Functions
function addToCart(id) {
  const fish = fishList.find(item => item.id === id);
  if (fish) {
    cart.push(fish);
    updateCartUI();
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  cartCount.textContent = cart.length;
  cartItemsContainer.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach((item, index) => {
      total += item.price;
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <span>${item.name} ($${item.price.toFixed(2)})</span>
        <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
      `;
      cartItemsContainer.appendChild(div);
    });
  }

  cartTotal.textContent = total.toFixed(2);
}

// 6. Event Listeners for Filters & Modal
searchInput.addEventListener("input", renderFish);
categoryFilter.addEventListener("change", renderFish);

cartBtn.addEventListener("click", () => cartModal.classList.remove("hidden"));
closeCart.addEventListener("click", () => cartModal.classList.add("hidden"));

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert(`Thank you for your purchase of $${cartTotal.textContent}!`);
  cart = [];
  updateCartUI();
  cartModal.classList.add("hidden");
});

// Initial Render on Page Load
renderFish();
updateCartUI();