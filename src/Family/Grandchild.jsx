import React from "react";
import GreatGrandChild from "./GreatGrandChild";

const Grandchild = () => {
  return (
    <div style={{ border: "4px solid red", margin: "1rem" }}>
      <p>I'm the grandchild</p>
      {/* <p>Count is {count}</p> */}
      <GreatGrandChild />
    </div>
  );
};

export default Grandchild;
