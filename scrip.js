// ================= NAVBAR =================
const navbarkanan = document.querySelector(".navbarkanan");
const hamburger = document.querySelector("#hamburger-menu");

hamburger.onclick = () => {
  navbarkanan.classList.toggle("active");
};

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarkanan.contains(e.target)) {
    navbarkanan.classList.remove("active");
  }
});

// ================= SLIDER + MENU =================

// Element penting
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const categories = document.querySelectorAll(".menu-category li");

// Data Menu
const menuData = [
  { category: "Coffee", name: "Americano", desc: "Espresso dengan air panas, rasa bold", price: "Rp 15.000,00",img:"../img/americano-nobacground.jpeg" },
  { category: "Coffee", name: "Espresso", desc: "Kopi hitam pekat satu shot", price: "Rp 12.000,00",img:"../img/espresso-coffee-no-background.webp" },
  { category: "Coffee", name: "Cafe Latte", desc: "Espresso dengan susu creamy", price: "Rp 20.000,00",img:"../img/coffe-latte-homemade.png" },
  { category: "Coffee", name: "Cappuccino", desc: "Latte dengan foam lebih banyak", price: "Rp 20.000.00",img:"../img/cappuccino-005.jpg." },
  { category: "Coffee", name: "Coffee Butter", desc: "Coffee dengan campuran butter", price: "Rp 15.000,00",img:"../img/butter-coffee.jpg" },
  { category: "manual-filter", name: "V60", desc: "Coffee dengan campuran butter", price: "Rp 25.000,00",img:"../img/V60.png" },
  { category: "manual-filter", name: "V60 Japanese", desc: "Coffee dengan campuran butter", price: "Rp 25.000,00" },
  { category: "manual-filter", name: "Tubruk", desc: "Coffee dengan campuran butter", price: "Rp 12.000,00" },
  { category: "manual-filter", name: "vietnam drip", desc: "Coffee dengan campuran butter", price: "Rp 18.000,00" },
  { category: "es", name: "es Matcha Latte", desc: "Matcha premium dengan susu", price: "Rp 22.000" },
  { category: "es", name: "Matcha Latte", desc: "Matcha premium dengan susu", price: "Rp 22.000" },
  { category: "es", name: "Matcha Latte", desc: "Matcha premium dengan susu", price: "Rp 22.000" },
  { category: "Tea", name: "Black Tea", desc: "Teh hitam original fresh", price: "Rp 12.000" },
  { category: "Tea", name: "Lemon Tea", desc: "Teh lemon segar", price: "Rp 16.000" },
  { category: "Snack", name: "French Fries", desc: "Kentang goreng crispy", price: "Rp 19.000" }
];

// Variabel kontrol
let index = 0;
let filteredData = [...menuData]; // default: semua menu ada

// ================= UPDATE SLIDER =================
function updateSlider(position) {
  slides.forEach(s => s.classList.remove("active"));
  dots.forEach(d => d.classList.remove("active"));

  slides[position].classList.add("active");
  dots[position].classList.add("active");

  // Update info teks
  document.querySelector(".menu-info h2").textContent = filteredData[position].category;
  document.querySelector(".menu-info h1").textContent = filteredData[position].name;
  document.querySelector(".menu-info p").textContent = filteredData[position].desc;
  document.querySelector(".menu-info h3").textContent = filteredData[position].price;
}
function updateSlider(position) {
  
  // Update gambar
  document.getElementById("menu-image").src = filteredData[position].img;

  // Update teks
  document.querySelector(".menu-info h2").textContent = filteredData[position].category;
  document.querySelector(".menu-info h1").textContent = filteredData[position].name;
  document.querySelector(".menu-info p").textContent = filteredData[position].desc;
  document.querySelector(".menu-info h3").textContent = filteredData[position].price;
}


// ================= FILTER MENU =================
function filterMenu(category) {
  filteredData = menuData.filter(item => item.category === category);

  index = 0; // reset slider tiap kategori berubah
  updateSlider(index);

  // Update tampilan kategori aktif
  categories.forEach(li => li.classList.remove("active"));
  document.querySelector(`[data-category="${category}"]`).classList.add("active");
}

// Klik kategori menu
categories.forEach(li => {
  li.addEventListener("click", () => {
    const selectedCategory = li.getAttribute("data-category");
    filterMenu(selectedCategory);
  });
});

// ================= BUTTON NEXT & PREV =================
nextBtn.addEventListener("click", () => {
  index = (index + 1) % filteredData.length;
  updateSlider(index);
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + filteredData.length) % filteredData.length;
  updateSlider(index);
});

// ================= KLIK DOT =================
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    updateSlider(index);
  });
});

// Set awal
updateSlider(index);
