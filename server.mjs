// A tiny server with made-up data. The live demo works without it.
import { createServer } from 'node:http'
let teas = [{ id: 1, name: 'Sencha', note: 'Green, grassy, two minutes at 75 °C' }, { id: 2, name: 'Assam', note: 'Black, malty, good with milk' }, { id: 3, name: 'Rooibos', note: 'No caffeine, steep as long as you like' }]
createServer(async (request, response) => {
  const send = (value) => { response.setHeader('content-type', 'application/json'); response.end(JSON.stringify(value)) }
  let body = ''; for await (const part of request) body += part
  if (request.method === 'POST') teas = [...teas, { id: teas.length + 1, note: 'Just added', ...JSON.parse(body) }]
  if (request.method === 'DELETE') teas = teas.filter(({ id }) => id !== Number(request.url.split('/').at(-1)))
  send(teas)
}).listen(4600, '127.0.0.1', () => console.log('API on http://127.0.0.1:4600'))
