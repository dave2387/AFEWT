import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../AuthContext";

function Header() {
  const { authData, setAuthData } = useContext(AuthContext);
  const naviagte = useNavigate();
  return (
    <nav class="navbar navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">
          Navbar
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <Link class="nav-link active" aria-current="page" to="/">
                Home
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link" to="/about">
                About
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link" to="/contact">
                Contact
              </Link>
            </li>
          </ul>
          <form class="d-flex" role="search">
            {authData.isValid ? (
              <>
                Hello, {authData.userName}
                <button
                  onClick={() => {
                    setAuthData({ isValid: false, userName: "" });
                    naviagte("/login");
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link class="nav-link" to="/Login">
                Login
              </Link>
            )}
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Header;