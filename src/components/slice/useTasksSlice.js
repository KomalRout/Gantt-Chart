import { createSlice } from "@reduxjs/toolkit";

export const tasks = createSlice({
  name: "tasks",
  initialState: {
    autoScheduleEnabled: false,
  },
  reducers: {
    setAutoScheduleEnabled: (state, action) => {
      state.autoScheduleEnabled = action.payload;
    },
  },
});

export const { setAutoScheduleEnabled } = tasks.actions;

export default tasks.reducer;
