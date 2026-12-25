export const SITES = [
  { id: "wiktionary", name: "Wiktionary", url: "https://en.wiktionary.org/w/index.php?search=%s" },
  { id: "maps", name: "Maps", url: "https://www.google.com/maps/search/?api=1&query=%s" },
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com/results?search_query=%s" },
  { id: "jisho", name: "Jisho", url: "https://jisho.org/search/%s" },
  { id: "spotify", name: "Spotify", url: "https://open.spotify.com/search/%s" },
  { id: "pinterest", name: "Pinterest", url: "https://www.pinterest.com/search/pins/?q=%s" },
  { id: "reddit", name: "Reddit", url: "https://old.reddit.com/search?q=%s" },
];

export function searchUrl(site, text) {
  const query = encodeURIComponent(text.trim().replace(/\s+/g, " "));
  return site.url.replaceAll("%s", query);
}
