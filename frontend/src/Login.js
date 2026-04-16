import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "admin" && password === "akhildiana") {
      setIsLoggedIn(true);
      navigate("/");
    } else {
      alert("Wrong credentials, baby 😢");
    }
  };

  return (
    <div style={{ padding: "40px", backgroundColor: "#0f172a", minHeight: "100vh", color: "white" }}>
      <h1>🔐 Diana Login</h1>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ margin: "10px", padding: "10px", borderRadius: "4px" }}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ margin: "10px", padding: "10px", borderRadius: "4px" }}
      />
      <br />
      <button
        onClick={handleLogin}
        style={{ padding: "10px 20px", backgroundColor: "#38bdf8", color: "#fff", border: "none", borderRadius: "5px" }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
