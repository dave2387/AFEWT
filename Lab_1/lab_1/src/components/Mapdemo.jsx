import React from "react";

function Mapdemo() {
  const students = ["Dhruv", "Vaishvi", "Ritu", "Dhaval", "Manu"];
  return (
    <div>
      {
        students.map((student)=>(
            <h2>{student}</h2>
        ))
      }
    </div>
  );
}

export default Mapdemo;