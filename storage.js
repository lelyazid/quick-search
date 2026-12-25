import { SITES } from "./sites.js";

export async function getHiddenSites() {
  const { hiddenSites } = await chrome.storage.local.get({ hiddenSites: [] });
  return new Set(hiddenSites);
}

export function setHiddenSites(hidden) {
  return chrome.storage.local.set({ hiddenSites: [...hidden] });
}

export async function getCustomSites() {
  const { customSites } = await chrome.storage.local.get({ customSites: [] });
  return customSites;
}

export function setCustomSites(sites) {
  return chrome.storage.local.set({ customSites: sites });
}

export async function getSites() {
  return [...SITES, ...(await getCustomSites())];
}
