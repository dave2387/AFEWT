import React, { useMemo, useState } from "react";

function MemoDemo() {
  const [name, setName] = useState("");
  const [n, setN] = useState(1000000000);

  const count = useMemo(() => {
    let ans = 0;
    for (let i = 0; i < n; i++) {
      ans += i;
    }
    return ans;
  }, [n]);

  return (
    <div>
      <input
        type="text"
        onChange={(e) => {
          setN(e.target.value);
        }}
      />
      <input
        type="text"
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <h1>{count}</h1>
      <h1>{name}</h1>
    </div>
  );
}

export default MemoDemo;
