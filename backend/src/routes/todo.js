const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todo');

/**
 * @route   GET /api/todos
 * @desc    모든 Todo 조회
 * @access  Public
 */
router.get('/', todoController.getAllTodos);

/**
 * @route   GET /api/todos/:id
 * @desc    ID로 Todo 조회
 * @access  Public
 */
router.get('/:id', todoController.getTodoById);

/**
 * @route   POST /api/todos
 * @desc    Todo 생성
 * @access  Public
 */
router.post('/', todoController.createTodo);

/**
 * @route   PUT /api/todos/:id
 * @desc    Todo 수정
 * @access  Public
 */
router.put('/:id', todoController.updateTodo);

/**
 * @route   DELETE /api/todos/:id
 * @desc    Todo 삭제
 * @access  Public
 */
router.delete('/:id', todoController.deleteTodo);

module.exports = router;
