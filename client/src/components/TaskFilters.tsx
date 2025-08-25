import React from 'react';
import { TaskFilters as TaskFiltersType } from '../types';
import { Search, Filter, X } from 'lucide-react';
import './TaskFilters.css';

interface TaskFiltersProps {
  filters: TaskFiltersType;
  categories: string[];
  onFiltersChange: (filters: TaskFiltersType) => void;
}

const TaskFilters: React.FC<TaskFiltersProps> = ({
  filters,
  categories,
  onFiltersChange,
}) => {
  const handleSearchChange = (search: string) => {
    onFiltersChange({ ...filters, search: search || undefined });
  };

  const handleCategoryChange = (category: string) => {
    onFiltersChange({ ...filters, category: category || undefined });
  };

  const handleStatusChange = (completed: string) => {
    const completedValue = completed === 'all' ? undefined : completed === 'true';
    onFiltersChange({ ...filters, completed: completedValue });
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters = filters.search || filters.category || filters.completed !== undefined;

  return (
    <div className="task-filters">
      <div className="filters-header">
        <div className="filters-title">
          <Filter size={20} />
          <span>Filters</span>
        </div>
        {hasActiveFilters && (
          <button onClick={clearFilters} className="clear-filters-btn">
            <X size={16} />
            Clear All
          </button>
        )}
      </div>

      <div className="filters-content">
        <div className="search-filter">
          <div className="search-input-wrapper">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={filters.search || ''}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <label htmlFor="category-filter">Category</label>
            <select
              id="category-filter"
              value={filters.category || ''}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="filter-select"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="status-filter">Status</label>
            <select
              id="status-filter"
              value={filters.completed === undefined ? 'all' : filters.completed.toString()}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Tasks</option>
              <option value="false">Pending</option>
              <option value="true">Completed</option>
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="active-filters">
            {filters.search && (
              <span className="filter-tag">
                Search: "{filters.search}"
                <button
                  onClick={() => handleSearchChange('')}
                  className="remove-filter-btn"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {filters.category && (
              <span className="filter-tag">
                Category: {filters.category}
                <button
                  onClick={() => handleCategoryChange('')}
                  className="remove-filter-btn"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {filters.completed !== undefined && (
              <span className="filter-tag">
                Status: {filters.completed ? 'Completed' : 'Pending'}
                <button
                  onClick={() => handleStatusChange('all')}
                  className="remove-filter-btn"
                >
                  <X size={12} />
                </button>
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskFilters;
