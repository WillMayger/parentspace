import fs from 'node:fs/promises'
import path from 'node:path'

const cwd = process.cwd()
const outputPath = path.join(cwd, 'common', 'data', 'seeds', 'json', 'west-yorkshire.json')

const pages = [
  { slug: 'leeds', town: 'Leeds' },
  { slug: 'bradford', town: 'Bradford' },
  { slug: 'wakefield', town: 'Wakefield' },
  { slug: 'huddersfield', town: 'Huddersfield' },
  { slug: 'halifax', town: 'Halifax' },
  { slug: 'dewsbury', town: 'Dewsbury' },
  { slug: 'castleford', town: 'Castleford' },
  { slug: 'batley', town: 'Batley' },
  { slug: 'pontefract', town: 'Pontefract' },
  { slug: 'ilkley', town: 'Ilkley' },
  { slug: 'shipley', town: 'Shipley' },
  { slug: 'bingley', town: 'Bingley' },
  { slug: 'pudsey', town: 'Pudsey' },
  { slug: 'brighouse', town: 'Brighouse' },
  { slug: 'mirfield', town: 'Mirfield' },
  { slug: 'cleckheaton', town: 'Cleckheaton' },
  { slug: 'ossett', town: 'Ossett' },
  { slug: 'sowerby-bridge', town: 'Sowerby Bridge' },
]

const supplementalStores = [
  ['ASDA Leeds Express Petrol', '303 Dewsbury Road, Leeds', 'Leeds', 'LS11 5LQ', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Kirkstall', '385 Kirkstall Road, Kirkstall', 'Leeds', 'LS4 2EZ', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Alwoodley Express Petrol', '495 Harrogate Road, Leeds', 'Leeds', 'LS17 7DA', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Armley Express Petrol', 'Armley Road, Leeds', 'Leeds', 'LS12 2QN', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Harehills', 'Harehills Lane, Leeds', 'Leeds', 'LS9 6EU', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Middleton', 'Holme Well Road, Leeds', 'Leeds', 'LS10 4TQ', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Adel', 'Holt Road, Holt Park', 'Leeds', 'LS16 7RY', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Killingbeck', 'Killingbeck Drive, Leeds', 'Leeds', 'LS14 6UF', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Wortley Oldfield Lane', 'Oldfield Lane, Wortley', 'Leeds', 'LS12 4BP', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Lawnswood Express Petrol', 'Otley Road, Leeds', 'Leeds', 'LS16 8AA', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Pudsey', 'Owlcotes Shopping Centre, Pudsey', 'Pudsey', 'LS28 6AR', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Scott Hall Express Petrol', 'Scott Hall Road, Leeds', 'Leeds', 'LS7 2NA', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Roundhay Express Petrol', 'Street Lane, Roundhay', 'Leeds', 'LS8 1BD', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],
  ['ASDA Coronation Express Petrol', 'Wetherby Road, Leeds', 'Leeds', 'LS17 8ND', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/leeds'],

  ['ASDA Greengates', '147 New Line, Greengates', 'Bradford', 'BD10 0BT', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/bradford'],
  ['ASDA Bradford - Toller Lane Express', '411 Toller Lane, Bradford', 'Bradford', 'BD9 5NN', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/bradford'],
  ['ASDA Little Horton', 'Canterbury Avenue, Little Horton', 'Bradford', 'BD5 0PX', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/bradford'],
  ['ASDA Bradford Cemetery Road', 'Cemetery Road, Lidget Green', 'Bradford', 'BD7 2QX', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/bradford'],
  ['ASDA Bradford', 'Rooley Lane, Bradford', 'Bradford', 'BD4 7SR', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/bradford'],
  ['ASDA Ring Road Express Petrol', 'Rooley Lane, Bradford', 'Bradford', 'BD4 7SJ', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/bradford'],

  ['ASDA Lupset Express Petrol', '323 Horbury Road, Wakefield', 'Wakefield', 'WF2 8JN', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/wakefield'],
  ['ASDA Stanley Express Petrol', 'Aberford Road, Wakefield', 'Wakefield', 'WF3 4NF', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/wakefield'],
  ['ASDA Wakefield', 'Asdale Road, Wakefield', 'Wakefield', 'WF2 7EQ', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/wakefield'],
  ['ASDA Wakefield Dewsbury Road', 'Dewsbury Road, Wakefield', 'Wakefield', 'WF2 9BL', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/wakefield'],

  ['ASDA Huddersfield', 'Longhill Road - Off Bradford Road, Huddersfield', 'Huddersfield', 'HD2 2LQ', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/huddersfield'],
  ['ASDA Aspley', 'Carr Pit Road, Aspley', 'Huddersfield', 'HD5 9AD', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/huddersfield'],
  ['ASDA Milnsbridge Express Petrol', '819 Manchester Road, Huddersfield', 'Huddersfield', 'HD4 5SX', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/huddersfield'],

  ['ASDA Glasshoughton', 'Leeds Road, Glasshoughton', 'Castleford', 'WF10 5EL', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/castleford'],
  ['ASDA Castleford Holywell Lane Express', '197 Holywell Lane, Castleford', 'Castleford', 'WF10 3HH', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/castleford'],

  ['ASDA Halifax Express Petrol', 'Skircoat Road, Halifax', 'Halifax', 'HX1 2JN', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/halifax'],
  ['ASDA Halifax', 'Thrum Hall Lane, Halifax', 'Halifax', 'HX1 4PG', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/halifax'],

  ['ASDA Dewsbury', 'Mill Street West, Dewsbury', 'Dewsbury', 'WF12 9AE', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/dewsbury'],
  ['ASDA Batley', 'Batley Shopping Centre, Alfred Way', 'Batley', 'WF17 5DR', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/yorkshire-%26-humber/batley'],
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
    id: `8d14af31-cf17-40ab-9d6a-600000000${String(index + 1).padStart(3, '0')}`,
    name: store.name,
    subtitle: store.subtitle,
    town: store.town,
    county: 'West Yorkshire',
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
    created_at: new Date(Date.UTC(2026, 3, 26, 12, index, 0)).toISOString(),
    sourceLabel: store.sourceLabel,
    sourceUrl: store.sourceUrl,
  })
}

await fs.writeFile(outputPath, `${JSON.stringify(seeds, null, 2)}\n`, 'utf8')
console.log(`Wrote ${seeds.length} verified West Yorkshire seed rows to ${path.relative(cwd, outputPath)}`)
if (failures.length > 0) {
  console.log(`Skipped ${failures.length} rows due to postcode lookup errors`)
  console.log(JSON.stringify(failures, null, 2))
}
