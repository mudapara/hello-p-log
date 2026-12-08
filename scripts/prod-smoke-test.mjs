import https from 'https'
import { randomUUID } from 'crypto'

function get(url, headers = {}) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers }, (res) => {
        let body = ''
        res.on('data', (c) => (body += c))
        res.on('end', () => resolve({ status: res.statusCode, body }))
      })
      .on('error', reject)
  })
}

function post(url, headers, body) {
  return new Promise((resolve, reject) => {
    const u = new URL(url)
    const req = https.request(
      {
        hostname: u.hostname,
        path: u.pathname + u.search,
        method: 'POST',
        headers: {
          ...headers,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
        },
      },
      (res) => {
        let out = ''
        res.on('data', (c) => (out += c))
        res.on('end', () => resolve({ status: res.statusCode, body: out }))
      },
    )
    req.on('error', reject)
    req.write(body)
    req.end()
  })
}

const home = await get('https://hello-p-log.vercel.app/')
const bundlePath = home.body.match(/\/assets\/index-[^"']+\.js/)?.[0]
if (!bundlePath) throw new Error('bundle not found')

const bundle = await get(`https://hello-p-log.vercel.app${bundlePath}`)
const key = bundle.body.match(
  /eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/,
)?.[0]
if (!key) throw new Error('anon key not found')

const auth = {
  apikey: key,
  Authorization: `Bearer ${key}`,
  Prefer: 'return=representation',
}

const id = randomUUID()
const now = new Date().toISOString()
const row = {
  id,
  user_id: null,
  source: 'user',
  latitude: 34.81444,
  longitude: 135.65083,
  created_at: now,
  logged_at: now,
  nickname: '本番確認ボット',
  gender: null,
  age_display: null,
  hide_gender: false,
  hide_age: false,
  main_component: 'テスト投稿（後で消してOK）',
  smell_type: '無臭',
  smell_type_other: null,
  smell_intensity: 1,
  smell_intensity_other: null,
  sound_text: 'プゥ…',
  sound_preset: 'small_pu',
  sound_other: null,
  busted_count: 0,
  busted_other: null,
  tactics: [],
  tactics_other: null,
  release_speed_kmh: null,
  release_speed_comparison: null,
  dilution_rate: null,
  social_impact: null,
  entity_type: 'human',
  animal_species: null,
  observed_confirmed: false,
  photo_data_url: null,
  photo_tap_x: null,
  photo_tap_y: null,
  blur_confirmed: false,
  fart_location: '自宅',
  fart_location_other: null,
  location_source: 'manual',
  map_prefecture: '大阪府',
  map_city: '枚方市',
}

const insert = await post(
  'https://vdowkeogruymfibrhgdn.supabase.co/rest/v1/fart_logs',
  auth,
  JSON.stringify(row),
)
console.log('insert', insert.status, insert.body.slice(0, 240))

const listUrl =
  'https://vdowkeogruymfibrhgdn.supabase.co/rest/v1/fart_logs?select=id,source,nickname,map_prefecture,map_city&order=created_at.desc&limit=10'
const list = await get(listUrl, { apikey: key, Authorization: `Bearer ${key}` })
const logs = JSON.parse(list.body)
const users = logs.filter((l) => l.source === 'user')
console.log(
  JSON.stringify(
    {
      sampleCount: logs.length,
      userInSample: users.length,
      hasTest: logs.some((l) => l.id === id),
      testId: id,
      latestUser: users[0] ?? null,
    },
    null,
    2,
  ),
)
