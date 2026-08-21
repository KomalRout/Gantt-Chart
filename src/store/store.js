import { configureStore } from "@reduxjs/toolkit";
import userInfoReducer from "../appUserSlice";
import tasksDataReducer from "../components/slice/useTasksSlice";

export default configureStore({
  reducer: {
    userInfo: userInfoReducer,
    tasks: tasksDataReducer,
  },
});
