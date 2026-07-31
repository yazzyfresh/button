export async function searchMusic(searchTerm) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(searchTerm)}&entity=song&limit=12`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch music.");
  }

  return await response.json();
}
