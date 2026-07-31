import { searchMusic } from "./api.js";
import { displayResults, displayFavorite } from "./ui.js";
import { addFavorite, updateFavorite } from "./favorites.js";

const button = document.getElementById("getData");
const input = document.getElementById("searchInput");

// Store the current search results
let currentSongs = [];

button.addEventListener("click", async () => {
  const artist = input.value.trim();

  if (!artist) {
    alert("Please enter an artist name.");
    return;
  }

  try {
    // Get music data from API
    const data = await searchMusic(artist);

    // Save results for favorite buttons
    currentSongs = data.results;

    // Display songs
    displayResults(currentSongs);

    // Add favorite button functionality
    const favoriteButtons = document.querySelectorAll(".favoriteBtn");

    favoriteButtons.forEach((button, index) => {
      button.addEventListener("click", async () => {
        const song = currentSongs[index];

        try {
          const savedSong = await addFavorite(song);

          console.log("Favorite saved:", savedSong);

          displayFavorite(savedSong);
        } catch (error) {
          console.error("Could not save favorite:", error);
        }
      });
    });
  } catch (error) {
    console.error("Error loading music:", error);

    alert("Something went wrong while searching.");
  }
});
