export function displayResults(results) {
  const resultsDiv = document.getElementById("results");

  resultsDiv.innerHTML = "";

  results.forEach((song) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${song.artworkUrl100}" alt="${song.trackName}">
      <h2>${song.trackName}</h2>
      <p>${song.artistName}</p>
      <p>${song.collectionName}</p>

      <button class="favoriteBtn"> Favorite </button>
    `;

    resultsDiv.appendChild(card);
  });
}


export function displayFavorite(song) {
  const favoritesList = document.getElementById("favoritesList");

  const card = document.createElement("div");

  card.className = "card";

  card.innerHTML = `

        <h2>${song.title}</h2>

        <p>${song.artist}</p>

        <input 
        class="noteInput"
        placeholder="Add a note..."
        >

        <button class="updateBtn">
        Update
        </button>

    `;

  favoritesList.appendChild(card);
}
