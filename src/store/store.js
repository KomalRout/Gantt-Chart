import { configureStore } from "@reduxjs/toolkit";
import userInfoReducer from "../appUserSlice";

export default configureStore({
  reducer: {
    userInfo: userInfoReducer,
  },
});
