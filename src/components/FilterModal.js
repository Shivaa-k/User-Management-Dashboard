import React, { useState } from 'react';

const FilterModal = ({ filters, onApply, onClose }) => {
  const [localFilters, setLocalFilters] = useState({
    name: filters.name || '',
    email: filters.email || '',
    phone: filters.phone || '',
    website: filters.website || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply(localFilters);
    onClose();
  };

  const handleClear = () => {
    setLocalFilters({ name: '', email: '', phone: '', website: '' });
    onApply({});
    onClose();
  };

  const handleChange = (e) => {
    setLocalFilters(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Filter Users</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={localFilters.name}
              onChange={handleChange}
              placeholder="Filter by name..."
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="text"
              name="email"
              value={localFilters.email}
              onChange={handleChange}
              placeholder="Filter by email..."
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={localFilters.phone}
              onChange={handleChange}
              placeholder="Filter by phone..."
            />
          </div>

          <div className="form-group">
            <label>Website</label>
            <input
              type="text"
              name="website"
              value={localFilters.website}
              onChange={handleChange}
              placeholder="Filter by website..."
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="button" onClick={handleClear} className="btn btn-secondary">
              Clear All
            </button>
            <button type="submit" className="btn btn-primary">
              Apply Filters
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FilterModal;