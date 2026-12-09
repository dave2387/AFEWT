import React, { useContext } from "react";
import { UserContext } from "./Context";

function Theme_demo() {
  const theme = useContext(UserContext);
  
  const bgColor = theme === "dark" ? "black" : "white";
  const textColor = theme === "dark" ? "yellow" : "red";

  return (
    <div
      style={{ 
        backgroundColor: bgColor, 
        color : textColor,
        padding: "20px", 
        height: "91vh" 
      }}
    >
        <h1>Theme</h1>
    </div>
  );
}

export default Theme_demo;