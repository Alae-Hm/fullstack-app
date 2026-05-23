import React, { useState, useEffect } from "react";

function Dashboard({ token, onLogout }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        const meRes = await fetch("/api/users/me", { headers });
        const meData = await meRes.json();
        if (!meRes.ok) throw new Error(meData.message);
        setUser(meData);

        const usersRes = await fetch("/api/users", { headers });
        const usersData = await usersRes.json();
        setUsers(usersData);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchData();
  }, [token]);

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <span style={styles.navTitle}>🚀 FullStack App</span>
        {user && <span style={styles.navUser}>👋 {user.name}</span>}
        <button style={styles.logoutBtn} onClick={onLogout}>Déconnexion</button>
      </nav>

      <div style={styles.content}>
        <h2 style={styles.heading}>Tableau de bord</h2>

        {error && <p style={styles.error}>{error}</p>}

        {user && (
          <div style={styles.profileCard}>
            <h3>👤 Mon profil</h3>
            <p><strong>Nom :</strong> {user.name}</p>
            <p><strong>Email :</strong> {user.email}</p>
            <p><strong>ID :</strong> {user._id}</p>
          </div>
        )}

        <div style={styles.usersCard}>
          <h3>👥 Utilisateurs enregistrés ({users.length})</h3>
          {users.map((u) => (
            <div key={u._id} style={styles.userItem}>
              <span>🧑 {u.name}</span>
              <span style={styles.userEmail}>{u.email}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "#f0f2f5" },
  nav: { display: "flex", alignItems: "center", justifyContent: "space-between", background: "#4f46e5", color: "white", padding: "1rem 2rem" },
  navTitle: { fontWeight: "bold", fontSize: "1.2rem" },
  navUser: { fontSize: "0.95rem" },
  logoutBtn: { background: "white", color: "#4f46e5", border: "none", padding: "0.4rem 1rem", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" },
  content: { maxWidth: "800px", margin: "2rem auto", padding: "0 1rem" },
  heading: { color: "#333", marginBottom: "1.5rem" },
  profileCard: { background: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", marginBottom: "1.5rem" },
  usersCard: { background: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)" },
  userItem: { display: "flex", justifyContent: "space-between", padding: "0.6rem 0", borderBottom: "1px solid #f0f0f0" },
  userEmail: { color: "#888", fontSize: "0.9rem" },
  error: { color: "red", background: "#fff0f0", padding: "0.75rem", borderRadius: "8px" },
};

export default Dashboard;
