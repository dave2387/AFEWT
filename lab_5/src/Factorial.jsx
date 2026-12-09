import React, { useState, useMemo } from "react";

function Factorial() {
  const [number, setNumber] = useState(5);

  const factorial = useMemo(() => {
    let result = 1;

    for (let i = 1; i <= number; i++) {
      result *= i;
    }

    return result;
  }, [number]);

  return (
    <>
      <h2>factorial of {number}</h2>
      <h2>Factorial: {factorial}</h2>

      <button onClick={() => setNumber(number + 1)}>Increase</button>
    </>
  );
}

export default Factorial;
