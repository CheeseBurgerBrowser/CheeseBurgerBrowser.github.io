// Where the site looks for releases. scripts/publish.js keeps this up to date.
// The page asks GitHub for the newest release every time it loads, so a new
// release shows up here on its own. "fallback" is only used if GitHub can't be reached.
window.SITE = {
  repo: "CheeseBurgerBrowser/CheeseBurgerBrowser.github.io",
  fallback: { version: "1.2.0", date: "2026-12-21" }
};
