import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

function App() {
  const [dark, setDark] = useState(false)
  const [skills, setSkills] = useState([])

  useEffect(() => {
    async function fetchSkills() {
      const { data } = await supabase.from('skills').select('*')
      setSkills(data || [])
    }
    fetchSkills()
  }, [])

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
          {skills.map(skill => (
            <li key={skill.id}>{skill.name} ({skill.level})</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App