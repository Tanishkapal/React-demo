import React from "react";

const Child = ({ value, onChange }) => {
  return (
    <div style={{ marginTop: "20px" }}>
      <label>Child Input: </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type something..."
      />
    </div>
  );
};

export default Child;
