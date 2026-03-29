const KEY = "yt_saved_queries";

function load() {
  return JSON.parse(localStorage.getItem(KEY) || "{}");
}

export function getUserQueries(email) {
  return load()[email] || [];
}

export function saveUserQueries(email, list) {
  const allUsers = load();
  allUsers[email] = list;
  localStorage.setItem(KEY, JSON.stringify(allUsers));
}
