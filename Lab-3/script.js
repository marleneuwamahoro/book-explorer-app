import { fetchBooks } from "./fetchBooks.js";
import {addFavorite, getFavorites,} from "../Lab-2/favorites.js";

const booksContainer = document.getElementById("books-container");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const message = document.getElementById("message");
const scrollTopBtn = document.getElementById("scroll-top");

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

let savedFavorites = getFavorites();

/* MOBILE MENU FIX */
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// LOAD BOOKS
async function loadBooks(query = "javascript") {
  message.innerHTML = "Loading books...";

  const books = await fetchBooks(query);

  booksContainer.innerHTML = "";

  if (books.length === 0) {
    message.innerHTML = "No books found ❌";
    return;
  }

  renderBooks(books);
  message.innerHTML = "";
}

// RENDER BOOKS
function renderBooks(books) {
  booksContainer.innerHTML = "";

  books.slice(0, 12).forEach((book) => {
    const title = book.title || "No Title";
    const author = book.author_name?.[0] || "Unknown Author";

    const image = book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
      : "https://placehold.co/300x400";

    const isFavorite = savedFavorites.some(
      (b) => b.title === title && b.author === author   // FIXED
    );

    const card = document.createElement("div");

    card.className =
      "bg-gray-800 rounded-lg overflow-hidden shadow-lg p-3";

    card.innerHTML = `
      <img src="${image}" class="w-full h-64 object-cover rounded" />

      <h3 class="font-bold mt-2">${title}</h3>
      <p class="text-gray-400">${author}</p>

      <button
        class="favorite-btn w-full mt-3 py-2 rounded ${
          isFavorite ? "bg-green-500" : "bg-blue-500"
        }"
        ${isFavorite ? "disabled" : ""}
      >
        ${isFavorite ? "Added ❤️" : "Add to Favorites"}
      </button>
    `;

    booksContainer.appendChild(card);
  });
}

// CLICK EVENTS
booksContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("favorite-btn")) {
    const card = e.target.closest("div");

    const book = {
      title: card.querySelector("h3").textContent,
      author: card.querySelector("p").textContent,
      image: card.querySelector("img").src,
    };

    addFavorite(book);

    savedFavorites = getFavorites();

    e.target.textContent = "Added ❤️";
    e.target.disabled = true;
    e.target.classList.remove("bg-blue-500");
    e.target.classList.add("bg-green-500");
  }
});

// SEARCH
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();

  if (!query) {
    message.innerHTML = "Please enter a search term ⚠️";
    return;
  }

  loadBooks(query);
});

// ENTER KEY
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// SCROLL BUTTON
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.remove("hidden");
  } else {
    scrollTopBtn.classList.add("hidden");
  }
});

// SCROLL TO TOP
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// START
loadBooks();