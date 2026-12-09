import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import F from "./F";
import Map_demo from "./Map_demo";

function E({ name }) {
  return <F name={name} />;
}

function D({ name }) {
  return <E name={name} />;
}

function C({ name }) {
  return <D name={name} />;
}

function B({ name, temp , setName}) {
  return (
    <>
      <button
        onClick={(e) => {
          setName(temp);
        }}
      >
        Click
      </button>
      <C name={name} />
    </>
  );
}

function A({ name, setName }) {
  const [temp, setTemp] = useState("");
  return (
    <>
      <input
        type="text"
        onChange={(e) => {
          setTemp(e.target.value);
        }}
      />
      <B name={name} setName={setName} temp={temp} />
    </>
  );
}

function App() {
  const [name, setName] = useState("Dave");

  return (
    <>
      <A name={name} setName={setName} />
      <Map_demo />
    </>
  );
}

export default App;
