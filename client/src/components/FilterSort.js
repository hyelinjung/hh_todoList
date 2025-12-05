import React from 'react';
import './FilterSort.css';

const FilterSort = ({ filter, sortBy, onFilterChange, onSortChange }) => {
  return (
    <div className="filter-sort">
      <div className="filter-group">
        <label>필터:</label>
        <select value={filter} onChange={(e) => onFilterChange(e.target.value)}>
          <option value="all">전체</option>
          <option value="completed">완료</option>
          <option value="pending">미완료</option>
        </select>
      </div>

      <div className="sort-group">
        <label>정렬:</label>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="created_desc">최신순 (생성일)</option>
          <option value="created_asc">오래된순 (생성일)</option>
          <option value="updated_desc">최근 수정순</option>
          <option value="updated_asc">오래된 수정순</option>
          <option value="title_asc">제목순 (가나다)</option>
        </select>
      </div>
    </div>
  );
};

export default FilterSort;

