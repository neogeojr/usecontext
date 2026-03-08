import { useState, useContext } from "react";
import Child from "./Family/Child";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Child />
    </div>
  );
}

export default App;
