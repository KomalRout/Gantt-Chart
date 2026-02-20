import { configureStore } from '@reduxjs/toolkit'
import todoGanttChartSliceReducer from '../todoGanttChartSlice'

export default configureStore({
  reducer: {
    todoGanttChart: todoGanttChartSliceReducer
  },
})