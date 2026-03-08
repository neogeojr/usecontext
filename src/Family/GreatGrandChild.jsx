import React, { useContext } from "react";
import CountContext from "./CountContext";
import GreatGreatGrandChild from "./GreatGreatGrandChild";

const GreatGrandChild = () => {
  const { count, addToCount } = useContext(CountContext);

  return (
    <div style={{ border: "4px solid purple", margin: "1rem" }}>
      <p>I'm a great-grandchild</p>
      <p>Count is {count}</p>
      <button onClick={addToCount}>Increment Count</button>
      <GreatGreatGrandChild />
    </div>
  );
};

export default GreatGrandChild;
