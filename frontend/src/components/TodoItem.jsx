import { useState } from 'react'
import {
  FaTrash,
  FaEdit,
  FaSave,
  FaCheck
} from 'react-icons/fa'

function TodoItem({
  todo,
  deleteTodo,
  toggleComplete,
  editTodo,
}) {

  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    if (isEditing) {
      editTodo(todo.id, editText)
    }

    setIsEditing(!isEditing)
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>

      {
        isEditing ? (
          <input
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
        ) : (
          <h3>{todo.text}</h3>
        )
      }
       <div className="todo-buttons">

        <button
          className="complete-btn"
          onClick={() => toggleComplete(todo.id)}
        >
          <FaCheck />
        </button>

        <button
          className="edit-btn"
          onClick={handleEdit}
        >
          {
            isEditing
              ? <FaSave />
              : <FaEdit />
          }
        </button>
        <button
          className="delete-btn"
          onClick={() => deleteTodo(todo.id)}
        >
          <FaTrash />
        </button>

      </div>

    </div>
  )
}

export default TodoItem