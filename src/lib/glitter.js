// Small seeded random generator so the starfield looks the same on every load.
function seeded(seed) {
  let t = seed
  return () => {
    t = (t + 0x6d2b79f5) | 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

// Returns one SVG path of many dots (zero-length strokes with round caps).
// Thousands of dots cost a single DOM node this way.
export function dotPath(seed, count, [x, y, w, h]) {
  const rand = seeded(seed)
  let d = ''
  for (let i = 0; i < count; i++) {
    d += `M${(x + rand() * w).toFixed(1)} ${(y + rand() * h).toFixed(1)}h.01`
  }
  return d
}
