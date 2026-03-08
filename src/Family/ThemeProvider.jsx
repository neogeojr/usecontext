import React, { useState } from "react";
import ThemeContext from "./ThemeContext";

const ThemeProvider = ({ children }) => {
  const [color, setColor] = useState("blue");

  const toggleColor = () => {
    setColor((color) => (color === "blue" ? "red" : "blue"));
  };

  return (
    <ThemeContext.Provider value={{ color, toggleColor }}>
      {/* <button onClick={toggleColor}>Toggle Color</button> */}
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
