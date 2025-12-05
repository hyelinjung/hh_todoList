import React, { useState, useEffect } from 'react';
import TodoList from '../components/TodoList';
import TodoForm from '../components/TodoForm';
import TodoDetail from '../components/TodoDetail';
import FilterSort from '../components/FilterSort';
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from '../api/todo.api';
import './TodoPage.css';

const TodoPage = () => {
  const [todos, setTodos] = useState([]);
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created_desc');

  // Todo 목록 가져오기
  const fetchTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getTodos();
      setTodos(response.data);
    } catch (err) {
      setError('Todo 목록을 불러오는데 실패했습니다.');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // 필터링 및 정렬 적용
  useEffect(() => {
    let filtered = [...todos];

    // 필터링
    if (filter === 'completed') {
      filtered = filtered.filter((todo) => todo.is_done);
    } else if (filter === 'pending') {
      filtered = filtered.filter((todo) => !todo.is_done);
    }

    // 정렬
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'created_desc':
          return new Date(b.created_at) - new Date(a.created_at);
        case 'created_asc':
          return new Date(a.created_at) - new Date(b.created_at);
        case 'updated_desc':
          return new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at);
        case 'updated_asc':
          return new Date(a.updated_at || a.created_at) - new Date(b.updated_at || b.created_at);
        case 'title_asc':
          return a.title.localeCompare(b.title, 'ko');
        default:
          return 0;
      }
    });

    setFilteredTodos(filtered);
  }, [todos, filter, sortBy]);

  // Todo 생성
  const handleCreate = async (formData) => {
    try {
      await createTodo(formData);
      setShowForm(false);
      fetchTodos();
    } catch (err) {
      setError('Todo 생성에 실패했습니다.');
      console.error('Error creating todo:', err);
    }
  };

  // Todo 수정
  const handleUpdate = async (formData) => {
    if (!editingTodo) return;
    try {
      await updateTodo(editingTodo.id, formData);
      setEditingTodo(null);
      setShowForm(false);
      fetchTodos();
    } catch (err) {
      setError('Todo 수정에 실패했습니다.');
      console.error('Error updating todo:', err);
    }
  };

  // Todo 삭제
  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    try {
      await deleteTodo(id);
      fetchTodos();
      if (selectedTodo?.id === id) {
        setSelectedTodo(null);
      }
    } catch (err) {
      setError('Todo 삭제에 실패했습니다.');
      console.error('Error deleting todo:', err);
    }
  };

  // Todo 완료 상태 토글
  const handleToggle = async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    try {
      await updateTodo(id, { is_done: !todo.is_done });
      fetchTodos();
      if (selectedTodo?.id === id) {
        setSelectedTodo((prev) => ({ ...prev, is_done: !prev.is_done }));
      }
    } catch (err) {
      setError('상태 변경에 실패했습니다.');
      console.error('Error toggling todo:', err);
    }
  };

  // 수정 모드 시작
  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setShowForm(true);
    setSelectedTodo(null);
  };

  // 상세 보기
  const handleViewDetail = (todo) => {
    setSelectedTodo(todo);
  };

  // 폼 취소
  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTodo(null);
  };

  return (
    <div className="todo-page">
      <header className="todo-header">
        <h1>혜린이와 희인이의 Todo List</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingTodo(null);
            setShowForm(!showForm);
          }}
        >
          {showForm ? '목록 보기' : '+ 새 Todo 추가'}
        </button>
      </header>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {showForm && (
        <div className="todo-form-container">
          <TodoForm
            todo={editingTodo}
            onSubmit={editingTodo ? handleUpdate : handleCreate}
            onCancel={handleCancelForm}
          />
        </div>
      )}

      {!showForm && (
        <>
          <FilterSort
            filter={filter}
            sortBy={sortBy}
            onFilterChange={setFilter}
            onSortChange={setSortBy}
          />

          {loading ? (
            <div className="loading">로딩 중...</div>
          ) : (
            <TodoList
              todos={filteredTodos}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
              onViewDetail={handleViewDetail}
            />
          )}
        </>
      )}

      {selectedTodo && (
        <TodoDetail
          todo={selectedTodo}
          onClose={() => setSelectedTodo(null)}
          onEdit={handleEdit}
          onToggle={handleToggle}
        />
      )}
    </div>
  );
};

export default TodoPage;

