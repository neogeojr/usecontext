import React from "react";
import Child from "./Family/Child";
import NavBar from "./Family/NavBar";
import ThemeProvider from "./Family/ThemeProvider";

import "./App.css";

function App() {
  return (
    <div>
      <ThemeProvider>
        <NavBar />
        <Child />
      </ThemeProvider>
    </div>
  );
}

export default App;
