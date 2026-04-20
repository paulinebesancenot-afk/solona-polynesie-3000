const SKIP_KEYWORDS = ['iss', 'satellite', 'aerial', 'nasa', 'landsat', '_map', 'flag', 'coat', 'logo', 'plan', 'carte', 'schema']

function shouldSkip(title: string, url: string): boolean {
  const s = (title + ' ' + url).toLowerCase()
  return SKIP_KEYWORDS.some(k => s.includes(k))
}

async function searchCommons(query: string): Promise<string | null> {
  const q = encodeURIComponent(query)
  const res = await fetch(
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${q}&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url&iiurlwidth=900&format=json&origin=*`
  )
  if (!res.ok) return null
  const json = await res.json()
  const pages = Object.values(json?.query?.pages ?? {}) as any[]
  for (const page of pages) {
    const info = page.imageinfo?.[0]
    const src: string = info?.thumburl ?? info?.url ?? ''
    if (!src.match(/\.(jpg|jpeg)(\?|$)/i)) continue
    if (!shouldSkip(page.title ?? '', src)) return src
  }
  return null
}

export async function fetchWikipediaImage(islandName: string): Promise<string | null> {
  try {
    // First try: island name + beach/lagoon (specific, geographic)
    const result =
      await searchCommons(`"${islandName}" beach OR lagoon OR polynesia`) ??
      await searchCommons(`"${islandName}" french polynesia`) ??
      await searchCommons(islandName)
    if (result) return result

    // Fallback: Wikipedia article thumbnail (filtered)
    const encoded = encodeURIComponent(islandName)
    const wikiRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encoded}`)
    if (!wikiRes.ok) return null
    const wikiJson = await wikiRes.json()
    const src: string = wikiJson.originalimage?.source ?? wikiJson.thumbnail?.source ?? ''
    return src && !shouldSkip(islandName, src) ? src : null
  } catch {
    return null
  }
}
