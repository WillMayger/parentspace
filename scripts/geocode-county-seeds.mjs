import fs from 'node:fs/promises'
import path from 'node:path'

const county = process.argv[2]

if (!county) {
  console.error('Usage: node scripts/geocode-county-seeds.mjs <county-slug>')
  process.exit(1)
}

const cwd = process.cwd()
const jsonPath = path.join(cwd, 'common', 'data', 'seeds', 'json', `${county}.json`)

const raw = await fs.readFile(jsonPath, 'utf8')
const seeds = JSON.parse(raw)

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function buildQuery(seed) {
  return [
    seed.name,
    seed.subtitle,
    seed.town,
    seed.county,
    'UK',
  ]
    .filter(Boolean)
    .join(', ')
}

function normalizeText(value) {
  return String(value)
    .replaceAll('’', "'")
    .replaceAll('–', '-')
    .replaceAll(/\s+/g, ' ')
    .trim()
}

function simplifyStoreName(name) {
  return normalizeText(name)
    .replace(/\b(Extra|Superstore|Supermarket|Express|Local|Daily|Food|Esso)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function buildQueries(seed) {
  const normalizedName = normalizeText(seed.name)
  const simplifiedName = simplifyStoreName(seed.name)
  const subtitle = normalizeText(seed.subtitle)
  const town = normalizeText(seed.town)
  const county = normalizeText(seed.county)

  return [
    [normalizedName, subtitle, town, county, 'UK'],
    [normalizedName, subtitle, county, 'UK'],
    [simplifiedName, subtitle, town, county, 'UK'],
    [subtitle, town, county, 'UK'],
    [normalizedName, town, county, 'UK'],
    [simplifiedName, town, county, 'UK'],
  ]
    .map((parts) => parts.filter(Boolean).join(', '))
    .filter((query, index, queries) => query && queries.indexOf(query) === index)
}

async function geocode(query) {
  const url = new URL('https://photon.komoot.io/api/')
  url.searchParams.set('q', query)
  url.searchParams.set('limit', '1')
  url.searchParams.set('lang', 'en')

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'parentspace-seed-fixer/1.0 (seed correction)',
        Accept: 'application/json',
      },
    })

    if (response.status === 429) {
      const retryAfter = Number(response.headers.get('retry-after') ?? '5')
      await delay(Number.isFinite(retryAfter) ? retryAfter * 1000 : 5000)
      continue
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} for query: ${query}`)
    }

    const payload = await response.json()
    const feature = payload.features?.[0]

    if (!feature?.geometry?.coordinates) {
      return null
    }

    const [lon, lat] = feature.geometry.coordinates
    return { lat, lon }
  }

  throw new Error(`HTTP 429 persisted for query: ${query}`)
}

const updatedSeeds = [...seeds]

for (let index = 0; index < seeds.length; index += 1) {
  const seed = seeds[index]
  if (String(seed.sourceLabel ?? '').includes('Nominatim corrected')) {
    console.log(`${index + 1}/${seeds.length} ${seed.name} | ${seed.subtitle} -> kept existing corrected coordinates`)
    continue
  }

  const queries = buildQueries(seed)
  let result = null
  let matchedQuery = null

  for (const query of queries) {
    result = await geocode(query)
    if (result) {
      matchedQuery = query
      break
    }
  }

  if (!result) {
    console.warn(`No result for: ${buildQuery(seed)}`)
    updatedSeeds[index] = seed
  } else {
    updatedSeeds[index] = {
      ...seed,
      latitude: Number.parseFloat(result.lat),
      longitude: Number.parseFloat(result.lon),
      sourceLabel: `${seed.sourceLabel ?? 'Seed geocoder'} (Photon corrected)`,
      sourceUrl:
        seed.sourceUrl ??
        `https://photon.komoot.io/api/?q=${encodeURIComponent(matchedQuery)}`,
    }

    console.log(
      `${index + 1}/${seeds.length} ${seed.name} | ${seed.subtitle} -> ${result.lat}, ${result.lon}`
    )
  }

  await fs.writeFile(jsonPath, `${JSON.stringify(updatedSeeds, null, 2)}\n`, 'utf8')

  if (index < seeds.length - 1) {
    await delay(500)
  }
}

console.log(`Updated ${path.relative(cwd, jsonPath)} with corrected coordinates`)
