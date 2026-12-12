"use client";

// Recently viewed listings, kept only in this browser (no account needed).
const KEY = "hq_recent";
const MAX = 20;

export function readRecent() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function addRecent(item) {
  try {
    const list = readRecent().filter((x) => x.slug !== item.slug);
    list.unshift({ ...item, at: Date.now() });
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)));
  } catch {}
}

export function clearRecent() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}
