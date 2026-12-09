import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login Form</h2>

      
        <div>
          <input
            id="username"
            data-testid="username"
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <br />

        <div>
          <input
            id="password"
            data-testid="password"
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <br />

        <button
          id="login-btn"
          data-testid="login-btn"
          type="submit"
          onClick={(e) => {
            e.preventDefault();

            if (username === "admin" && password === "1234") {
              setMessage("Login Successful");
            } else {
              setMessage("Invalid Username or Password");
            }
          }}
        >
          Login
        </button>

      <h3 id="message" data-testid="message">
        {message}
      </h3>
    </div>
  );
}

export default Login;
