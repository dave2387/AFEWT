import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import Header from "./parts/Header";
import Footer from "./parts/Footer";
import Sidebar from "./parts/Sidebar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./parts/Layout";
import About from "./components/About";
import Login from "./components/Login";
import Contact from "./components/Contact";
import Home from "./components/Home";
import AuthContext from "./AuthContext";

function App() {
  const [authData, setAuthData] = useState({ isValid: false, userName: "" });
  return (
    <>
      <AuthContext.Provider value={{ authData, setAuthData }}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthContext.Provider>
    </>
  );
}

export default App;
