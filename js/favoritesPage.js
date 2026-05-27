import { getFavorites, removeFavorite } from "./favorites.js";

const container = document.getElementById("favorites-container");

function renderFavorites() {
  const favorites = getFavorites();

  container.innerHTML = "";

  if (favorites.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-20">
        <h2 class="text-3xl font-bold mb-3">No Favorites Yet 📚</h2>
        <p class="text-gray-400 mb-6">
          Start adding books from home page
        </p>
        <a href="index.html"
          class="bg-blue-500 px-6 py-3 rounded-lg">
          Go Home
        </a>
      </div>
    `;
    return;
  }

  favorites.forEach((book) => {
    const card = document.createElement("div");

    card.className = "bg-gray-800 rounded-lg p-3 shadow-lg";

    card.innerHTML = `
      <img src="${book.image}" class="w-full h-64 object-cover rounded" />
      <h3 class="font-bold mt-2">${book.title}</h3>
      <p class="text-gray-400">${book.author}</p>

      <button class="remove-btn bg-red-500 w-full mt-3 py-2 rounded">
        Remove
      </button>
    `;

    card.querySelector(".remove-btn").addEventListener("click", () => {
      removeFavorite(book);   // FIXED (send full object)
      renderFavorites();
    });

    container.appendChild(card);
  });
}

renderFavorites();