import { useEffect, useState, type FormEvent } from 'react'

type Tea = { id: number; name: string; note: string }
async function ask<T>(path = '', init?: RequestInit): Promise<T> {
  const answer = await fetch('/api/teas' + path, init)
  if (!answer.ok) throw new Error(`The server answered ${answer.status}`)
  return answer.json()
}

export default function App() {
  const [teas, setTeas] = useState<Tea[]>([])
  const [name, setName] = useState('')
  const [told, tell] = useState('')
  useEffect(() => { ask<Tea[]>().then(setTeas, () => tell('Could not load the teas')) }, [])

  async function add(event: FormEvent) {
    event.preventDefault()
    try {
      const tea = await ask<Tea>('', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name }) })
      setTeas((now) => [...now.filter(({ id }) => id !== tea.id), tea])
      tell(`Added ${name}`); setName('')
    } catch { tell(`Could not add ${name}`) }
  }
  async function remove(tea: Tea) {
    if (!confirm(`Remove ${tea.name}?`)) return
    try {
      await ask(`/${tea.id}`, { method: 'DELETE' })
      setTeas((now) => now.filter(({ id }) => id !== tea.id))
      tell(`Removed ${tea.name}`)
    } catch { tell(`Could not remove ${tea.name}`) }
  }
  return (
    <main>
      <h1>Tea shelf</h1>
      <p>A small app with a server. In the live demo, the server is not there.</p>
      <form onSubmit={add}><label>New tea <input value={name} onChange={(event) => setName(event.target.value)} required /></label><button>Add tea</button><button type="button" onClick={() => setName('Oolong')}>Pick one for me</button></form>
      <ul>{teas.map((tea) => <li key={tea.id}><div><strong>{tea.name}</strong><span>{tea.note}</span></div><button aria-label={`Remove ${tea.name}`} onClick={() => remove(tea)}>Remove</button></li>)}</ul>
      <p role="status">{told}</p>
    </main>
  )
}
