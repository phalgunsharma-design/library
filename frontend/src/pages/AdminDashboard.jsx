import { useEffect, useState } from "react";
import API from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function AdminDashboard() {
  const [showCsv, setShowCsv] = useState(false);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get("/admin/stats")
      .then(res => setStats(res.data))
      .catch(() => console.warn("Admin access denied"));

    API.get("/admin/users")
      .then(res => setUsers(res.data))
      .catch(() => {});
  }, []);

  if (!stats) return <p style={{ textAlign: "center" }}>Loading...</p>;

  const chartData = [
    { name: "Admins", count: stats.totalAdmins },
    { name: "Users", count: stats.totalNormalUsers },
    { name: "Books", count: stats.totalBooks }
  ];

  // DELETE USER
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    await API.delete(`/admin/users/${id}`);
    setUsers(prev => prev.filter(u => u._id !== id));
  };

  // CHANGE ROLE
  const changeRole = async (id, role) => {
    await API.put(`/admin/users/${id}/role`, { role });
    setUsers(prev =>
      prev.map(u => (u._id === id ? { ...u, role } : u))
    );
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: "1100px", margin: "auto", padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      {/* ===== STATS ===== */}
      <div style={styles.grid}>
        <div className="card" style={styles.card}>
          Users: {stats.totalUsers}
        </div>
        <div className="card" style={styles.card}>
          Admins: {stats.totalAdmins}
        </div>
        <div className="card" style={styles.card}>
          Books: {stats.totalBooks}
        </div>
      </div>

      {/* ===== CHART ===== */}
      <h3 style={{ marginTop: "40px" }}>System Overview</h3>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#38bdf8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ===== USERS TABLE ===== */}
      <h3 style={{ marginTop: "40px" }}>Users List</h3>

      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ maxWidth: "300px", marginBottom: "15px" }}
      />

      <div style={{ overflowX: "auto" }}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map(user => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>

                <td>
                  <select
                    value={user.role}
                    onChange={e =>
                      changeRole(user._id, e.target.value)
                    }
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>

                <td>{new Date(user.createdAt).toLocaleDateString()}</td>

                <td>
                  <button
                    style={{
                      background: "#ef4444",
                      color: "white",
                      padding: "6px 10px"
                    }}
                    onClick={() => deleteUser(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ===== ADD BOOK / CSV TOGGLE ===== */}
      <div style={{ marginTop: "40px", display: "flex", gap: "10px" }}>
        <button onClick={() => setShowCsv(false)}>➕ Add Book</button>
        <button onClick={() => setShowCsv(true)}>📂 Import CSV</button>
      </div>

      {!showCsv ? (
        /* ADD BOOK */
        <div className="card" style={{ marginTop: "20px", padding: "20px" }}>
          <h3>Add Book</h3>
          <p style={{ color: "#64748b" }}>
            Use CSV for bulk upload or add a single book manually.
          </p>
          {/* Your existing Add Book form stays here */}
        </div>
      ) : (
        /* CSV IMPORT */
        <div className="card" style={{ marginTop: "20px", padding: "20px" }}>
          <h3>Import Books (CSV)</h3>

          <input
            type="file"
            accept=".csv"
            onChange={async e => {
              const file = e.target.files[0];
              if (!file) return;

              const formData = new FormData();
              formData.append("file", file);

              try {
                const res = await API.post("/books/import", formData, {
                  headers: { "Content-Type": "multipart/form-data" }
                });
                alert(`${res.data.count} books imported`);
                window.location.reload();
              } catch {
                alert("CSV import failed");
              }
            }}
          />

          <p style={{ marginTop: "10px", fontSize: "14px" }}>
            CSV format: <b>title, author, isbn, price, stock</b>
          </p>
        </div>
      )}
    </div>
  );
}

/* ===== STYLES ===== */
const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "20px"
  },
  card: {
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    fontWeight: "bold"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px"
  }
};

export default AdminDashboard;
