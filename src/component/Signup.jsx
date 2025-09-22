import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
const Signup = () => {
  const [credentials, setCredentials] = useState({ name: "", email: "", password: "" });
const navigate=useNavigate();
 const handleSubmit = async (e) => {
  e.preventDefault();
  console.log(credentials);
  
  const response = await fetch('http://localhost:7000/api/auth/createuser', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: credentials.name,
      email: credentials.email,
      password: credentials.password
    })
  });

  const json = await response.json();
  console.log(json);

  if (json.authtoken) {
    localStorage.setItem('token', json.authtoken);
    console.log('Success');
    navigate('/login'); // ✅ correct in React Router v6
  } else {
    console.log('Invalid credentials');
    alert('Invalid credentials');
  }
};


  return (
    <div className="container mt-5">
      <h2 className="mb-4">Create Your Account</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input type="text" className="form-control" id="name" value={credentials.name} onChange={(e) => setCredentials({...credentials, name: e.target.value})} required />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input type="email" className="form-control" id="email" value={credentials.email} onChange={(e) => setCredentials({...credentials, email: e.target.value})} required />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" className="form-control" id="password" value={credentials.password} onChange={(e) => setCredentials({...credentials, password: e.target.value})} required />
        </div>
        <button type="submit" className="btn btn-primary">Sign Up</button>
      </form>
    </div>
  );
};

export default Signup;
