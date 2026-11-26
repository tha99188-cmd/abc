// Restaurant website JavaScript

// 1. Menu items: edit this list to update the restaurant menu.
const menuItems = [
  {
    name: "Garden Pesto Pasta",
    price: 349,
    description: "Basil pesto, parmesan, toasted nuts, and seasonal greens.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Harvest Salad",
    price: 279,
    description: "Crisp greens, roasted vegetables, seeds, and citrus dressing.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Ember House Burger",
    price: 399,
    description: "Grilled patty, melted cheese, house sauce, and golden fries.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
  }
];

// 2. Display menu cards on the page.
function displayMenu() {
  const menuGrid = document.getElementById("menuGrid");
  if (!menuGrid) return;

  menuGrid.innerHTML = menuItems.map((item) => `
    <article class="dish-card">
      <img src="${item.image}" alt="${item.name}">
      <div class="dish-info">
        <div class="dish-row">
          <h3>${item.name}</h3>
          <span class="dish-price">₹${item.price}</span>
        </div>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");
}

// 3. Mobile navigation toggle.
function setupNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");
  if (!menuToggle || !navigation) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// 4. Reservation button: opens the phone dialler.
function setupReservation() {
  const reserveButton = document.getElementById("reserveButton");
  if (!reserveButton) return;

  reserveButton.addEventListener("click", () => {
    window.location.href = "tel:+919876543210";
  });
}

// 5. Show the current year in the footer.
function setCurrentYear() {
  const yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();
}

// Run website functions after the HTML has loaded.
document.addEventListener("DOMContentLoaded", () => {
  displayMenu();
  setupNavigation();
  setupReservation();
  setCurrentYear();
});
