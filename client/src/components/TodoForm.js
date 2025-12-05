import React, { useState, useEffect } from 'react';
import './TodoForm.css';

const TodoForm = ({ todo, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadline: '',
  });

  useEffect(() => {
    if (todo) {
      setFormData({
        title: todo.title || '',
        description: todo.description || '',
        deadline: todo.deadline || '',
      });
    }
  }, [todo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('제목을 입력해주세요.');
      return;
    }
    onSubmit(formData);
    setFormData({ title: '', description: '', deadline: '' });
  };

  const handleCancel = () => {
    setFormData({ title: '', description: '', deadline: '' });
    if (onCancel) onCancel();
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h3>{todo ? 'Todo 수정' : '새 Todo 추가'}</h3>
      
      <div className="form-group">
        <label htmlFor="title">제목 *</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Todo 제목을 입력하세요"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">설명</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Todo 상세 내용을 입력하세요"
          rows="4"
        />
      </div>

      <div className="form-group">
        <label htmlFor="deadline">마감일</label>
        <input
          type="date"
          id="deadline"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-submit">
          {todo ? '수정하기' : '추가하기'}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn-cancel"
            onClick={handleCancel}
          >
            취소
          </button>
        )}
      </div>
    </form>
  );
};

export default TodoForm;

