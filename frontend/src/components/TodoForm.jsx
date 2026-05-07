import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'

function TodoForm({ addTodo }) {

  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!text.trim()) return

    addTodo(text)

    setText('')
  }
   return (
    <form className="todo-form" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Enter your task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button type="submit">
        <FaPlus /> Add
      </button>

    </form>
  )
}

export default TodoForm