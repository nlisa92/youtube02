const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const BASE_URL = import.meta.env.VITE_YOUTUBE_API_BASE_URL;

export async function searchYoutube({ q, maxResults = 12, order }) {
  const params = new URLSearchParams({
    key: API_KEY,
    part: "snippet",
    type: "video",
    q,
    maxResults,
  });

  if (order) params.append("order", order);

  const url = `${BASE_URL}/search?${params.toString()}`;

  const res = await fetch(url);
  const data = await res.json();

  return data.items || [];
}
