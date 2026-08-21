import { createSlice } from "@reduxjs/toolkit";

export const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    taskData: [],
  },
  reducers: {
    setTaskData: (state, action) => {
      state.taskData = action.payload;
    },
    updateTaskData: (state, action) => {
      const { index, updatedTask } = action.payload;
      state.taskData[index] = updatedTask;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setTaskData, updateTaskData } = tasksSlice.actions;

export default tasksSlice.reducer;
