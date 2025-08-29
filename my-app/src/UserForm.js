import React, { useState } from "react";

const UserForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="container">
      <h2>User Form</h2>
      <form>
        <div style={{ marginBottom: "15px" }}>
          <label>Name: </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Email: </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>
      </form>

      <div style={{ marginTop: "20px" }}>
        <h3>Entered Details:</h3>
        <p>Name: {name}</p>
        <p>Email: {email}</p>
        <button onClick={() => {setName(''); setEmail('');}} style={{ backgroundColor: '#f44336' }}>Clear</button>
      </div>
    </div>
  );
};

export default UserForm;
