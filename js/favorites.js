const favoritesURL = "https://jsonplaceholder.typicode.com/posts";

export async function addFavorite(song) {
  const response = await fetch(favoritesURL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      title: song.trackName,
      artist: song.artistName,
      album: song.collectionName,
    }),
  });

  return await response.json();
}

export async function updateFavorite(id, note) {
  const response = await fetch(`${favoritesURL}/${id}`, {
    method: "PATCH",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      note: note,
    }),
  });

  return await response.json();
}
