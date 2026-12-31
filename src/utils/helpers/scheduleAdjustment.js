function shiftDate(dateStr, days) {
  if (!dateStr) return dateStr;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function getDeltaDays(oldDate, newDate) {
  return Math.round(
    (new Date(newDate) - new Date(oldDate)) / (1000 * 60 * 60 * 24),
  );
}

/** Shifts every subtask of a task by the same delta as the task's own date shift. */
export function shiftSubtasks(subTasks, deltaDays) {
  if (!subTasks?.length || deltaDays === 0) return subTasks;
  return subTasks.map((sub) => ({
    ...sub,
    startDate: shiftDate(sub.startDate, deltaDays),
    endDate: shiftDate(sub.endDate, deltaDays),
  }));
}

/** Shifts every task AFTER changedIndex by the same delta, in array order. */
export function cascadeToLaterTasks(tasks, changedIndex, deltaDays) {
  if (deltaDays === 0) return tasks;
  return tasks.map((task, i) => {
    if (i <= changedIndex) return task;
    return {
      ...task,
      startDate: shiftDate(task.startDate, deltaDays),
      endDate: shiftDate(task.endDate, deltaDays),
      subTask: shiftSubtasks(task.subTask, deltaDays),
    };
  });
}
export { getDeltaDays };
