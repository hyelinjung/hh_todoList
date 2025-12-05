const todoService = require('../services/todo');

/**
 * 모든 Todo 조회 컨트롤러
 * GET /api/todos
 */
const getAllTodos = async (req, res) => {
  try {
    // 쿼리 파라미터에서 필터 추출
    const filters = {};
    if (req.query.is_done !== undefined) {
      filters.is_done = req.query.is_done === 'true';
    }

    const todos = await todoService.getAllTodos(filters);
    res.status(200).json({
      success: true,
      data: todos,
      count: todos.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Todo 조회 중 오류가 발생했습니다.',
    });
  }
};

/**
 * ID로 Todo 조회 컨트롤러
 * GET /api/todos/:id
 */
const getTodoById = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await todoService.getTodoById(parseInt(id));

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    const statusCode = error.message.includes('찾을 수 없습니다') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: error.message || 'Todo 조회 중 오류가 발생했습니다.',
    });
  }
};

/**
 * Todo 생성 컨트롤러
 * POST /api/todos
 */
const createTodo = async (req, res) => {
  try {
    const { title, description, deadline } = req.body;

    const newTodo = await todoService.createTodo({
      title,
      description,
      deadline,
    });

    res.status(201).json({
      success: true,
      message: 'Todo가 성공적으로 생성되었습니다.',
      data: newTodo,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Todo 생성 중 오류가 발생했습니다.',
    });
  }
};

/**
 * Todo 수정 컨트롤러
 * PUT /api/todos/:id
 */
const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, is_done, deadline } = req.body;

    const updatedTodo = await todoService.updateTodo(parseInt(id), {
      title,
      description,
      is_done,
      deadline,
    });

    res.status(200).json({
      success: true,
      message: 'Todo가 성공적으로 수정되었습니다.',
      data: updatedTodo,
    });
  } catch (error) {
    const statusCode = error.message.includes('찾을 수 없습니다') ? 404 : 400;
    res.status(statusCode).json({
      success: false,
      message: error.message || 'Todo 수정 중 오류가 발생했습니다.',
    });
  }
};

/**
 * Todo 삭제 컨트롤러
 * DELETE /api/todos/:id
 */
const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    await todoService.deleteTodo(parseInt(id));

    res.status(200).json({
      success: true,
      message: 'Todo가 성공적으로 삭제되었습니다.',
    });
  } catch (error) {
    const statusCode = error.message.includes('찾을 수 없습니다') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: error.message || 'Todo 삭제 중 오류가 발생했습니다.',
    });
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};
