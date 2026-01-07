import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

const styles = {
  container: {
    padding: "30px",
    maxWidth: "500px",
    margin: "auto",
    fontFamily: "Arial",
  },
  toggleBtn: {
    marginBottom: "15px",
    padding: "8px 14px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  card: {
    padding: "10px",
    border: "1px solid #ddd",
    marginBottom: "10px",
    borderRadius: "6px",
  },
  error: {
    color: "red",
    fontWeight: "bold",
  },
};

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [useAxios, setUseAxios] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [useAxios]);

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    setUsers([]);

    try {
      if (useAxios) {
        // AXIOS IMPLEMENTATION
        const response = await axios.get(API_URL);
        setUsers(response.data);
      } else {
        // FETCH IMPLEMENTATION
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>
        Users List ({useAxios ? "Axios" : "Fetch"} API)
      </h2>

      <button
        onClick={() => setUseAxios(!useAxios)}
        style={styles.toggleBtn}
      >
        Switch to {useAxios ? "Fetch" : "Axios"}
      </button>

      {loading && <p>Loading users...</p>}

      {error && <p style={styles.error}>{error}</p>}

      {!loading && !error && (
        <ul style={styles.list}>
          {users.map((user) => (
            <li key={user.id} style={styles.card}>
              <strong>{user.name}</strong>
              <p>{user.email}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default App;
