import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList = ({ todos, onToggle, onDelete, onEdit, onViewDetail }) => {
  if (!todos || todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <p>등록된 Todo가 없습니다. 새로운 Todo를 추가해보세요!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onViewDetail={onViewDetail}
        />
      ))}
    </div>
  );
};

export default TodoList;

