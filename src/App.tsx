import { useEffect, useState, type FormEvent } from 'react'

type Tea = { id: number; name: string; note: string }
const ask = (path = '', init?: RequestInit): Promise<Tea[]> => fetch('/api/teas' + path, init).then((answer) => answer.json())

export default function App() {
  const [teas, setTeas] = useState<Tea[]>([])
  const [name, setName] = useState('')
  const [told, tell] = useState('')
  useEffect(() => { ask().then(setTeas) }, [])

  async function add(event: FormEvent) {
    event.preventDefault()
    setTeas(await ask('', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name }) }))
    tell(`Added ${name}`); setName('')
  }
  async function remove(tea: Tea) {
    if (!confirm(`Remove ${tea.name}?`)) return
    setTeas(await ask(`/${tea.id}`, { method: 'DELETE' }))
    tell(`Removed ${tea.name}`)
  }
  return (
    <main>
      <h1>Tea shelf</h1>
      <p>A small app with a server. In the live demo, the server is not there.</p>
      <ul>{teas.map((tea) => <li key={tea.id}><div><strong>{tea.name}</strong><span>{tea.note}</span></div><button aria-label={`Remove ${tea.name}`} onClick={() => remove(tea)}>Remove</button></li>)}</ul>
      <form onSubmit={add}><label>New tea <input value={name} onChange={(event) => setName(event.target.value)} required /></label><button>Add tea</button></form>
      <p role="status">{told}</p>
    </main>
  )
}
