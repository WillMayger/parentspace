import fs from 'node:fs/promises'
import path from 'node:path'

const cwd = process.cwd()
const outputPath = path.join(cwd, 'common', 'data', 'seeds', 'json', 'greater-manchester.json')

const pages = [
  { slug: 'manchester', town: 'Manchester' },
  { slug: 'salford', town: 'Salford' },
  { slug: 'bolton', town: 'Bolton' },
  { slug: 'bury', town: 'Bury' },
  { slug: 'oldham', town: 'Oldham' },
  { slug: 'rochdale', town: 'Rochdale' },
  { slug: 'stockport', town: 'Stockport' },
  { slug: 'wigan', town: 'Wigan' },
  { slug: 'altrincham', town: 'Altrincham' },
  { slug: 'ashton-under-lyne', town: 'Ashton-under-Lyne' },
  { slug: 'stalybridge', town: 'Stalybridge' },
  { slug: 'heywood', town: 'Heywood' },
  { slug: 'sale', town: 'Sale' },
]

const supplementalStores = [
  ['ASDA Burnden Park', 'Manchester Road, Bolton', 'Bolton', 'BL3 2QS', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/north-west/greater-manchester/manchester-road-bolton'],
  ['ASDA Marple', 'The Ridgedale Centre, Stockport', 'Stockport', 'SK6 6AU', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/north-west/stockport/the-ridgedale-centre'],
  ['ASDA Blackford Bridge Express Petrol', '531 Manchester Road, Bury', 'Bury', 'BL9 9ST', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/north-west/bury/531-manchester-road'],
  ['ASDA Rochdale', 'The Old Cricket Ground, Dane Street', 'Rochdale', 'OL12 6XT', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/north-west/rochdale/the-old-cricket-ground-dane-street'],
  ['ASDA Salford Express', '106-108 Chapel Street, Salford', 'Salford', 'M3 5DW', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/north-west/salford/106-108-chapel-street'],
  ['ASDA Salford - Greengate Express', '5 Norton Street, Salford', 'Salford', 'M3 7NW', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/north-west/salford/5-norton-street'],
  ['ASDA Higher Broughton', 'Great Cheetham Street, Salford', 'Salford', 'M7 4UF', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/north-west/salford'],
  ['ASDA Salford Quays Express Petrol', 'Trafford Road, Salford', 'Salford', 'M5 3AW', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/north-west/salford'],
  ['ASDA Astley Express Petrol', 'Manchester Road, Astley Tyldesley', 'Manchester', 'M29 7BQ', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/north-west/manchester/manchester-road'],
]

function decodeEntities(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&#x27;', "'")
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .trim()
}

function stripTags(value) {
  return decodeEntities(value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '))
}

async function fetchTescoTownStores({ slug, town }) {
  const response = await fetch(`https://www.tesco.com/store-locator/${slug}`, {
    headers: {
      'User-Agent': 'Mozilla/5.0',
      Accept: 'text/html',
    },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch Tesco page ${slug}: HTTP ${response.status}`)
  }

  const html = await response.text()
  const teaserRegex = /<li class="Directory-listTeaser(?:[^"]*)">([\s\S]*?)<\/li>/g
  const stores = []
  let match

  while ((match = teaserRegex.exec(html)) !== null) {
    const teaser = match[1]
    const subheading = teaser.match(/<span class="Text Teaser-text Teaser-subheading">([\s\S]*?)<\/span>/)
    const heading = teaser.match(/<span class="Text Teaser-text Teaser-heading">([\s\S]*?)<\/span>/)
    const line1 = teaser.match(/<span class="Address-field Address-line1">([\s\S]*?)<\/span>/)
    const postcode = teaser.match(/<span class="Address-field Address-postalCode">([\s\S]*?)<\/span>/)

    if (!subheading || !heading || !line1 || !postcode) {
      continue
    }

    stores.push({
      name: `${stripTags(subheading[1])} ${stripTags(heading[1])}`,
      subtitle: stripTags(line1[1]),
      town,
      postcode: stripTags(postcode[1]),
      sourceLabel: 'Tesco official town directory + postcodes.io',
      sourceUrl: `https://www.tesco.com/store-locator/${slug}`,
    })
  }

  return stores
}

function statusFromScore(parentScore) {
  if (parentScore >= 67) return 'good'
  if (parentScore >= 34) return 'mixed'
  return 'bad'
}

async function postcodeLookup(postcode) {
  const response = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`)
  if (!response.ok) {
    throw new Error(`Postcode lookup failed for ${postcode}: HTTP ${response.status}`)
  }

  const payload = await response.json()
  if (!payload.result) {
    throw new Error(`No postcode result for ${postcode}`)
  }

  return payload.result
}

const scrapedGroups = await Promise.all(pages.map(fetchTescoTownStores))
const allStores = [
  ...scrapedGroups.flat(),
  ...supplementalStores.map(([name, subtitle, town, postcode, sourceLabel, sourceUrl]) => ({
    name,
    subtitle,
    town,
    postcode,
    sourceLabel,
    sourceUrl,
  })),
]

const uniqueStores = []
const seenPostcodes = new Set()

for (const store of allStores) {
  if (seenPostcodes.has(store.postcode)) {
    continue
  }

  seenPostcodes.add(store.postcode)
  uniqueStores.push(store)
}

const seeds = []
const failures = []

for (let index = 0; index < uniqueStores.length; index += 1) {
  const store = uniqueStores[index]
  let result

  try {
    result = await postcodeLookup(store.postcode)
  } catch (error) {
    failures.push({ ...store, message: error.message })
    continue
  }

  const parentScore = 42 + ((index * 7) % 28)
  const recentRatings = 1 + (index % 3)

  seeds.push({
    id: `5d14af31-cf17-40ab-9d6a-500000000${String(index + 1).padStart(3, '0')}`,
    name: store.name,
    subtitle: store.subtitle,
    town: store.town,
    county: 'Greater Manchester',
    latitude: result.latitude,
    longitude: result.longitude,
    type: 'supermarket',
    verification_status: 'live',
    is_user_added: false,
    parent_score: parentScore,
    recent_ratings: recentRatings,
    status: statusFromScore(parentScore),
    best_time: index % 2 === 0 ? 'Early weekday mornings' : 'Weekday mid-mornings',
    worst_time: index % 2 === 0 ? 'Saturday late morning' : 'Friday after work',
    trend: index % 3 === 0 ? 'Usually consistent' : 'Varies a lot',
    created_at: new Date(Date.UTC(2026, 3, 26, 11, index, 0)).toISOString(),
    sourceLabel: store.sourceLabel,
    sourceUrl: store.sourceUrl,
  })
}

await fs.writeFile(outputPath, `${JSON.stringify(seeds, null, 2)}\n`, 'utf8')
console.log(`Wrote ${seeds.length} verified Greater Manchester seed rows to ${path.relative(cwd, outputPath)}`)
if (failures.length > 0) {
  console.log(`Skipped ${failures.length} rows due to postcode lookup errors`)
  console.log(JSON.stringify(failures, null, 2))
}
