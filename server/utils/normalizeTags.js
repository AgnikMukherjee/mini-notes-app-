export function normalizeTags(input) {
  if (!input) return [];
  let arr = Array.isArray(input) ? input : String(input).split(",");
  return [...new Set(arr
    .map(t => String(t).trim())
    .filter(Boolean)
    .map(t => t.toLowerCase())
  )];
}
