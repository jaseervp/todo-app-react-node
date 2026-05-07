const express = require('express')

const router = express.Router()

const {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} = require('../controllers/todoController')

// GET ALL TODOS
router.get('/', getTodos)

// CREATE TODO
router.post('/', createTodo)

// UPDATE TODO
router.put('/:id', updateTodo)

// DELETE TODO
router.delete('/:id', deleteTodo)

module.exports = router