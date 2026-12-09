import React, { useState, useTransition } from "react";

function TransitionDemo() {
  const [data, setData] = useState([]);
  const [isPending, startTransition] = useTransition();

  const changeInput = (e) => {
    startTransition(() => {
      let tempArr = [];
      for (let i = 0; i < 10000; i++) {
        tempArr.push(e.target.value + " - " + i);
      }
      setData(tempArr);
    });
  };

  return (
    <div>
      <input type="text" onChange={changeInput} />
      <br/>
      {isPending && (
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      )}
      <ul>
        {data.map((e) => (
          <li>{e}</li>
        ))}
      </ul>
    </div>
  );
}

export default TransitionDemo;
