import fs from 'node:fs/promises'
import path from 'node:path'

const county = process.argv[2]

if (!county) {
  console.error('Usage: node scripts/generate-seed-upsert-sql.mjs <county-slug>')
  process.exit(1)
}

const cwd = process.cwd()
const jsonPath = path.join(cwd, 'common', 'data', 'seeds', 'json', `${county}.json`)
const outputDir = path.join(cwd, 'supabase', 'seeds')
const outputPath = path.join(outputDir, `${county}_locations_upsert.sql`)

const columns = [
  'id',
  'name',
  'subtitle',
  'latitude',
  'longitude',
  'type',
  'verification_status',
  'is_user_added',
  'parent_score',
  'recent_ratings',
  'status',
  'best_time',
  'worst_time',
  'trend',
  'created_at',
]

const updateColumns = columns.filter((column) => column !== 'id')

function quote(value) {
  if (value === null || value === undefined) {
    return 'null'
  }

  if (typeof value === 'boolean') {
    return value ? 'true' : 'false'
  }

  if (typeof value === 'number') {
    return String(value)
  }

  return `'${String(value).replaceAll("'", "''")}'`
}

const raw = await fs.readFile(jsonPath, 'utf8')
const seeds = JSON.parse(raw)

const values = seeds
  .map((seed) => `  (${columns.map((column) => quote(seed[column])).join(', ')})`)
  .join(',\n')

const updates = updateColumns
  .map((column) => `  ${column} = excluded.${column}`)
  .join(',\n')

const sql = `insert into public.parking_locations (
  ${columns.join(',\n  ')}
) values
${values}
on conflict (id) do update set
${updates};
`

await fs.mkdir(outputDir, { recursive: true })
await fs.writeFile(outputPath, sql, 'utf8')

console.log(`Generated ${path.relative(cwd, outputPath)}`)
