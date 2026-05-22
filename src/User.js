import React from "react";
import "./User.css";

function User({ user }) {
  return (
    <div className="user-card">
      {/* Avatar */}
      <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>

      {/* User Info */}
      <div className="user-info">
        <h3 className="user-name">{user.name}</h3>
        <p className="user-email">📧 {user.email}</p>
        <p className="user-phone">📞 {user.phone}</p>
        <p className="user-website">🌐 {user.website}</p>
        <p className="user-company">🏢 {user.company.name}</p>
        <p className="user-city">
          📍 {user.address.city}, {user.address.street}
        </p>
      </div>

      {/* User ID Badge */}
      <div className="user-id">#{user.id}</div>
    </div>
  );
}

export default User;
