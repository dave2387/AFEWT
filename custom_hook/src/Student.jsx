import React from "react";
import useFetch from "./useFetch";

function Student() {
  const { data, isLoading } = useFetch(
    "https://68cb91e6716562cf50740a49.mockapi.io/Student",
  );
  return (
    <>
      {isLoading && (
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      )}
      {!isLoading && (
        <ul>
          {data.map((stu) => {
            return <li>{stu.Name}</li>;
          })}
        </ul>
      )}
    </>
  );
}

export default Student;
