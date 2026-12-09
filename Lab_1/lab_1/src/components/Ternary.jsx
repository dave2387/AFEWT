import React, { useState } from "react";

function Ternary(props) {
  const [isDisplay, setIsDisplay] = useState(true);

  function changeToggle() {
    setIsDisplay(!isDisplay);
  }

  return (
    <div>
      {isDisplay && <h1>Hello</h1>}
      {!isDisplay && <h1>World</h1>}

      <button onClick={changeToggle}>Toggle</button>
    </div>
  );
}

export default Ternary;