import React from "react";
import Counter from "./Counter";
import UserForm from "./UserForm";
import Parent from "./Parent";
import "./App.css";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>React Combined Demo App</h1>
      <Counter />
      <UserForm />
      <Parent />
    </div>
  );
}

export default App;


