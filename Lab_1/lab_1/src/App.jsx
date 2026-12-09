import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Helloworld from "./components/Helloworld";
import Propsdemo from "./components/Propsdemo";
import Mapdemo from "./components/Mapdemo";
import Ternary from "./components/Ternary";

function App() {
  return (
    <>
      {/* <Helloworld /> */}
      {/* <Propsdemo name = "Dhruv" age = "19"/> */}
      {/* <Mapdemo/> */}
      <Ternary/>
    </>
  );
}

export default App;
