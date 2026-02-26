import { configureStore } from "@reduxjs/toolkit";
import studentmanagesystem from "../Slice/studentslice";

const store = configureStore({
  reducer: {
    student: studentmanagesystem,
  },
});
export default store