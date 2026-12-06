const products = [
  { id: 1, brand: "LEVI'S", title: "Men Printed Casual Shirt", category: "Men", price: 1299, discount: "(45% OFF)", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80" },
  { id: 2, brand: "MANGO", title: "Women Red Asymmetric Dress", category: "Women", price: 2199, discount: "(50% OFF)", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80" },
  { id: 3, brand: "U.S. POLO ASSN.", title: "Men Classic Polo T-Shirt", category: "Men", price: 999, discount: "(40% OFF)", image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=600&q=80" },
  { id: 4, brand: "THE DERMA CO", title: "2% Salicylic Acid Face Serum", category: "Beauty", price: 449, discount: "(10% OFF)", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80" },
  { id: 5, brand: "NIKE", title: "Unisex Air Running Sneakers", category: "GenZ", price: 3495, discount: "(30% OFF)", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
  { id: 6, brand: "ZARA", title: "Women Floral Summer Maxi", category: "Studio", price: 1899, discount: "(35% OFF)", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80" },
  { id: 7, brand: "H&M KIDS", title: "Kids Cotton Graphic Hoodie", category: "Kids", price: 799, discount: "(25% OFF)", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80" },
  { id: 8, brand: "HOME CENTRE", title: "Nordic Ceramic Table Vase", category: "Home", price: 1149, discount: "(40% OFF)", image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=600&q=80" }
];

const womenClothesItems = [
  {
    id: 101,
    brand: "MANGO",
    title: "Women Red Asymmetric Dress",
    category: "Women",
    subCategory: "Dresses",
    price: 2199,
    discount: "(50% OFF)",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 102,
    brand: "ZARA",
    title: "Women Floral Summer Maxi Dress",
    category: "Women",
    subCategory: "Dresses",
    price: 1899,
    discount: "(35% OFF)",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 103,
    brand: "VERO MODA",
    title: "Women Relaxed Linen Shirt & Top",
    category: "Women",
    subCategory: "Tops & Kurtas",
    price: 1399,
    discount: "(30% OFF)",
    image: "https://images.unsplash.com/photo-1564257631407-4deb25f9c8e7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 104,
    brand: "FABINDIA",
    title: "Women Embroidered Cotton Kurta",
    category: "Women",
    subCategory: "Tops & Kurtas",
    price: 1599,
    discount: "(25% OFF)",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 105,
    brand: "LEVI'S",
    title: "Women High-Rise Straight Jeans",
    category: "Women",
    subCategory: "Bottoms",
    price: 2499,
    discount: "(35% OFF)",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 106,
    brand: "ONLY",
    title: "Women Pleated Midi Skirt",
    category: "Women",
    subCategory: "Bottoms",
    price: 1499,
    discount: "(40% OFF)",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80"
  }
];

const allCatalog = [...products, ...womenClothesItems];

let bag = [];
let wishlist = [];
let currentDisplayedProducts = products;
let currentDisplayedWomenClothes = womenClothesItems;

function findProductById(id) {
  return allCatalog.find((item) => item.id === id);
}

function renderProducts(items) {
  currentDisplayedProducts = items;
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  if (items.length === 0) {
    grid.innerHTML = "<p>No products found in this category.</p>";
    return;
  }

  items.forEach((product) => {
    const isWished = wishlist.some((item) => item.id === product.id);
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <button class="wish-heart ${isWished ? "active" : ""}" onclick="toggleWishlist(${product.id})">
        <i class="${isWished ? "fa-solid" : "fa-regular"} fa-heart"></i>
      </button>
      <img src="${product.image}" alt="${product.title}" loading="lazy" />
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <div class="product-title">${product.title}</div>
        <div class="product-price">Rs. ${product.price} <span class="discount-tag">${product.discount}</span></div>
        <button class="add-bag-btn" onclick="addToBag(${product.id})">ADD TO BAG</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* Women's Clothes Section Functions */
function openWomenClothesSection() {
  const section = document.getElementById("women-clothes-section");
  section.style.display = "block";
  renderWomenClothes(womenClothesItems);
  section.scrollIntoView({ behavior: "smooth" });
}

function closeWomenClothesSection() {
  document.getElementById("women-clothes-section").style.display = "none";
  filterCategory("All");
}

function filterWomenClothes(subCat, btnElement) {
  document.querySelectorAll(".sub-filter-btn").forEach((btn) => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");

  if (subCat === "All") {
    renderWomenClothes(womenClothesItems);
  } else {
    renderWomenClothes(womenClothesItems.filter((item) => item.subCategory === subCat));
  }
}

function renderWomenClothes(items) {
  currentDisplayedWomenClothes = items;
  const grid = document.getElementById("womenClothesGrid");
  grid.innerHTML = "";

  items.forEach((product) => {
    const isWished = wishlist.some((w) => w.id === product.id);
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <button class="wish-heart ${isWished ? "active" : ""}" onclick="toggleWishlist(${product.id})">
        <i class="${isWished ? "fa-solid" : "fa-regular"} fa-heart"></i>
      </button>
      <img src="${product.image}" alt="${product.title}" loading="lazy" />
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <div class="product-title">${product.title}</div>
        <div class="product-price">Rs. ${product.price} <span class="discount-tag">${product.discount}</span></div>
        <button class="add-bag-btn" onclick="addToBag(${product.id})">ADD TO BAG</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* Shopping Bag Functions */
function addToBag(id) {
  const item = findProductById(id);
  if (!item) return;
  bag.push(item);
  updateBagUI();
  showToast(`${item.brand} added to Bag!`);
}

function removeFromBag(index) {
  bag.splice(index, 1);
  updateBagUI();
}

function updateBagUI() {
  document.getElementById("bagCount").innerText = bag.length;
  const container = document.getElementById("bagItemsContainer");
  let total = 0;

  if (bag.length === 0) {
    container.innerHTML = "<p>Your shopping bag is empty.</p>";
    document.getElementById("bagTotal").innerText = "Rs. 0";
    return;
  }

  container.innerHTML = bag.map((item, idx) => {
    total += item.price;
    return `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="drawer-item-info">
          <h4>${item.brand}</h4>
          <p>${item.title}</p>
          <strong>Rs. ${item.price}</strong>
        </div>
        <button class="remove-btn" onclick="removeFromBag(${idx})">Remove</button>
      </div>
    `;
  }).join("");

  document.getElementById("bagTotal").innerText = `Rs. ${total}`;
}

function checkoutBag() {
  if (bag.length === 0) {
    showToast("Add items to your bag first!");
    return;
  }
  bag = [];
  updateBagUI();
  closeAllOverlays();
  showToast("Order placed successfully! Thank you for shopping.");
}

/* Wishlist Functions */
function toggleWishlist(id) {
  const index = wishlist.findIndex((p) => p.id === id);
  const product = findProductById(id);
  if (!product) return;

  if (index === -1) {
    wishlist.push(product);
    showToast("Added to Wishlist");
  } else {
    wishlist.splice(index, 1);
    showToast("Removed from Wishlist");
  }

  updateWishlistUI();
  renderProducts(currentDisplayedProducts);
  if (document.getElementById("women-clothes-section").style.display !== "none") {
    renderWomenClothes(currentDisplayedWomenClothes);
  }
}

function updateWishlistUI() {
  document.getElementById("wishCount").innerText = wishlist.length;
  const container = document.getElementById("wishlistItemsContainer");

  if (wishlist.length === 0) {
    container.innerHTML = "<p>Your wishlist is empty.</p>";
    return;
  }

  container.innerHTML = wishlist.map((item) => `
    <div class="drawer-item">
      <img src="${item.image}" alt="${item.title}" />
      <div class="drawer-item-info">
        <h4>${item.brand}</h4>
        <p>${item.title}</p>
        <strong>Rs. ${item.price}</strong>
      </div>
      <button class="remove-btn" onclick="addToBag(${item.id})">+ Bag</button>
    </div>
  `).join("");
}

/* Filters & Search */
function filterCategory(category) {
  const title = document.getElementById("gridTitle");
  if (category === "All") {
    title.innerText = "TRENDING DEALS";
    renderProducts(products);
  } else {
    title.innerText = `${category.toUpperCase()} COLLECTION`;
    renderProducts(products.filter((p) => p.category === category));
  }
}

function filterByBrand(brandName) {
  document.getElementById("gridTitle").innerText = `${brandName} STORE`;
  renderProducts(allCatalog.filter((p) => p.brand === brandName));
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("searchInput").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  renderProducts(
    allCatalog.filter(
      (p) =>
        p.brand.toLowerCase().includes(query) ||
        p.title.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    )
  );
});

/* Drawers, Modal & Toast */
function openDrawer(drawerId) {
  closeAllOverlays();
  document.getElementById("drawerOverlay").style.display = "block";
  document.getElementById(drawerId).classList.add("open");
}

function openModal(modalId) {
  closeAllOverlays();
  document.getElementById("drawerOverlay").style.display = "block";
  document.getElementById(modalId).style.display = "block";
}

function closeAllOverlays() {
  document.getElementById("drawerOverlay").style.display = "none";
  document.querySelectorAll(".side-drawer").forEach((d) => d.classList.remove("open"));
  document.querySelectorAll(".modal-box").forEach((m) => (m.style.display = "none"));
}

function saveProfile() {
  const name = document.getElementById("userNameInput").value.trim();
  if (name) {
    document.getElementById("profileLabel").innerText = name.split(" ")[0];
    closeAllOverlays();
    showToast(`Welcome back, ${name}!`);
  }
}

function showToast(message) {
  const toast = document.getElementById("toastBox");
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

/* Initial Render */
renderProducts(products);
updateBagUI();
updateWishlistUI();