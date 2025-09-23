import React, { useState, useEffect, useCallback } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import FilterModal from './components/FilterModal';
import Pagination from './components/Pagination';
import { getUsers, createUser, updateUser, deleteUser } from './services/api';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(10);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const applyFiltersAndSearch = useCallback(() => {
    let filtered = [...users];

    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        filtered = filtered.filter(user =>
          user[key]?.toLowerCase().includes(filters[key].toLowerCase())
        );
      }
    });

    if (sortBy) {
      filtered.sort((a, b) => {
        if (a[sortBy] < b[sortBy]) return -1;
        if (a[sortBy] > b[sortBy]) return 1;
        return 0;
      });
    }

    setFilteredUsers(filtered);
    setCurrentPage(1);
  }, [users, filters, searchTerm, sortBy]);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  useEffect(() => {
    applyFiltersAndSearch();
  }, [applyFiltersAndSearch]);



  const handleAddUser = async (userData) => {
    try {
      const newUser = await createUser(userData);
      setUsers(prev => [...prev, { ...newUser, id: Date.now() }]);
      setShowForm(false);
    } catch (err) {
      setError('Failed to add user. Please try again.');
    }
  };

  const handleUpdateUser = async (userData) => {
    try {
      const updatedUser = await updateUser(editingUser.id, userData);
      setUsers(prev => prev.map(user =>
        user.id === editingUser.id ? { ...updatedUser, id: editingUser.id } : user
      ));
      setEditingUser(null);
      setShowForm(false);
    } catch (err) {
      setError('Failed to update user. Please try again.');
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
        setUsers(prev => prev.filter(user => user.id !== id));
      } catch (err) {
        setError('Failed to delete user. Please try again.');
      }
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="app">
      <header className="header">
        <h1>User Management Dashboard</h1>
      </header>

      <main className="main">
        {error && <div className="error">{error}</div>}

        <div className="controls">
          <button onClick={() => setShowForm(true)} className="btn btn-primary">
            Add User
          </button>
          <button onClick={() => setShowFilter(true)} className="btn btn-secondary">
            Filter
          </button>
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="">Sort by...</option>
            <option value="name">Name</option>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
          </select>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            <UserList
              users={currentUsers}
              onEdit={handleEditUser}
              onDelete={handleDeleteUser}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              usersPerPage={usersPerPage}
              totalUsers={filteredUsers.length}
              onPageChange={setCurrentPage}
              onUsersPerPageChange={setUsersPerPage}
            />
          </>
        )}

        {showForm && (
          <UserForm
            user={editingUser}
            onSubmit={editingUser ? handleUpdateUser : handleAddUser}
            onCancel={() => {
              setShowForm(false);
              setEditingUser(null);
            }}
          />
        )}

        {showFilter && (
          <FilterModal
            filters={filters}
            onApply={setFilters}
            onClose={() => setShowFilter(false)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
