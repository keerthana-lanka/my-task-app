import { useState, useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [suggestion, setSuggestion] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    fetch('http://localhost:5000/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data.map(t => ({...t, completed: false}))))
  }, [])

  async function addTask() {
    if (input === '') return
    const res = await fetch('http://localhost:5000/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input, priority })
    })
    const newTask = await res.json()
    setTasks([...tasks, {...newTask, completed: false}])
    setInput('')
  }

  async function deleteTask(id) {
    await fetch(`http://localhost:5000/api/tasks/${id}`, { method: 'DELETE' })
    setTasks(tasks.filter(t => t._id !== id))
  }

  function toggleComplete(id) {
    setTasks(tasks.map(t => t._id === id ? {...t, completed: !t.completed} : t))
  }

  async function getAISuggestion(title) {
    const res = await fetch('http://localhost:5000/api/ai-suggest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
    const data = await res.json()
    setSuggestion(data.suggestion)
  }

  const filteredTasks = tasks.filter(t => {
    if (filter === 'Completed') return t.completed
    if (filter === 'Pending') return !t.completed
    return true
  })

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'Arial', background: '#f9f9f9', padding: '20px', borderRadius: '12px' }}>
      <h1 style={{ textAlign: 'center' }}>📋 My Task App</h1>
      <p style={{ textAlign: 'center', color: '#666' }}>Keerthana's Tasks - AI Powered</p>

      <div style={{ display: 'flex', gap: '10px' }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Kottha task rayi..." style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: '10px', borderRadius: '8px' }}>
          <option>High</option><option>Medium</option><option>Low</option>
        </select>
        <button onClick={addTask} style={{ padding: '10px 18px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '8px' }}>Add</button>
      </div>

      {suggestion && <p style={{ background: '#e8f5e9', padding: '10px', borderRadius: '8px', marginTop: '15px' }}>🤖 AI: {suggestion}</p>}

      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '18px' }}>
        {['All', 'Pending', 'Completed'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: '7px 16px', borderRadius: '20px', border: 'none', background: filter === f ? '#673AB7' : '#ddd', color: filter === f ? 'white' : 'black', fontWeight: 'bold' }}>{f}</button>
        ))}
      </div>
      <p style={{ textAlign: 'center', fontSize: '13px', color: '#888' }}>{filteredTasks.length} tasks chupisthunna - {filter} lo</p>

      <ul style={{ listStyle: 'none', padding: 0, marginTop: '10px' }}>
        {filteredTasks.map((task) => (
          <li key={task._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '10px', marginBottom: '8px', borderRadius: '8px', opacity: task.completed ? 0.6 : 1 }}>
            <span>
              <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task._id)} style={{ marginRight: '8px', transform: 'scale(1.3)' }} />
              <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}><b>{task.title}</b> - {task.priority}</span>
              {task.completed && <span> ✅</span>}
            </span>
            <span>
              <button onClick={() => getAISuggestion(task.title)} style={{ marginRight: '8px', background: '#2196F3', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '6px' }}>AI ✨</button>
              <button onClick={() => deleteTask(task._id)} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '6px' }}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default App