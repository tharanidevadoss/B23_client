import React, { useState } from "react";
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

function SignUp() {
  const navigate=useNavigate();
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
    // console.log(profile);
  };
  const handleSubmit = (e) => {
    const reg = {
      name: profile.name,
      email: profile.email,
      password: profile.password,
    };
    e.preventDefault();
    console.log(reg);

    //integrate registration to backend
    axios.post("http://localhost:3000/api/register",reg)
    .then(result=>console.log(result.data),
    alert("Registered successfully"),
    navigate('/login')
    )
  };
  return (
    <div className="d-flex justify-content-center align-items-center">
      <div className="bg-white p-5 rounded-5">
        <h3>Registration</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter name"
              autoComplete="off"
              name="name"
              className="form-control rounded-0"
              onChange={handleChange}
              value={profile.name}
            />
          </div>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="text"
              placeholder="Enter email"
              autoComplete="off"
              name="email"
              className="form-control rounded-0"
              onChange={handleChange}
              value={profile.email}
            />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              autoComplete="off"
              name="password"
              className="form-control rounded-0"
              onChange={handleChange}
              value={profile.password}
            />
          </div>
          <button type="submit" className="btn btn-success w-100 rounded-0">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
