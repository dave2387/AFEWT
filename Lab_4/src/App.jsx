import { useState, useEffect } from "react";
import useCustomToggle from "./useCustomToggle";

function App() {
  const [flag, toggle,data] = useCustomToggle();
  

  return (
    <>
      <button onClick={toggle}>ClickMe</button>
      {flag && (
        <div>
          {data.map((student) => {
            return (
              <div>
                <h1>{student.Name}</h1>
                <h1>{student.Email}</h1>
                <hr />
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

export default App;
