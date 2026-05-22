import React, { useState, useEffect } from "react";
import User from "./User";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {
  // ✅ State management
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  // ✅ useEffect — fetch data once on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("[App] Fetching users from API...");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("[App] Users fetched successfully:", data.length);
        setUsers(data);
      } catch (e) {
        console.error("[App] Error fetching users:", e.message);
        setError(e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // ✅ Empty array — runs only once on mount

  // ✅ Filter users based on search
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Loading state
  if (loading) {
    return (
      <div className="App">
        <div className="loading-container">
          <div className="spinner"></div>
          <p className="loading-text">Loading users...</p>
          <p className="loading-sub">Fetching from JSONPlaceholder API</p>
        </div>
      </div>
    );
  }

  // ✅ Error state
  if (error) {
    return (
      <div className="App">
        <div className="error-container">
          <span className="error-icon">❌</span>
          <h2>Something went wrong</h2>
          <p className="error-msg">Error: {error.message}</p>
          <button
            className="retry-btn"
            onClick={() => window.location.reload()}
          >
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  // ✅ Success state — render users
  return (
    <div className="App">
      {/* Header */}
      <header className="app-header">
        <h1>👥 User List</h1>
        <p>Data fetched from JSONPlaceholder API</p>
        <p className="user-count">
          Total: <strong>{users.length}</strong> users
        </p>
      </header>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search by name or email..."
          className="search-input"
        />
        {search && (
          <p className="search-result">
            Found <strong>{filteredUsers.length}</strong> result(s) for "
            <strong>{search}</strong>"
          </p>
        )}
      </div>

      {/* User List */}
      <div className="user-list">
        {filteredUsers.length === 0 ? (
          <div className="no-results">
            <p>😕 No users found matching "{search}"</p>
          </div>
        ) : (
          filteredUsers.map((user) => <User key={user.id} user={user} />)
        )}
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <p>API: {API_URL}</p>
      </footer>
    </div>
  );
}

export default App;
