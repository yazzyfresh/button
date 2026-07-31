import { searchMusic } from "./api.js";
import { displayResults } from "./ui.js";

const button = document.getElementById("getData");
const input = document.getElementById("searchInput");

button.addEventListener("click", async () => {
  const artist = input.value.trim();

  if (!artist) {
    alert("Please enter an artist name.");
    return;
  }

  try {
    const data = await searchMusic(artist);
    displayResults(data.results);
  } catch (error) {
    console.error(error);
  }
});
