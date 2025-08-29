import React, { useState } from "react";
import Child from "./Child";

const Parent = () => {
  const [childValue, setChildValue] = useState("");

  return (
    <div className="container">
      <h2>Parent Component</h2>
      <Child value={childValue} onChange={setChildValue} />
      <div style={{ marginTop: "20px" }}>
        <h3>Value from Child: {childValue}</h3>
        <button onClick={() => setChildValue('')} style={{ backgroundColor: '#f44336' }}>
          Clear
        </button>
      </div>
    </div>
  );
};

export default Parent;
