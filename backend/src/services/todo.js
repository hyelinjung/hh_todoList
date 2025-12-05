const todoModel = require('../models/todo');

/**
 * 모든 Todo 조회 서비스
 * @param {Object} filters - 필터 옵션
 * @returns {Promise<Array>} Todo 배열
 */
const getAllTodos = async (filters = {}) => {
  try {
    const todos = await todoModel.findAll(filters);
    return todos;
  } catch (error) {
    throw new Error(`Todo 조회 실패: ${error.message}`);
  }
};

/**
 * ID로 Todo 조회 서비스
 * @param {number} id - Todo ID
 * @returns {Promise<Object>} Todo 객체
 */
const getTodoById = async (id) => {
  try {
    const todo = await todoModel.findById(id);
    if (!todo) {
      throw new Error('Todo를 찾을 수 없습니다.');
    }
    return todo;
  } catch (error) {
    throw new Error(`Todo 조회 실패: ${error.message}`);
  }
};

/**
 * Todo 생성 서비스
 * @param {Object} todoData - Todo 데이터
 * @returns {Promise<Object>} 생성된 Todo 객체
 */
const createTodo = async (todoData) => {
  try {
    // 유효성 검사
    if (!todoData.title || todoData.title.trim() === '') {
      throw new Error('제목은 필수입니다.');
    }

    const newTodo = await todoModel.create({
      title: todoData.title.trim(),
      description: todoData.description?.trim() || null,
      deadline: todoData.deadline || null,
    });

    return newTodo;
  } catch (error) {
    throw new Error(`Todo 생성 실패: ${error.message}`);
  }
};

/**
 * Todo 수정 서비스
 * @param {number} id - Todo ID
 * @param {Object} todoData - 수정할 데이터
 * @returns {Promise<Object>} 수정된 Todo 객체
 */
const updateTodo = async (id, todoData) => {
  try {
    // Todo 존재 여부 확인
    const existingTodo = await todoModel.findById(id);
    if (!existingTodo) {
      throw new Error('Todo를 찾을 수 없습니다.');
    }

    // 유효성 검사
    if (todoData.title !== undefined && todoData.title.trim() === '') {
      throw new Error('제목은 비어있을 수 없습니다.');
    }

    const updatedTodo = await todoModel.update(id, todoData);
    return updatedTodo;
  } catch (error) {
    throw new Error(`Todo 수정 실패: ${error.message}`);
  }
};

/**
 * Todo 삭제 서비스
 * @param {number} id - Todo ID
 * @returns {Promise<boolean>} 삭제 성공 여부
 */
const deleteTodo = async (id) => {
  try {
    // Todo 존재 여부 확인
    const existingTodo = await todoModel.findById(id);
    if (!existingTodo) {
      throw new Error('Todo를 찾을 수 없습니다.');
    }

    const deleted = await todoModel.remove(id);
    return deleted;
  } catch (error) {
    throw new Error(`Todo 삭제 실패: ${error.message}`);
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};
