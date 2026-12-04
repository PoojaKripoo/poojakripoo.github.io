// MOBILE NAVIGATION

const menuButton = document.getElementById("menu");
const nav = document.getElementById("nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

// DYNAMIC COPYRIGHT YEAR

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// BLOG SEARCH AND CATEGORY FILTER

const searchInput = document.getElementById("blogSearch");
const filterButtons = document.querySelectorAll(".filter");
const articleCards = document.querySelectorAll(".article-card");
const emptyState = document.getElementById("emptyState");

let activeFilter = "all";

function filterArticles() {
  if (!articleCards.length) return;

  const term = (searchInput?.value || "").trim().toLowerCase();

  let visibleCount = 0;

  articleCards.forEach(card => {
    const category = card.dataset.category || "";

    const searchable =
      (card.dataset.search || "") + " " + card.textContent;

    const categoryMatch =
      activeFilter === "all" || category === activeFilter;

    const searchMatch =
      !term || searchable.toLowerCase().includes(term);

    const visible = categoryMatch && searchMatch;

    card.hidden = !visible;

    if (visible) {
      visibleCount++;
    }
  });

  if (emptyState) {
    emptyState.hidden = visibleCount !== 0;
  }
}

// FILTER BUTTON EVENTS

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter || "all";

    filterButtons.forEach(item => {
      const active = item === button;

      item.classList.toggle("active", active);

      item.setAttribute("aria-pressed", String(active));
    });

    filterArticles();
  });
});

// SEARCH INPUT EVENT

if (searchInput) {
  searchInput.addEventListener("input", filterArticles);
}
