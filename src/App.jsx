import { useState } from 'react'
import './App.css'

// The Rick & Morty API has 800+ characters, no API key needed.
// Each character returns: name, status, species, gender, origin, location, image
const TOTAL_CHARACTERS = 826
const API_BASE = 'https://rickandmortyapi.com/api/character'

function App () {
  const [character, setCharacter] = useState(null) 
  const [banList, setBanList] = useState([])
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Turn a raw API character into a flat object of just the attributes we use.
  // origin/location are nested objects in the API, so we reach in for .name here.
  function toCharacter(data) {
    return {
      id: data.id,
      name: data.name,
      image: data.image,
      species: data.species,
      status: data.status,
      gender: data.gender,
      origin: data.origin?.name || 'Unknown',
    }
  }

  function isAllowed(c) {
    const values = [c.species, c.status, c.gender, c.origin]
    return !values.some((v) => banList.includes(v))
  }

  async function fetchRandomCharacter() {
    const id = Math.floor(Math.random() * TOTAL_CHARACTERS) + 1
    const res = await fetch(`${API_BASE}/${id}`)
    if (!res.ok) throw new Error('Request failed')
    const data = await res.json()
    return toCharacter(data)
  }

  async function discover() {
    setLoading(true)
    setError(null)
    try {
      // Keep rolling until we find a character that passes the ban list.
      // Cap the attempts so a heavy ban list can never freeze the app.
      let next = null
      for (let attempt = 0; attempt < 25; attempt++) {
        const candidate = await fetchRandomCharacter()
        if (isAllowed(candidate)) {
          next = candidate
          break
        }
      }
 
      if (!next) {
        setError("Your ban list is blocking almost everything — try removing a few.")
        return
      }
 
      setCharacter(next)
      setHistory((prev) => [next, ...prev]) // newest first
    } catch (err) {
      console.error(err)
      setError('Something went wrong reaching the multiverse. Try again.')
    } finally {
      setLoading(false)
    }
  }
 
  // Click an attribute: add it to the ban list, or remove it if already there.
  function toggleBan(value) {
    setBanList((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    )
  }
 
  return (
    <div className="layout">
      {/* LEFT: history of everything seen this session */}
      <aside className="sidebar history">
        <h2>Who have we seen so far?</h2>
        <div className="history-list">
          {history.length === 0 && (
            <p className="muted">Nothing yet. Hit Discover!</p>
          )}
          {history.map((c, i) => (
            <div className="history-item" key={`${c.id}-${i}`}>
              <img src={c.image} alt={c.name} />
              <span>
                A {c.species} named {c.name} from {c.origin}
              </span>
            </div>
          ))}
        </div>
      </aside>
 
      {/* CENTER: the main discover card */}
      <main className="stage">
        <h1>Veni Vici!</h1>
        <p className="tagline">Discover characters from your wildest dreams!</p>
        <p className="emojis">👽🛸🔬🧪⚗️🌀👾🤖</p>
 
        {error && <p className="error">{error}</p>}
 
        {character && (
          <>
            <h2 className="name">{character.name}</h2>
            <div className="attributes">
              <button className="attr" onClick={() => toggleBan(character.species)}>
                {character.species}
              </button>
              <button className="attr" onClick={() => toggleBan(character.status)}>
                {character.status}
              </button>
              <button className="attr" onClick={() => toggleBan(character.gender)}>
                {character.gender}
              </button>
              <button className="attr" onClick={() => toggleBan(character.origin)}>
                {character.origin}
              </button>
            </div>
            <img className="portrait" src={character.image} alt={character.name} />
          </>
        )}
 
        {!character && !error && (
          <p className="muted center">Press Discover to meet someone.</p>
        )}
 
        <button className="discover" onClick={discover} disabled={loading}>
          <span className="shuffle">🔀</span>
          {loading ? ' Discovering…' : ' Discover!'}
        </button>
      </main>
 
      {/* RIGHT: the ban list */}
      <aside className="sidebar banlist">
        <h2>Ban List</h2>
        <p className="muted">Select an attribute in your listing to ban it</p>
        <div className="ban-items">
          {banList.length === 0 && (
            <p className="muted">Nothing banned yet.</p>
          )}
          {banList.map((value) => (
            <button key={value} className="ban-chip" onClick={() => toggleBan(value)}>
              {value}
            </button>
          ))}
        </div>
      </aside>
    </div>
  )
}
 
export default App