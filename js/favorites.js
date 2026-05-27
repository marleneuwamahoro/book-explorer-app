let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// SAVE TO LOCALSTORAGE
function save() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

// ADD FAVORITE
export function addFavorite(book) {
  const exists = favorites.some(
    (b) => b.title === book.title && b.author === book.author
  );

  if (exists) {
    alert("Already in favorites ❤️");
    return;
  }

  favorites.push(book);
  save();
}

// REMOVE FAVORITE (FIXED)
export function removeFavorite(book) {
  const confirmDelete = confirm(
    "Are you sure you want to remove this book?"
  );

  if (!confirmDelete) return;

  favorites = favorites.filter(
    (b) => !(b.title === book.title && b.author === book.author)
  );

  save();
}

// GET FAVORITES
export function getFavorites() {
  return favorites;
}