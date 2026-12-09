import React, { useDebugValue, useState ,useEffect} from "react";

function useCustomToggle(initial = false) {
  const [flag, setFlag] = useState(initial);
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://68cb91e6716562cf50740a49.mockapi.io/Student")
      .then((res) => res.json())
      .then((res) => {
        setData(res);
      });
  }, []);
  useDebugValue(flag ? "ON" : "OFF");
  const toggle = () => {
    setFlag(!flag);
  };
  return [flag, toggle,data];
}

export default useCustomToggle;
