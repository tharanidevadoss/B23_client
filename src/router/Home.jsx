import React from "react";
import { Link } from "react-router-dom";
import './home.css'

function Home() {
  return (
    <div>
      <h1>Employee Registration</h1>
      <br />
      <nav>
        <ul>
          <button className="first">
            <Link to="/register">Register</Link>
          </button>
          <button className="second">
            <Link to="/login">Login</Link>
          </button>
          <button className="third">
            <Link to="/userdetails">Details</Link>
          </button>
        </ul>
      </nav>
    </div>
  );
}

export default Home;
