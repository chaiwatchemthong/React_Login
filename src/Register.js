import React, { useState } from "react";
import "./Register.css";

function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");

  const handleSignup = () => {

    const jsonData = {
      email,
      password,
      fname,
      lname
    };

    fetch("http://localhost:3333/register", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(jsonData),

    })
    .then((res) => res.json())

    .then((data) => {

      console.log(data);

      if (data.status === "OK") {

        alert("Register Success");

        window.location = "/";

      } else {

        alert("Register Failed");

      }

    })

    .catch((error) => {
      console.error("Error:", error);
    });

  };

  return (

    <div className="signup-container">

      <div className="signup-card">

        <h1 className="signup-title">
          Create Account ✨
        </h1>

        <input
          type="text"
          placeholder="First Name"
          value={fname}
          className="signup-input"
          onChange={(e) => setFname(e.target.value)}
        />

        <input
          type="text"
          placeholder="Last Name"
          value={lname}
          className="signup-input"
          onChange={(e) => setLname(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          className="signup-input"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          className="signup-input"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleSignup}
          className="signup-btn"
        >
          Signup
        </button>

      </div>

    </div>

  );
}

export default Signup;