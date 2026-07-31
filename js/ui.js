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
    `;

    resultsDiv.appendChild(card);
  });
}
