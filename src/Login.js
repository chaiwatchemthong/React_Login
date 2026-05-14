import React, { useState } from "react";
import "./Login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    console.log(email, password);

    const jsonData = {
      email,
      password
    };

    fetch("http://localhost:3333/login", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(jsonData),

    })
    .then((res) => res.json())

    .then((data) => {
      if (data.status === "ok"){
        localStorage.setItem('token', data.token)
        window.location = '/blog'
        alert("Success")
      }else{
        alert("Failed")
      }
      console.log("Success:", data);
    })

    .catch((error) => {
      console.error("Error:", error);
    });

  };

  const handleRegister = () => {
    window.location = '/register'
  };

  return (

    <div className="login-container">

      <div className="login-card">

        <h1 className="login-title">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="login-input"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="login-input"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="login-btn"
        >
          Login
        </button>

        <button
          onClick={handleRegister}
          className="register-btn"
        >
          Register
        </button>

      </div>

    </div>

  );
}

export default Login;