import React, { useContext } from "react";
import CountContext from "./CountContext";
import ThemeContext from "./ThemeContext";

const GreatGreatGrandChild = () => {
  const { count, addToCount } = useContext(CountContext);
  const { color } = useContext(ThemeContext);

  return (
    <div style={{ border: "4px solid lime", margin: "1rem" }}>
      <p>I'm a great-great-grandchild</p>
      <p>Count is {count}</p>
      <button style={{ color }} onClick={addToCount}>
        Increment Count
      </button>
    </div>
  );
};

export default GreatGreatGrandChild;
