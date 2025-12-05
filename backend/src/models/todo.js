const { query } = require('../db');

/**
 * 모든 Todo 조회
 * @param {Object} filters - 필터 옵션 (is_done 등)
 * @returns {Promise<Array>} Todo 배열
 */
const findAll = async (filters = {}) => {
  let sql = 'SELECT * FROM todos WHERE 1=1';
  const params = [];
  let paramIndex = 1;

  // 완료 여부 필터링
  if (filters.is_done !== undefined) {
    sql += ` AND is_done = $${paramIndex}`;
    params.push(filters.is_done);
    paramIndex++;
  }

  // 정렬 (기본값: 최신순)
  sql += ' ORDER BY created_at DESC';

  const result = await query(sql, params);
  return result.rows;
};

/**
 * ID로 Todo 조회
 * @param {number} id - Todo ID
 * @returns {Promise<Object>} Todo 객체
 */
const findById = async (id) => {
  const sql = 'SELECT * FROM todos WHERE id = $1';
  const result = await query(sql, [id]);
  return result.rows[0];
};

/**
 * Todo 생성
 * @param {Object} todoData - Todo 데이터 (title, description, deadline 등)
 * @returns {Promise<Object>} 생성된 Todo 객체
 */
const create = async (todoData) => {
  const { title, description, deadline } = todoData;
  const sql = `
    INSERT INTO todos (title, description, deadline)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  const result = await query(sql, [title, description || null, deadline || null]);
  return result.rows[0];
};

/**
 * Todo 수정
 * @param {number} id - Todo ID
 * @param {Object} todoData - 수정할 데이터
 * @returns {Promise<Object>} 수정된 Todo 객체
 */
const update = async (id, todoData) => {
  const fields = [];
  const values = [];
  let paramIndex = 1;

  // 수정할 필드만 동적으로 추가
  if (todoData.title !== undefined) {
    fields.push(`title = $${paramIndex}`);
    values.push(todoData.title);
    paramIndex++;
  }
  if (todoData.description !== undefined) {
    fields.push(`description = $${paramIndex}`);
    values.push(todoData.description);
    paramIndex++;
  }
  if (todoData.is_done !== undefined) {
    fields.push(`is_done = $${paramIndex}`);
    values.push(todoData.is_done);
    paramIndex++;
  }
  if (todoData.deadline !== undefined) {
    fields.push(`deadline = $${paramIndex}`);
    values.push(todoData.deadline);
    paramIndex++;
  }

  if (fields.length === 0) {
    throw new Error('수정할 데이터가 없습니다.');
  }

  values.push(id);
  const sql = `
    UPDATE todos 
    SET ${fields.join(', ')}
    WHERE id = $${paramIndex}
    RETURNING *
  `;
  const result = await query(sql, values);
  return result.rows[0];
};

/**
 * Todo 삭제
 * @param {number} id - Todo ID
 * @returns {Promise<boolean>} 삭제 성공 여부
 */
const remove = async (id) => {
  const sql = 'DELETE FROM todos WHERE id = $1 RETURNING id';
  const result = await query(sql, [id]);
  return result.rows.length > 0;
};

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
