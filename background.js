import { searchUrl } from "./sites.js";
import { getSites, getHiddenSites } from "./storage.js";

const PARENT_ID = "quick-search";
const contexts = ["selection"];

async function buildMenu() {
  const [sites, hidden] = await Promise.all([getSites(), getHiddenSites()]);
  await chrome.contextMenus.removeAll();
  chrome.contextMenus.create({
    id: PARENT_ID,
    title: "Search with...",
    contexts,
    visible: sites.some(({ id }) => !hidden.has(id)),
  });
  sites.forEach(({ id, name }) => {
    chrome.contextMenus.create({
      id,
      parentId: PARENT_ID,
      title: name,
      contexts,
      visible: !hidden.has(id),
    });
  });
}

chrome.runtime.onInstalled.addListener(buildMenu);
chrome.storage.onChanged.addListener(buildMenu);

chrome.contextMenus.onClicked.addListener(
  async ({ menuItemId, selectionText }, tab) => {
    const site = (await getSites()).find(({ id }) => id === menuItemId);
    const newTab = { url: searchUrl(site, selectionText) };

    if (tab?.index >= 0) {
      newTab.index = tab.index + 1;
      newTab.windowId = tab.windowId;
    }
    chrome.tabs.create(newTab);
  },
);
