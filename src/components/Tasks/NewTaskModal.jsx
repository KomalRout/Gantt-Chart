import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button,
  IconButton,
  Slider,
  InputLabel,
  FormControl,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import CloseIcon from "@mui/icons-material/Close";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
import PropTypes from "prop-types";
import RichTextFormatter from "../RichTextFormatter/RichTextFormatter";
import { useState } from "react";

const colors = ["#EC4899", "#6366F1", "#22C55E", "#F97316", "#14B8A6"];

export default function NewTaskModal({
  open,
  cancel,
  onSave,
  title = "New Task",
  initialData = null,
  parentTaskRange = null,
}) {
  const isEditMode = Boolean(initialData);
  const isSubtaskForm = title === "New Subtask" || title === "Edit Subtask";

  const minSelectableDate =
    isSubtaskForm && parentTaskRange?.startDate
      ? dayjs(parentTaskRange.startDate)
      : undefined;
  const maxSelectableDate =
    isSubtaskForm && parentTaskRange?.endDate
      ? dayjs(parentTaskRange.endDate)
      : undefined;

  const [formState, setFormState] = useState(() => {
    if (initialData) {
      return {
        taskName: initialData.taskName || "",
        status: initialData.status || "TODO",
        startDate: initialData.startDate || "",
        endDate: initialData.endDate || "",
        description: initialData.description || "",
        assignees: initialData.assignees || "",
        progress: initialData.progress || 0,
        priority: initialData.priority || "LOW",
        color:
          colors.indexOf(initialData.color) !== -1
            ? colors.indexOf(initialData.color)
            : 0, // convert hex back to index
        isFormValid: false,
      };
    }
    return {
      taskName: "",
      status: "TODO",
      startDate: "",
      endDate: "",
      description: "",
      assignees: "",
      progress: 0,
      priority: "LOW",
      color: 0,
      isFormValid: false,
    };
  });
  const [saveError, setSaveError] = useState("");

  const handleFormAction = async (event) => {
    event.preventDefault();
    setSaveError("");

    if (!formState.taskName.trim()) {
      setSaveError("Task name is required.");
      return;
    }
    if (!formState.startDate || !formState.endDate) {
      setSaveError("Start date and end date are required.");
      return;
    }
    if (formState.endDate < formState.startDate) {
      setSaveError("End date cannot be before start date.");
      return;
    }
    if (!formState.assignees.trim()) {
      setSaveError("At least one assignee is required.");
      return;
    }

    const task = {
      ...(isEditMode && { id: initialData.id }), // 👈 keep id for updates
      taskName: formState.taskName.trim(),
      status: formState.status,
      startDate: formState.startDate,
      endDate: formState.endDate,
      description: formState.description,
      assignees: formState.assignees.trim(),
      progress: formState.progress,
      priority: formState.priority,
      color: colors[formState.color],
      isOpen: initialData?.isOpen ?? false,
      subTask: initialData?.subTask ?? [],
      createdAt: initialData?.createdAt ?? new Date().toISOString(),
      ...(isEditMode && { updatedAt: new Date().toISOString() }),
    };
    try {
      if (isSubtaskForm) {
      // eslint-disable-next-line no-unused-vars
        const { isOpen, subTask, ...taskWithoutOpenAndSubtask } = task;
        await onSave?.(taskWithoutOpenAndSubtask);
      } else {
        await onSave?.(task);
      }
      cancel();
    } catch (error) {
      console.error("Failed to save task:", error);
      setSaveError("Unable to save. Please check the details and try again.");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={cancel}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "16px",
          overflow: "hidden",
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          background: "#6366F1",
          color: "#fff",
          px: 3,
          py: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography fontWeight={600} fontSize={18}>
          {title}
        </Typography>
        <IconButton onClick={cancel} sx={{ color: "#fff" }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 3 }}>
        {/* Form Grid */}
        <form onSubmit={handleFormAction}>
          {saveError && (
            <Box
              role="alert"
              sx={{
                mb: 2,
                borderRadius: "8px",
                background: "#FEF2F2",
                color: "#B91C1C",
                px: 2,
                py: 1.25,
                fontSize: 13,
              }}
            >
              {saveError}
            </Box>
          )}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 2,
            }}
          >
            <TextField
              label="Task Name"
              placeholder="Enter the Task Name"
              fullWidth
              required
              value={formState.taskName}
              name="taskName"
              id="taskName"
              onChange={(event) =>
                setFormState({ ...formState, taskName: event.target.value })
              }
            />
            <FormControl fullWidth>
              <InputLabel id="status-select-label">Status *</InputLabel>
              <Select
                fullWidth
                value={formState.status}
                required
                label="Status"
                labelId="status-select-label"
                onChange={(event) =>
                  setFormState({ ...formState, status: event.target.value })
                }
              >
                <MenuItem value="TODO">To-Do</MenuItem>
                <MenuItem value="INPROGRESS">In Progress</MenuItem>
                <MenuItem value="DONE">Done</MenuItem>
              </Select>
            </FormControl>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Start Date"
                value={formState.startDate ? dayjs(formState.startDate) : null}
                minDate={minSelectableDate}
                maxDate={maxSelectableDate}
                onChange={(date) =>
                  setFormState({
                    ...formState,
                    startDate: date ? date.format("YYYY-MM-DD") : "",
                  })
                }
              />
              <DatePicker
                label="End Date"
                value={formState.endDate ? dayjs(formState.endDate) : null}
                minDate={
                  formState.startDate
                    ? dayjs(formState.startDate)
                    : minSelectableDate
                }
                maxDate={maxSelectableDate}
                onChange={(date) =>
                  setFormState({
                    ...formState,
                    endDate: date ? date.format("YYYY-MM-DD") : "",
                  })
                }
              />
            </LocalizationProvider>

            <FormControl fullWidth>
              <InputLabel id="priority-select-label">Priority *</InputLabel>
              <Select
                fullWidth
                value={formState.priority}
                labelId="priority-select-label"
                label="Priority"
                onChange={(event) =>
                  setFormState({ ...formState, priority: event.target.value })
                }
              >
                <MenuItem value="LOW">Low</MenuItem>
                <MenuItem value="MEDIUM">Medium</MenuItem>
                <MenuItem value="HIGH">High</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Assignees"
              placeholder="email@example.com"
              fullWidth
              required
              value={formState.assignees}
              onChange={(event) =>
                setFormState({ ...formState, assignees: event.target.value })
              }
            />

            {/* Color Picker */}
            <Box>
              <Typography fontSize={12} mb={0.5}>
                Color
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                {colors.map((c, index) => (
                  <Box
                    key={c}
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: "6px",
                      background: c,
                      cursor: "pointer",
                      border: `2px solid ${index === formState.color ? "#000" : "#fff"}`,
                      boxShadow: "0 0 0 1px #E5E7EB",
                    }}
                    onClick={() =>
                      setFormState({
                        ...formState,
                        color: index,
                      })
                    }
                  />
                ))}
              </Box>
            </Box>

            {/* Progress */}
            <Box>
              <Typography fontSize={12}>Progress %</Typography>
              <Slider
                value={formState.progress}
                valueLabelDisplay="auto"
                onChange={(_, value) =>
                  setFormState({ ...formState, progress: Number(value) })
                }
              />
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2" sx={{ cursor: "pointer" }}>
                  0
                </Typography>
                <Typography variant="body2" sx={{ cursor: "pointer" }}>
                  100%
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Description */}
          <Box mt={3}>
            <Typography fontSize={12} mb={0.5}>
              Task Description
            </Typography>
            <RichTextFormatter
              value={formState.description}
              onChange={(value) =>
                setFormState({ ...formState, description: value })
              }
            />
          </Box>

          {/* Actions */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 2,
              mt: 3,
            }}
          >
            <Button
              type="submit"
              variant="contained"
              sx={{
                background: "#6366F1",
                borderRadius: "10px",
                px: 4,
                textTransform: "none",
                fontWeight: 600,
                "&:hover": { background: "#4F46E5" },
              }}
            >
              {isEditMode ? "Update" : "Create"}
            </Button>

            <Button
              variant="outlined"
              sx={{
                borderRadius: "10px",
                px: 4,
                textTransform: "none",
                fontWeight: 600,
              }}
              onClick={cancel}
            >
              Cancel
            </Button>
          </Box>
        </form>
      </DialogContent>
    </Dialog>
  );
}

NewTaskModal.propTypes = {
  open: PropTypes.bool.isRequired,
  cancel: PropTypes.func.isRequired,
  onSave: PropTypes.func,
  title: PropTypes.string,
  initialData: PropTypes.object,
  parentTaskRange: PropTypes.shape({
    startDate: PropTypes.string,
    endDate: PropTypes.string,
  }),
};
