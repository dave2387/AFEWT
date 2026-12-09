import React, { useEffect, useState } from "react";

function useFetch(apiUrl) {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    fetch(apiUrl)
      .then((res) => res.json())
      .then(res =>{
        setData(res);
        setIsLoading(false);
      });
  }, []);
  return { data , isLoading};
}

export default useFetch;
