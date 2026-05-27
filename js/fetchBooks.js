export async function fetchBooks(query = "javascript") {
  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?q=${query}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch books");
    }

    const data = await response.json();

    return data.docs || [];
  } catch (error) {
    console.log("Fetch error:", error);
    return [];
  }
}