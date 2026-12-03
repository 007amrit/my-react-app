import { useState } from 'react'
import './App.css'

function App() {
  const [dark, setDark] = useState(false)

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <button className="toggle" onClick={() => setDark(!dark)}>
        {dark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
      <h1>My first React app is LIVE!</h1>
      <p>This is my first project. It will go live on Vercel.</p>
      <div className="card">
        <h2>What I know are following</h2>
        <ul>
          <li>WordPress</li>
          <li>Git (learning)</li>
          <li>React (just started)</li>
        </ul>
      </div>
    </div>
  )
}

export default App