import React, { useContext, useState } from "react";
import AuthContext from "../AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const [data, setData] = useState({ userName: "", password: "" });
  const { authData, setAuthData } = useContext(AuthContext);
  const naviagte = useNavigate();
  return (
    <div>
      <h1>Login Page - {authData.isValid ? "Valid" : "Invalid"}</h1>
      <table>
        <tr>
          <td>Enter Username</td>
          <td>
            <input
              type="text"
              value={data.userName}
              onChange={(e) => {
                setData({ ...data, userName: e.target.value });
              }}
            />
          </td>
        </tr>
        <tr>
          <td>Enter Password</td>
          <td>
            <input
              type="password"
              value={data.password}
              onChange={(e) => {
                setData({ ...data, password: e.target.value });
              }}
            />
          </td>
        </tr>
        <tr>
          <td colSpan={2}>
            <button
              onClick={() => {
                if (data.userName == "admin" && data.password == "admin") {
                  setData({ userName: "", password: "" });
                  setAuthData({ isValid: true, userName: data.userName });
                  naviagte("/");
                } else {
                  setAuthData({ isValid: false, userName: "" });
                  setData({ userName: "", password: "" });
                  alert("Username and password are incorrect");
                }
              }}
            >
              Login
            </button>
          </td>
        </tr>
      </table>
    </div>
  );
}

export default Login;