import { nanoid } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

export const studentSlice = createSlice({
  name: "students",
  initialState: {
    students: [
      { id: 1, name: "Dhruv" },
      { id: 2, name: "Vaishvi" },
    ],
  },
  reducers: {
    addStudent: (state, action) => {
      state.students.push({ id: nanoid(), name: action.payload });
    },
    removeStudent: (state, action) => {
      state.students = state.students.filter((stu) => stu.id != action.payload);
    },
    changeThemeReducer: (state, action) => {
      state.theme = action.payload;
    },
  },
});

export const { addStudent, removeStudent ,changeThemeReducer } = studentSlice.actions;
export default studentSlice.reducer;