const Todo = require('../models/Todo')

// GET TODOS
const getTodos = async (req, res) => {

  try {

    const todos = await Todo.find().sort({ createdAt: -1 })

    res.json(todos)

  } catch (error) {

    res.status(500).json({
      message: error.message,
    })
  }
}

// CREATE TODO
const createTodo = async (req, res) => {

  try {

    const todo = await Todo.create({
      title: req.body.title,
    })

    res.status(201).json(todo)

  } catch (error) {

    res.status(500).json({
      message: error.message,
    })
  }
}

// UPDATE TODO
const updateTodo = async (req, res) => {

  try {

    const todo = await Todo.findById(req.params.id)

    if (!todo) {
      return res.status(404).json({
        message: 'Todo not found',
      })
    }

    todo.title = req.body.title || todo.title

    todo.completed =
      req.body.completed !== undefined
        ? req.body.completed
        : todo.completed

    const updatedTodo = await todo.save()

    res.json(updatedTodo)

  } catch (error) {

    res.status(500).json({
      message: error.message,
    })
  }
}

// DELETE TODO
const deleteTodo = async (req, res) => {

  try {

    const todo = await Todo.findById(req.params.id)

    if (!todo) {
      return res.status(404).json({
        message: 'Todo not found',
      })
    }

    await todo.deleteOne()

    res.json({
      message: 'Todo deleted',
    })

  } catch (error) {

    res.status(500).json({
      message: error.message,
    })
  }
}

module.exports = {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
}