import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Lib from '../../assets/lib.svg';
import API_BASE_URL from "../../config";

// Function to hash using SHA-512
async function sha512(input: string | undefined) {
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-512", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }

    // Hash password: username + "_" + password
    const hashedPassword = await sha512(username + "_" + password);

    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password: hashedPassword })
      });

      const result = await response.json();

      if (result.success) {
        if (result.role === "ADMIN") {
          navigate("/admin");
        } else if (result.role === "STUDENT") {
          navigate("/form");
        } else {
          setError("Unknown role");
        }
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      console.error(err);
      setError("Server error, please try again later.");
    }
  };

  return (
    <div style={{ backgroundColor: '#253e48', height: '100vh', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)', height: '500px', width: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <img src={Lib} alt="" style={{ height: '40px', width: '40px', marginBottom: '10px' }} />
        <h2 style={{ marginBottom: '20px' }}>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ marginBottom: '10px', padding: '10px', width: '100%' }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ marginBottom: '20px', padding: '10px', width: '100%' }}
        />

        {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

        <button
          style={{ padding: '10px 20px', backgroundColor: 'blue', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          onClick={handleLogin}
        >
          Login
        </button>

        <button
          style={{ marginTop: '10px', padding: '10px 20px', backgroundColor: 'gray', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          onClick={() => navigate('/form')}
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default Login;
