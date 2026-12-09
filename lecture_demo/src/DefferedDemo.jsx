import React, { useDeferredValue, useEffect, useState } from "react";

function DefferedDemo() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const deferedName = useDeferredValue(name);
  useEffect(() => {
    let tempArr = [];
    for (let i = 0; i < 10000; i++) {
      tempArr.push(name + " - " + i);
    }
    setData(tempArr);
  }, [deferedName]);
  return (
    <div>
      <input type="text" onChange={(e) => setName(e.target.value)} />
      <ul>
        {data.map((ele) => (
          <li>{ele}</li>
        ))}
      </ul>
    </div>
  );
}

export default DefferedDemo;