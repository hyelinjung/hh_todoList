import React from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggle, onDelete, onEdit, onViewDetail }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={`todo-item ${todo.is_done ? 'completed' : ''}`}>
      <div className="todo-item-header">
        <input
          type="checkbox"
          checked={todo.is_done}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        <h3 className="todo-title" onClick={() => onViewDetail(todo)}>
          {todo.title}
        </h3>
      </div>
      
      {todo.description && (
        <p className="todo-description">{todo.description}</p>
      )}
      
      <div className="todo-meta">
        <span className="todo-date">
          생성일: {formatDate(todo.created_at)}
        </span>
        {todo.updated_at && todo.updated_at !== todo.created_at && (
          <span className="todo-date">
            수정일: {formatDate(todo.updated_at)}
          </span>
        )}
      </div>
      
      <div className="todo-actions">
        <button
          className="btn btn-edit"
          onClick={() => onEdit(todo)}
        >
          수정
        </button>
        <button
          className="btn btn-delete"
          onClick={() => onDelete(todo.id)}
        >
          삭제
        </button>
      </div>
    </div>
  );
};

export default TodoItem;

