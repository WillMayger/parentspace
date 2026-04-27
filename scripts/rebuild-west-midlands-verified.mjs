import fs from 'node:fs/promises'
import path from 'node:path'

const cwd = process.cwd()
const outputPath = path.join(cwd, 'common', 'data', 'seeds', 'json', 'west-midlands.json')

const pages = [
  { slug: 'birmingham', town: 'Birmingham' },
  { slug: 'coventry', town: 'Coventry' },
  { slug: 'wolverhampton', town: 'Wolverhampton' },
  { slug: 'walsall', town: 'Walsall' },
  { slug: 'solihull', town: 'Solihull' },
  { slug: 'dudley', town: 'Dudley' },
  { slug: 'west-bromwich', town: 'West Bromwich' },
  { slug: 'sutton-coldfield', town: 'Sutton Coldfield' },
  { slug: 'stourbridge', town: 'Stourbridge' },
  { slug: 'halesowen', town: 'Halesowen' },
  { slug: 'oldbury', town: 'Oldbury' },
]

const supplementalStores = [
  ['ASDA Sheldon', '105 Kelynmead Road, Sheldon', 'Birmingham', 'B33 8LF', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/birmingham'],
  ['ASDA Harborne Express Petrol', '261-263 High Street, Harborne', 'Birmingham', 'B17 9QG', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/birmingham'],
  ['ASDA Bordesley Green', '271 Bordesley Green', 'Birmingham', 'B9 5EY', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/birmingham'],
  ['ASDA Aston Way Express Petrol', '305 Corporation Street', 'Birmingham', 'B4 7DT', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/birmingham'],
  ['ASDA Barnes Hill', '51 Barnes Hill', 'Birmingham', 'B29 5UP', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/birmingham'],
  ['ASDA Edgbaston Express', '573 Pershore Road', 'Birmingham', 'B29 7DF', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/birmingham'],
  ['ASDA Queslett', '6 Old Horns Crescent, Great Barr', 'Birmingham', 'B43 7HA', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/birmingham'],

  ['ASDA Abbey Park', 'Abbey Park - North London Road', 'Coventry', 'CV3 4AR', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/coventry'],
  ['ASDA Coventry', 'Brade Drive', 'Coventry', 'CV2 2PN', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/coventry'],
  ['ASDA Coventry Daventry Road', 'Daventry Road, Cheylesmore', 'Coventry', 'CV3 5HN', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/coventry'],
  ['ASDA Coventry Jubilee Crescent', 'Jubilee Crescent, Radford', 'Coventry', 'CV6 3EX', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/coventry'],

  ['ASDA Wolverhampton', 'Jack Hayward Way - Waterloo Road', 'Wolverhampton', 'WV1 4DE', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/wolverhampton'],
  ['ASDA Merryhill Express Petrol', '220/230 Coalway Road', 'Wolverhampton', 'WV3 7NN', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/wolverhampton'],
  ['ASDA Millfields Express Petrol', '40301 Millfields Road', 'Wolverhampton', 'WV14 0QJ', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/wolverhampton'],
  ['ASDA Gateway Express Petrol', 'Stafford Road', 'Wolverhampton', 'WV10 7ER', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/wolverhampton'],
  ['ASDA Heath Town', 'Wolverhampton Road, Heath Town', 'Wolverhampton', 'WV10 0QB', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/wolverhampton'],

  ['ASDA Chelmsley Wood', '341 Bosworth Drive', 'Solihull', 'B37 5EX', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/solihull'],
  ['ASDA Solihull New Con Express Petrol', '94-96 High Street, Solihull Lodge', 'Solihull', 'B91 1BB', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/solihull'],
  ['ASDA Bickenhill Express Petrol', 'Coventry Road', 'Solihull', 'B92 0EH', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/solihull'],
  ['ASDA Shirley', 'Parkgate, Stratford Road, Shirley', 'Solihull', 'B90 3GG', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/solihull'],
  ['ASDA Widney Express Petrol', 'Widney Road, Knowle', 'Solihull', 'B93 9DZ', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/solihull'],

  ['ASDA Primley Express Petrol', '354 Wolverhampton Road', 'Walsall', 'WS2 8RN', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/walsall'],
  ['ASDA Leamore Express Petrol', '570 Bloxwich Road, Leamore', 'Walsall', 'WS3 2BB', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/walsall'],
  ['ASDA St Matthews', 'George Street', 'Walsall', 'WS1 1RS', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/walsall'],
  ['ASDA Bloxwich', 'Woodall Street', 'Walsall', 'WS3 3JR', 'ASDA official city directory + postcodes.io', 'https://storelocator.asda.com/west-midlands/walsall'],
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
    id: `6c14af31-cf17-40ab-9d6a-400000000${String(index + 1).padStart(3, '0')}`,
    name: store.name,
    subtitle: store.subtitle,
    town: store.town,
    county: 'West Midlands',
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
    created_at: new Date(Date.UTC(2026, 3, 26, 9, index, 0)).toISOString(),
    sourceLabel: store.sourceLabel,
    sourceUrl: store.sourceUrl,
  })
}

await fs.writeFile(outputPath, `${JSON.stringify(seeds, null, 2)}\n`, 'utf8')
console.log(`Wrote ${seeds.length} verified West Midlands seed rows to ${path.relative(cwd, outputPath)}`)
if (failures.length > 0) {
  console.log(`Skipped ${failures.length} rows due to postcode lookup errors`)
  console.log(JSON.stringify(failures, null, 2))
}
