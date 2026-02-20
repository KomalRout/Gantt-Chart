import { createSlice } from '@reduxjs/toolkit'

export const todoGanttChartSlice = createSlice({
  name: 'todoGanttChart',
  initialState: {
    userDetails: {},
  },
  reducers: {
    setUserDetails: (state,action) => {
      state.userDetails = action.payload;
    }
  },
})

// Action creators are generated for each case reducer function
export const { setUserDetails } = todoGanttChartSlice.actions

export default todoGanttChartSlice.reducer;