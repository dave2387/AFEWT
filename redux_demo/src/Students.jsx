import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addStudent, removeStudent } from "./slices/studentSlice";
import {changeThemeReducer} from "./slices/studentSlice";

function Students() {
  const students = useSelector((state) => state.students);
  const theme = useSelector((state) => state.theme);

  const dispatch = useDispatch();
  const inputRef = useRef();

  return (
    <div
      style={{
        backgroundColor: theme === "dark" ? "#000" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <button
        onClick={() =>
          dispatch(changeThemeReducer(theme === "light" ? "dark" : "light"))
        }
      >
        {theme === "light" ? "Dark Theme" : "Light Theme"}
      </button>

      <div style={{ width: "50%", float: "left" }}>
        <h1 style={{ color: theme === "dark" ? "#fff" : "#000" }}>
          Students Add
        </h1>

        <input type="text" ref={inputRef} />

        <button
          onClick={() => {
            dispatch(addStudent(inputRef.current.value));
            inputRef.current.value = "";
          }}
        >
          Add Student
        </button>
      </div>

      <div style={{ width: "45%", float: "left" }}>
        <h1 style={{ color: theme === "dark" ? "#fff" : "#000" }}>
          Students List
        </h1>

        <ul>
          {students.map((stu) => (
            <li key={stu.id}>
              {stu.name}{" "}
              <button onClick={() => dispatch(removeStudent(stu.id))}>
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Students;