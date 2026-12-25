import {
  getSites,
  getHiddenSites,
  setHiddenSites,
  getCustomSites,
  setCustomSites,
} from "./storage.js";

const list = document.getElementById("sites");
const form = document.getElementById("add");

async function toggleSite(id, visible) {
  const hidden = await getHiddenSites();
  if (visible) hidden.delete(id);
  else hidden.add(id);
  setHiddenSites(hidden);
}

async function removeSite(id) {
  setCustomSites((await getCustomSites()).filter((site) => site.id !== id));
}

async function addSite(name, url) {
  setCustomSites([...(await getCustomSites()), { id: crypto.randomUUID(), name, url }]);
}

function createOption(site, isVisible, isCustom) {
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = isVisible;
  checkbox.addEventListener("change", () => toggleSite(site.id, checkbox.checked));

  const label = document.createElement("label");
  label.append(site.name);
  if (isCustom) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "×";
    remove.ariaLabel = `Remove ${site.name}`;
    remove.addEventListener("click", () => removeSite(site.id));
    label.append(remove);
  }
  label.append(checkbox);
  return label;
}

async function render() {
  const [sites, hidden, custom] = await Promise.all([
    getSites(),
    getHiddenSites(),
    getCustomSites(),
  ]);
  const customIds = new Set(custom.map(({ id }) => id));
  list.replaceChildren(
    ...sites.map((site) => createOption(site, !hidden.has(site.id), customIds.has(site.id))),
  );
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const { name, url } = Object.fromEntries(new FormData(form));
  addSite(name, url);
  form.reset();
});

// Only custom sites change the list; toggling a checkbox already updates itself.
chrome.storage.onChanged.addListener((changes) => {
  if (changes.customSites) render();
});

render();
