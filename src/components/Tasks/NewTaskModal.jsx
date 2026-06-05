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

export default function NewTaskModal({ open, cancel, onSave }) {
  const [formState, setFormState] = useState({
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
  });

  const handleFormAction = async (event) => {
    event.preventDefault();

    const task = {
      taskName: formState.taskName,
      status: formState.status,
      startDate: formState.startDate,
      endDate: formState.endDate,
      description: formState.description,
      assignees: formState.assignees,
      progress: formState.progress,
      priority: formState.priority,
      color: ["#EC4899", "#6366F1", "#22C55E", "#F97316", "#14B8A6"][
        formState.color
      ],
      isOpen: false,
      subTask: [],
      createdAt: new Date().toISOString(),
    };
    console.log("New Task Data:", task);
    if (onSave) {
      await onSave(task);
    }
  };
  console.log("New Task Data:", formState);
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
          New Task
        </Typography>
        <IconButton onClick={cancel} sx={{ color: "#fff" }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 3 }}>
        {/* Form Grid */}
        <form onSubmit={handleFormAction}>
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
              Create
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
};
