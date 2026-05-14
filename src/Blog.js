import React, { useEffect } from "react";
import "./Blog.css";

function Blog() {

  useEffect(() => {

    const token = localStorage.getItem("token");

    fetch("http://localhost:3333/authen", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      }

    })
    .then((res) => res.json())

    .then((data) => {

      if (data.status === "ok") {

        console.log("success");

      } else {

        alert("Failed");

        localStorage.removeItem("token");

        window.location = "/login";

      }

      console.log(data);

    })

    .catch((error) => {
      console.error("Error:", error);
    });

  }, []);

  const handleLogout = (event) => {
    event.preventDefault();
    localStorage.removeItem('token');
    window.location = '/login'
  }

  return (

    <div className="blog-container">

      <div className="blog-card">

        <h1 className="blog-title">
          Welcome To My Blog ✨
        </h1>

        <p className="blog-text">
          This is your private blog page.
          You have successfully logged in.
        </p>

        <div className="blog-icon">
          📝
        </div>

        <button
          onClick={handleLogout}
          className="logout-btn"
        >
          Logout
        </button>

      </div>

    </div>

  );
}

export default Blog;