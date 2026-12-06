const products = [
  {
    id: 1,
    brand: "LEVI'S",
    title: "Men Printed Casual Shirt",
    category: "Men",
    price: 1299,
    discount: "(45% OFF)",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=60"
  },
  {
    id: 2,
    brand: "NIKAA",
    title: "Women Red Asymmetric Dress",
    category: "Women",
    price: 2199,
    discount: "(50% OFF)",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=60"
  },
  {
    id: 3,
    brand: "U.S. POLO ASSN.",
    title: "Men Classic Polo T-Shirt",
    category: "Men",
    price: 999,
    discount: "(40% OFF)",
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=500&q=60"
  },
  {
    id: 4,
    brand: "THE DERMA CO",
    title: "2% Salicylic Acid Face Serum",
    category: "Women",
    price: 449,
    discount: "(10% OFF)",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=60"
  }
  ,
  {
    id: 5,
    brand: "NIKE",
    title: "Unisex Air Running Sneakers",
    category: "Men",
    price: 3495,
    discount: "(30% OFF)",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    brand: "ZARA",
    title: "Women Floral Summer Maxi",
    category: "Women",
    price: 1899,
    discount: "(35% OFF)",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    brand: "FOSSIL",
    title: "Chronograph Leather Watch",
    category: "Men",
    price: 5499,
    discount: "(25% OFF)",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    brand: "ALDO",
    title: "Structured Quilted Handbag",
    category: "Women",
    price: 2799,
    discount: "(40% OFF)",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
  }
];

let bagCount = 0;

function renderProducts(items) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  items.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <div class="product-title">${product.title}</div>
        <div class="product-price">Rs. ${product.price} <span class="discount-tag">${product.discount}</span></div>
        <button class="add-bag-btn" onclick="addToBag()">ADD TO BAG</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function addToBag() {
  bagCount++;
  document.getElementById("bagCount").innerText = bagCount;
}

function filterCategory(category) {
  const title = document.getElementById("gridTitle");
  if (category === "All") {
    title.innerText = "TRENDING DEALS";
    renderProducts(products);
  } else {
    title.innerText = `DEALS FOR ${category.toUpperCase()}`;
    const filtered = products.filter((p) => p.category === category);
    renderProducts(filtered);
  }
}

// Search Bar Filter
document.getElementById("searchInput").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = products.filter(
    (p) =>
      p.brand.toLowerCase().includes(query) ||
      p.title.toLowerCase().includes(query)
  );
  renderProducts(filtered);
});

// Initial load
renderProducts(products);
