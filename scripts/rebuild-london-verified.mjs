import fs from 'node:fs/promises'
import path from 'node:path'

const cwd = process.cwd()
const outputPath = path.join(cwd, 'common', 'data', 'seeds', 'json', 'london.json')
const TESCO_LIMIT = 139

const supplementalStores = [
  ['ASDA London Tower Bridge Express', 'Tower Bridge Road, Southwark', 'London', 'SE1 3LW', 'ASDA official store locator + postcodes.io', 'https://storelocator.asda.com/south-east/london/153-tower-bridge-road'],
  ['ASDA Greenwich South Street Express', 'Greenwich South Street, Greenwich', 'London', 'SE10 8NX', 'ASDA official store locator + postcodes.io', 'https://storelocator.asda.com/south-east/london/123-greenwich-south-street'],
  ['ASDA Deptford Landings Express', 'Henry Street, Deptford', 'London', 'SE8 3GY', 'ASDA official store locator + postcodes.io', 'https://storelocator.asda.com/south-east/london/25-%26-27-henry-street'],
  ['ASDA Park Royal', 'Western Road, Park Royal', 'London', 'NW10 7LW', 'ASDA official store locator + postcodes.io', 'https://storelocator.asda.com/london/london'],
  ['ASDA Clapham Junction', 'Lavender Hill, Battersea', 'London', 'SW11 1JG', 'ASDA official store locator + postcodes.io', 'https://storelocator.asda.com/london/london'],
  ['ASDA Old Kent Road', 'Old Kent Road, Southwark', 'London', 'SE1 5AG', 'ASDA official store locator + postcodes.io', 'https://storelocator.asda.com/london/london'],
  ['ASDA South Harrow', 'Northolt Road, South Harrow', 'London', 'HA2 8JN', 'ASDA official store locator + postcodes.io', 'https://storelocator.asda.com/london/london'],
  ['ASDA Limehouse Station Express', 'Commercial Road, Limehouse', 'London', 'E1 0NE', 'ASDA official store locator + postcodes.io', 'https://storelocator.asda.com/london/london'],
  ['Co-op London Mill Street', 'Mill Street, Southwark', 'London', 'SE1 2DE', 'Co-op official store finder + postcodes.io', 'https://www.coop.co.uk/store-finder/SE1-2DE/unit-1-3-mill-street'],
  ['Co-op Colliers Wood High Street', 'High Street, Colliers Wood', 'London', 'SW19 2BY', 'Co-op official store finder + postcodes.io', 'https://www.coop.co.uk/store-finder/SW19-2BY/62-high-street'],
  ['Co-op Wanstead High Street', 'High Street, Wanstead', 'London', 'E11 2AE', 'Co-op official store finder + postcodes.io', 'https://www.coop.co.uk/store-finder/E11-2AE/87-high-street'],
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

async function fetchTescoLondonStores() {
  const response = await fetch('https://www.tesco.com/store-locator/london', {
    headers: {
      'User-Agent': 'Mozilla/5.0',
      Accept: 'text/html',
    },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch Tesco London directory: HTTP ${response.status}`)
  }

  const html = await response.text()
  const teaserRegex = /<li class="Directory-listTeaser">([\s\S]*?)<\/li>/g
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
      town: 'London',
      postcode: stripTags(postcode[1]),
      sourceLabel: 'Tesco official London directory + postcodes.io',
      sourceUrl: 'https://www.tesco.com/store-locator/london',
    })
  }

  const unique = []
  const seenPostcodes = new Set()

  for (const store of stores) {
    if (seenPostcodes.has(store.postcode)) {
      continue
    }

    seenPostcodes.add(store.postcode)
    unique.push(store)
  }

  return unique.slice(0, TESCO_LIMIT)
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

const tescoStores = await fetchTescoLondonStores()
const stores = [...tescoStores, ...supplementalStores.map(([name, subtitle, town, postcode, sourceLabel, sourceUrl]) => ({
  name,
  subtitle,
  town,
  postcode,
  sourceLabel,
  sourceUrl,
}))]

const seeds = []
const failures = []

for (let index = 0; index < stores.length; index += 1) {
  const store = stores[index]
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
    id: `7b24af31-cf17-40ab-9d6a-300000000${String(index + 1).padStart(3, '0')}`,
    name: store.name,
    subtitle: store.subtitle,
    town: store.town,
    county: 'London',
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
    created_at: new Date(Date.UTC(2026, 3, 23, 10, index, 0)).toISOString(),
    sourceLabel: store.sourceLabel,
    sourceUrl: store.sourceUrl,
  })
}

await fs.writeFile(outputPath, `${JSON.stringify(seeds, null, 2)}\n`, 'utf8')
console.log(`Wrote ${seeds.length} verified London seed rows to ${path.relative(cwd, outputPath)}`)
if (failures.length > 0) {
  console.log(`Skipped ${failures.length} rows due to postcode lookup errors`)
  console.log(JSON.stringify(failures, null, 2))
}
