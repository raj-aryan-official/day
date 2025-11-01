const KEY = 'dayly_drafts_v1';

export function getDrafts(): { name: string; period: string }[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}

export function saveDraft(d: { name: string; period: string }) {
  const arr = getDrafts();
  arr.unshift(d);
  localStorage.setItem(KEY, JSON.stringify(arr.slice(0, 20)));
}

export function clearDrafts() {
  localStorage.removeItem(KEY);
}


