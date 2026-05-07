import TodoItem from './TodoItem'

function TodoList({ todos, deleteTodo, toggleComplete, editTodo }) {

  if (todos.length === 0) {
    return (
      <p className="empty-text">
        No tasks added yet.
      </p>
    )
  }

  return (
    <div> {
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
            editTodo={editTodo}
          />
        ))
      }
</div>
 )
}

export default TodoList