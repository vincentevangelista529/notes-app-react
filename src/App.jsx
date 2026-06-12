import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const  [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes')
    return saved ? JSON.parse(saved) : []
  })
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const handleAdd = () => {
    if(title !== '' && body !== ''){
      setNotes([...notes, {title, body} ])
      setTitle('')
      setBody('')
    }
  }
 
  const handleDelete = (index) => {
    setNotes(notes.filter((_, i) => i !== index))
  }

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  return(
    <div>
    <h1>My Notes!</h1>
    <input className="title" type="text"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
     />

    <input className="body" type="text"
      value={body}
      onChange={(e) => setBody(e.target.value)}
     />
    <button className="notes-btn"
      onClick={handleAdd}
    >Add Notes</button>

    <ul className="notes-list">
      {notes.map((note, index) => (
        <li key={index}>
          <p>{note.title}</p>
          <p>{note.body}</p>
          <button
          onClick={() => handleDelete(index)}
          >Delete</button>
        </li>
      ))}
    </ul>

    </div>
  )
}

export default App