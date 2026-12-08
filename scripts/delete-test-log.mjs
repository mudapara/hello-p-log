import https from 'https'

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

function request(method, url, headers, body) {
  return new Promise((resolve, reject) => {
    const u = new URL(url)
    const req = https.request(
      {
        hostname: u.hostname,
        path: u.pathname + u.search,
        method,
        headers: {
          ...headers,
          ...(body
            ? {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(body),
              }
            : {}),
        },
      },
      (res) => {
        let out = ''
        res.on('data', (c) => (out += c))
        res.on('end', () => resolve({ status: res.statusCode, body: out }))
      },
    )
    req.on('error', reject)
    if (body) req.write(body)
    req.end()
  })
}

const TEST_ID = '0b052248-26f4-4796-8358-d3ef5b8c9845'

const home = await get('https://www.hello-p-log.com/')
const bundlePath = home.body.match(/\/assets\/index-[^"']+\.js/)?.[0]
if (!bundlePath) throw new Error('bundle not found')
const bundle = await get(`https://www.hello-p-log.com${bundlePath}`)
const key = bundle.body.match(
  /eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/,
)?.[0]
if (!key) throw new Error('anon key not found')

const auth = { apikey: key, Authorization: `Bearer ${key}` }
const del = await request(
  'DELETE',
  `https://vdowkeogruymfibrhgdn.supabase.co/rest/v1/fart_logs?id=eq.${TEST_ID}`,
  auth,
)
console.log('delete', del.status, del.body || '(empty)')

const check = await get(
  `https://vdowkeogruymfibrhgdn.supabase.co/rest/v1/fart_logs?id=eq.${TEST_ID}&select=id,nickname`,
  auth,
)
console.log('remaining', check.body)
