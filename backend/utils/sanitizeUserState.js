// Sanitize bag and wishlist payloads stored on User documents

function sanitizeCart(items) {
  if (!Array.isArray(items)) return [];
  const cleaned = [];
  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    const id = typeof item.id === 'string' ? item.id.trim() : '';
    const size = typeof item.size === 'string' ? item.size.trim() : '';
    const color = typeof item.color === 'string' ? item.color.trim() : '';
    const qty = Number.isInteger(item.qty) ? item.qty : parseInt(item.qty, 10);
    if (!id || !size || !color || !Number.isFinite(qty) || qty < 1) continue;
    cleaned.push({ id, size, color, qty });
  }
  return cleaned;
}

function sanitizeWishlist(items) {
  if (!Array.isArray(items)) return [];
  const seen = new Set();
  const cleaned = [];
  for (const id of items) {
    if (typeof id !== 'string') continue;
    const trimmed = id.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    cleaned.push(trimmed);
  }
  return cleaned;
}

module.exports = { sanitizeCart, sanitizeWishlist };
