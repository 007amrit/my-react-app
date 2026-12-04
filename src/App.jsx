import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

function App() {
  const [dark, setDark] = useState(false)
  const [skills, setSkills] = useState([])
  const [newName, setNewName] = useState('')
  const [newLevel, setNewLevel] = useState('learning')
  const [newCategory, setNewCategory] = useState('')

  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [editLevel, setEditLevel] = useState('')
  const [editCategory, setEditCategory] = useState('')

  async function fetchSkills() {
    const { data } = await supabase.from('skills').select('*').order('id')
    setSkills(data || [])
  }
  
  useEffect(() => {
    fetchSkills()
  }, [])

  async function addSkill() {
    if (!newName.trim()) return
    await supabase.from('skills').insert({ name: newName, level: newLevel, category: newCategory })
    setNewName('')
    setNewLevel('learning')
    setNewCategory('')
    fetchSkills()
  }

  async function deleteSkill(id) {
    await supabase.from('skills').delete().eq('id', id)
    fetchSkills()
  }

  async function clearAll() {
    await supabase.from('skills').delete().neq('id', 0)
    fetchSkills()
  }

  async function changeRating(skill, step) {
    const rating = skill.rating + step
    if (rating < 1 || rating > 5) return
    const { error } = await supabase.from('skills').update({ rating }).eq('id', skill.id)
    if (error) {
      console.error('Could not change rating:', error.message)
      return
    }
    fetchSkills()
  }

  function startEdit(skill) {
    setEditingId(skill.id)
    setEditName(skill.name)
    setEditLevel(skill.level)
    setEditCategory(skill.category || '')
  }

  async function saveEdit() {
    await supabase.from('skills').update({ name: editName, level: editLevel, category: editCategory }).eq('id', editingId)
    setEditingId(null)
    fetchSkills()
  }


  return (
    <div className={dark ? 'app dark' : 'app'}>
      <button className="toggle" onClick={() => setDark(!dark)}>
        {dark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
      <h1>My first React app is LIVE!</h1>
      <p>This is my first project. It will go live on Vercel.</p>

      <div className="card">
        <h2>Add a Skill</h2>
        <div className="form">
          <input
            type="text"
            placeholder="Skill name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <select value={newLevel} onChange={(e) => setNewLevel(e.target.value)}>
            <option value="just started">just started</option>
            <option value="learning">learning</option>
            <option value="intermediate">intermediate</option>
            <option value="expert">expert</option>
          </select>
          <input
            type="text"
            placeholder="Category"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button onClick={addSkill}>Add</button>
        </div>
      </div>

      <div className="card">
        <h2>My Skills</h2>
        <ul>
          {skills.map(skill => (


            <li key={skill.id}>
              {editingId === skill.id ? (
                <>
                  <input value={editName} onChange={(e) => setEditName(e.target.value)} />
                  <select value={editLevel} onChange={(e) => setEditLevel(e.target.value)}>
                    <option value="just started">just started</option>
                    <option value="learning">learning</option>
                    <option value="intermediate">intermediate</option>
                    <option value="expert">expert</option>
                  </select>
                  <input placeholder="Category" value={editCategory} onChange={(e) => setEditCategory(e.target.value)} />
                  <button onClick={saveEdit}>💾</button>
                  <button onClick={() => setEditingId(null)}>✕</button>
                </>
              ) : (
                <>
                  {skill.name} ({skill.level}){skill.category && ` - ${skill.category}`}
                  <span> {'★'.repeat(skill.rating)}{'☆'.repeat(5 - skill.rating)} </span>
                  <button aria-label="Lower rating" onClick={() => changeRating(skill, -1)} disabled={skill.rating <= 1}>−</button>
                  <button aria-label="Raise rating" onClick={() => changeRating(skill, 1)} disabled={skill.rating >= 5}>+</button>
                  <button className="edit-btn" onClick={() => startEdit(skill)}>✏️</button>
                  <button className="delete-btn" onClick={() => deleteSkill(skill.id)}>✕</button>
                </>
              )}
            </li>

          ))}
        </ul>
        {skills.length > 0 && (
          <button onClick={clearAll}>Clear All</button>
        )}
      </div>
    </div>
  )
}

export default App