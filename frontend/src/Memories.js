import { useEffect, useState } from "react";
import DianaLove from './Components/DianaLove'; // if you still want to use it

function Memories({ setIsLoggedIn }) {
  const [memories, setMemories] = useState([]);
  const [newMemory, setNewMemory] = useState("");

  const fetchMemories = async () => {
    const response = await fetch("http://localhost:4000/memories");
    const data = await response.json();
    setMemories(data.memories.split("\n").filter(item => item.trim() !== ""));
  };

  useEffect(() => {
    fetchMemories();
  }, []);

  const addMemory = async () => {
    if (newMemory.trim() === "") return;
    await fetch("http://localhost:4000/memories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newMemory }),
    });
    setNewMemory("");
    fetchMemories();
  };

  // Styles
  const container = {
    backgroundColor: "#ffe6f2",
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "'Segoe UI', sans-serif",
    color: "#ff3399",
  };

  const title = {
    textAlign: "center",
    fontSize: "2rem",
    marginBottom: "20px",
    color: "#cc0066",
  };

  const input = {
    padding: "10px",
    borderRadius: "8px",
    border: "2px solid #ff80bf",
    outline: "none",
    width: "250px",
  };

  const button = {
    padding: "10px 15px",
    marginLeft: "10px",
    backgroundColor: "#ff66b3",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  };

  const card = {
    background: "white",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  };

  return (
    <div style={container}>
      <h1 style={title}>💖 Akhil & Diana Memories 💖</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          style={input}
          value={newMemory}
          onChange={(e) => setNewMemory(e.target.value)}
          placeholder="Write a new memory..."
        />
        <button style={button} onClick={addMemory}>Add</button>
      </div>

      <div style={{ maxWidth: "500px", margin: "0 auto" }}>
        {memories.map((m, i) => (
          <div key={i} style={card}>
            <strong>{m}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Memories;
