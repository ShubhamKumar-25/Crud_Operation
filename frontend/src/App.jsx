import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:7000/api/users";

const initialForm = {
  name: "",
  age: "",
  email: "",
  location: "",
};

export default function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const result = await res.json();
      if (result.success) {
        setUsers(result.data);
      } else {
        setStatusMsg(result.message || "Failed to load users");
      }
    } catch (err) {
      setStatusMsg("Backend server se connect nahi ho pa raha");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg("");

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
        }),
      });
      const result = await res.json();

      if (!res.ok || !result.success) {
        setStatusMsg(result.message || "Operation failed");
        return;
      }

      setStatusMsg(result.message);
      setForm(initialForm);
      setEditingId(null);
      fetchUsers();
    } catch (err) {
      setStatusMsg("Request bhejte waqt error aaya");
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setForm({
      name: user.name,
      age: String(user.age),
      email: user.email,
      location: user.location,
    });
  };

  const handleDelete = async (id) => {
    setStatusMsg("");
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const result = await res.json();
      if (result.success) {
        setStatusMsg(result.message);
        setUsers((prev) => prev.filter((u) => u.id !== id));
      } else {
        setStatusMsg(result.message || "Delete failed");
      }
    } catch (err) {
      setStatusMsg("Delete karne mein error aaya");
    }
  };

  const filteredUsers = users.filter((u) =>
    `${u.name} ${u.email} ${u.location}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "2rem auto",
        fontFamily: "sans-serif",
      }}
    >
      <h2>User Management</h2>

      {statusMsg && (
        <p>
          <strong>Status:</strong> {statusMsg}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: "10px", marginBottom: "1.5rem" }}
      >
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="age"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />
        <div>
          <button type="submit">
            {editingId ? "Update User" : "Add User"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(initialForm);
              }}
              style={{ marginLeft: "8px" }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <input
        placeholder="Search by name, email, or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "1rem" }}
      />

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
                <td>{user.location}</td>
                <td>
                  <button onClick={() => handleEdit(user)}>Edit</button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    style={{ marginLeft: "6px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
