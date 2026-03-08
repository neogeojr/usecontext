import React, { useState, useContext } from "react";
import Grandchild from "./Grandchild";
import CountContext from "./CountContext";
import ThemeContext from "./ThemeContext";

const Child = () => {
  const [count, setCount] = useState(0);
  const { color } = useContext(ThemeContext);

  const addToCount = () => {
    setCount((count) => count + 1);
  };

  return (
    <CountContext.Provider value={{ count, addToCount }}>
      <div style={{ border: "4px solid blue", margin: "1rem", width: "500px" }}>
        <p>I'm the Child</p>
        <p>Count is: {count}</p>
        <button style={{ color }} onClick={addToCount}>
          Increment Count
        </button>
        <Grandchild />
      </div>
    </CountContext.Provider>
  );
};

export default Child;
