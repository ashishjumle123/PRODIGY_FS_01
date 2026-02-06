import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Setup API connection to Backend
  const api = axios.create({
    baseURL: 'http://localhost:5000',
    withCredentials: true 
  });

  // Check if user is logged in when page loads
  useEffect(() => {
    api.get('/user').then(res => setUser(res.data.user));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const route = isRegistering ? '/register' : '/login';

    try {
      const res = await api.post(route, { username, password });
      if (res.data.success) {
        setUser(res.data.user);
        setErrorMsg("");
      } else {
        setErrorMsg("Authentication failed. Try again.");
      }
    } catch (err) {
      setErrorMsg("Server error.");
    }
  };

  const handleLogout = async () => {
    await api.get('/logout');
    setUser(null);
    setUsername("");
    setPassword("");
  };

  return (
    <div className="container">
      {/* HEADER */}
      <header className="header">
        <h1>PRODIGY INFOTECH</h1>
      </header>

      {/* CENTER CONTENT */}
      <main className="main">
        {user ? (
          // PROTECTED DASHBOARD VIEW
          <div className="card success-card">
            <h2>Welcome!</h2>
            <p>You are logged in as <strong>{user.username}</strong></p>
            <p>This is a protected route.</p>
            <button onClick={handleLogout} className="btn logout-btn">Logout</button>
          </div>
        ) : (
          // LOGIN / REGISTER FORM VIEW
          <div className="card auth-card">
            <h2>{isRegistering ? "Sign Up" : "User Login"}</h2>
            
            <form onSubmit={handleSubmit}>
              <input 
                type="text" 
                placeholder="Username" 
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
              />
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button type="submit" className="btn submit-btn">
                {isRegistering ? "Register" : "Login"}
              </button>
            </form>

            {errorMsg && <p className="error">{errorMsg}</p>}

            <p className="toggle" onClick={() => setIsRegistering(!isRegistering)}>
              {isRegistering ? "Back to Login" : "Create an Account"}
            </p>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>&copy; 2026 Prodigy Infotech Internship</p>
      </footer>
    </div>
  );
}

export default App;