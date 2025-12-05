import React from 'react';
import './TodoDetail.css';

const TodoDetail = ({ todo, onClose, onEdit, onToggle }) => {
  if (!todo) return null;

  const formatDate = (dateString) => {
    if (!dateString) return '없음';
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{todo.title}</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-section">
            <label>상태</label>
            <div className="detail-value">
              <input
                type="checkbox"
                checked={todo.is_done}
                onChange={() => onToggle(todo.id)}
                className="detail-checkbox"
              />
              <span>{todo.is_done ? '완료' : '미완료'}</span>
            </div>
          </div>

          {todo.description && (
            <div className="detail-section">
              <label>설명</label>
              <div className="detail-value description-text">
                {todo.description}
              </div>
            </div>
          )}

          <div className="detail-section">
            <label>생성일</label>
            <div className="detail-value">{formatDate(todo.created_at)}</div>
          </div>

          {todo.updated_at && todo.updated_at !== todo.created_at && (
            <div className="detail-section">
              <label>수정일</label>
              <div className="detail-value">{formatDate(todo.updated_at)}</div>
            </div>
          )}

          {todo.deadline && (
            <div className="detail-section">
              <label>마감일</label>
              <div className="detail-value">{formatDate(todo.deadline)}</div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-edit" onClick={() => onEdit(todo)}>
            수정
          </button>
          <button className="btn btn-close" onClick={onClose}>
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoDetail;

