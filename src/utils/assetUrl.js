export function assetUrl(relPath, base = import.meta.env.BASE_URL || '/') {
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  const cleanRel = String(relPath || '').replace(/^\/+/, '')
  return `${cleanBase}${cleanRel}`
}
