import { useEffect, useState } from 'react'
import axios from 'axios'

import {
  FaTrash,
  FaEdit,
  FaSave,
  FaCheck
} from 'react-icons/fa'

function App() {

  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  const API = 'http://localhost:5000/api/todos'

  // FETCH TODOS
  const fetchTodos = async () => {

    try {

      const response = await axios.get(API)

      setTodos(response.data)

    } catch (error) {

      console.log(error)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  // ADD TODO
  const addTodo = async () => {

    if (!text.trim()) return

    try {

      await axios.post(API, {
        title: text,
      })

      setText('')

      fetchTodos()

    } catch (error) {

      console.log(error)
    }
  }

  // DELETE TODO
  const deleteTodo = async (id) => {

    try {

      await axios.delete(`${API}/${id}`)

      fetchTodos()

    } catch (error) {

      console.log(error)
    }
  }

  // TOGGLE COMPLETE
  const toggleComplete = async (todo) => {

    try {

      await axios.put(`${API}/${todo._id}`, {
        title: todo.title,
        completed: !todo.completed,
      })

      fetchTodos()

    } catch (error) {

      console.log(error)
    }
  }

  // EDIT TODO
  const startEdit = (todo) => {

    setEditingId(todo._id)

    setEditText(todo.title)
  }

  // SAVE EDIT
  const saveEdit = async (id, completed) => {

    try {

      await axios.put(`${API}/${id}`, {
        title: editText,
        completed,
      })

      setEditingId(null)

      fetchTodos()

    } catch (error) {

      console.log(error)
    }
  }

  // FILTER TODOS
  const filteredTodos = todos.filter((todo) => {

    if (filter === 'completed') {
      return todo.completed
    }

    if (filter === 'pending') {
      return !todo.completed
    }

    return true
  })

  return (

    <div className="app">

      <div className="todo-container">

        <h1>Todo App</h1>

        {/* INPUT */}

        <div className="input-section">

          <input
            type="text"
            placeholder="Enter task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button onClick={addTodo}>
            Add
          </button>

        </div>

        {/* FILTER */}

        <div className="filter-buttons">

          <button
            className={filter === 'all' ? 'active-filter' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>

          <button
            className={filter === 'completed' ? 'active-filter' : ''}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>

          <button
            className={filter === 'pending' ? 'active-filter' : ''}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>

        </div>

        {/* TODOS */}

        {
          filteredTodos.map((todo) => (

            <div
              className={`todo-card ${todo.completed ? 'completed' : ''}`}
              key={todo._id}
            >

              {
                editingId === todo._id ? (

                  <input
                    className="edit-input"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />

                ) : (

                  <h3>{todo.title}</h3>

                )
              }

              <div className="buttons">

                <button
                  className="complete-btn"
                  onClick={() => toggleComplete(todo)}
                >
                  <FaCheck />
                </button>

                {
                  editingId === todo._id ? (

                    <button
                      className="edit-btn"
                      onClick={() =>
                        saveEdit(todo._id, todo.completed)
                      }
                    >
                      <FaSave />
                    </button>

                  ) : (

                    <button
                      className="edit-btn"
                      onClick={() => startEdit(todo)}
                    >
                      <FaEdit />
                    </button>

                  )
                }

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo._id)}
                >
                  <FaTrash />
                </button>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default App