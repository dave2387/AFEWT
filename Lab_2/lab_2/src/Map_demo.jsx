import React from "react";

function Map_demo() {
  const names = ["Dave" , "Vaishvi" , "manu" , "urva"];

  return (
    <div>
      <ul>
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Map_demo;
