import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { motion } from "framer-motion";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import DirectionsBikeIcon from "@mui/icons-material/DirectionsBike";
import PoolIcon from "@mui/icons-material/Pool";
import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import SelfImprovementIcon from "@mui/icons-material/SelfImprovement";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import BoltIcon from "@mui/icons-material/Bolt";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AccessibilityNewIcon from "@mui/icons-material/AccessibilityNew";
import HikingIcon from "@mui/icons-material/Hiking";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import SportsKabaddiIcon from "@mui/icons-material/SportsKabaddi";
import RowingIcon from "@mui/icons-material/Rowing";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { addActivity } from "../services/api";

const fieldStyles = {
  mb: 3,
  "& .MuiInputLabel-root": {
    color: "rgba(255, 255, 255, 0.6)",
    transition: "color 0.25s ease",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#8b5cf6",
  },
  "& .MuiOutlinedInput-root": {
    color: "#fff",
    borderRadius: "12px",
    background:
      "linear-gradient(rgba(15, 23, 42, 0.74), rgba(15, 23, 42, 0.74)) padding-box, linear-gradient(120deg, rgba(148, 163, 184, 0.32), rgba(148, 163, 184, 0.16)) border-box",
    border: "1px solid transparent",
    transition: "transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease",
    "& fieldset": {
      border: "none",
    },
    "&:hover": {
      boxShadow: "0 0 0 1px rgba(99, 102, 241, 0.5), 0 8px 20px rgba(2, 6, 23, 0.5)",
    },
    "&.Mui-focused": {
      background:
        "linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)) padding-box, linear-gradient(120deg, #6366f1, #8b5cf6) border-box",
      boxShadow: "0 0 0 2px rgba(99, 102, 241, 0.2), 0 0 20px rgba(139, 92, 246, 0.35)",
    },
  },
  "& .MuiSelect-icon": {
    color: "rgba(255, 255, 255, 0.75)",
  },
};

const numberFieldSx = {
  mb: 3,
  "& .MuiInputLabel-root": {
    color: "rgba(255, 255, 255, 0.8)",
    transform: "translate(14px, -9px) scale(0.75)",
    background: "linear-gradient(180deg, transparent 0%, transparent 50%, #1e293b 50%, #1e293b 100%)",
    paddingLeft: "8px",
    paddingRight: "8px",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#8b5cf6",
  },
  "& .MuiOutlinedInput-root": {
    background: "rgba(255, 255, 255, 0.05)",
    borderRadius: "12px",
    color: "#fff",
    transition: "box-shadow 0.25s ease, background 0.25s ease",
    "&:hover": {
      boxShadow: "0 0 0 1px rgba(99, 102, 241, 0.5), 0 8px 20px rgba(2, 6, 23, 0.5)",
    },
    "&.Mui-focused": {
      boxShadow: "0 0 0 2px rgba(99, 102, 241, 0.2), 0 0 20px rgba(139, 92, 246, 0.35)",
      background: "rgba(255, 255, 255, 0.08)",
    },
  },
};

const selectFieldSx = {
  ...fieldStyles,
  mb: 3,
  "& .MuiInputLabel-root": {
    color: "rgba(255, 255, 255, 0.8)",
    transform: "translate(14px, -9px) scale(0.75)",
    background: "linear-gradient(180deg, transparent 0%, transparent 50%, #1e293b 50%, #1e293b 100%)",
    paddingLeft: "8px",
    paddingRight: "8px",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#8b5cf6",
  },
};

const menuIconSx = { fontSize: "1.1rem", mr: 1, verticalAlign: "middle" };

const ActivityForm = ({ onActivityAdded }) => {
  const [activity, setActivity] = useState({
    type: "RUNNING",
    duration: "",
    caloriesBurned: "",
    additionalMetrics: {},
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await addActivity({
        ...activity,
        duration: parseInt(activity.duration, 10),
        caloriesBurned: parseInt(activity.caloriesBurned, 10),
      });
      console.log(response.data);
      onActivityAdded();
      setActivity({ type: "RUNNING", duration: "", caloriesBurned: "", additionalMetrics: {} });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      sx={{
        p: 4,
        borderRadius: "20px",
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        border: "1px solid rgba(99, 102, 241, 0.28)",
        boxShadow: "0 0 0 1px rgba(139, 92, 246, 0.14), 0 22px 60px rgba(15, 23, 42, 0.55)",
        backgroundImage:
          "radial-gradient(circle at top right, rgba(99, 102, 241, 0.2), transparent 55%), linear-gradient(160deg, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.78))",
        "@keyframes pulseClick": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.985)" },
          "100%": { transform: "scale(1)" },
        },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 2.5,
          fontWeight: 700,
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Track Your Activity
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <FormControl fullWidth variant="outlined" sx={selectFieldSx}>
          <InputLabel id="activity-type-label" shrink>
            Activity Type
          </InputLabel>
          <Select
            labelId="activity-type-label"
            id="activity-type"
            value={activity.type}
            variant="outlined"
            label="Activity Type"
            displayEmpty
            notched
            sx={{
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "12px",
              transition: "all 0.3s ease",
              "& .MuiSelect-select": {
                backgroundColor: "transparent !important",
              },
              "& .MuiOutlinedInput-root": {
                backgroundColor: "transparent",
              },
              "&:hover": {
                background: "rgba(255, 255, 255, 0.08)",
                boxShadow: "0 0 20px rgba(99, 102, 241, 0.3)",
              },
              "&.Mui-focused": {
                boxShadow: "0 0 30px rgba(99, 102, 241, 0.5)",
              },
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  background: "rgba(15, 23, 42, 0.75)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#fff",
                  "& .MuiMenuItem-root:hover": {
                    background: "rgba(99, 102, 241, 0.18)",
                  },
                  "& .MuiMenuItem-root.Mui-selected": {
                    background: "rgba(99, 102, 241, 0.22)",
                  },
                },
              },
            }}
            onChange={(e) => setActivity({ ...activity, type: e.target.value })}
          >
            <MenuItem value="RUNNING">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <DirectionsRunIcon sx={{ ...menuIconSx, color: "#06b6d4" }} />
                Running
              </Box>
            </MenuItem>
            <MenuItem value="CYCLING">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <DirectionsBikeIcon sx={{ ...menuIconSx, color: "#8b5cf6" }} />
                Cycling
              </Box>
            </MenuItem>
            <MenuItem value="SWIMMING">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <PoolIcon sx={{ ...menuIconSx, color: "#6366f1" }} />
                Swimming
              </Box>
            </MenuItem>
            <MenuItem value="WALKING">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <DirectionsWalkIcon sx={{ ...menuIconSx, color: "#14b8a6" }} />
                Walking
              </Box>
            </MenuItem>
            <MenuItem value="YOGA">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <SelfImprovementIcon sx={{ ...menuIconSx, color: "#ec4899" }} />
                Yoga
              </Box>
            </MenuItem>
            <MenuItem value="WEIGHT_TRAINING">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <FitnessCenterIcon sx={{ ...menuIconSx, color: "#f97316" }} />
                Weight Training
              </Box>
            </MenuItem>
            <MenuItem value="HIIT">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <BoltIcon sx={{ ...menuIconSx, color: "#ef4444" }} />
                HIIT
              </Box>
            </MenuItem>
            <MenuItem value="CARDIO">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <FavoriteIcon sx={{ ...menuIconSx, color: "#fb923c" }} />
                Cardio
              </Box>
            </MenuItem>
            <MenuItem value="STRETCHING">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <AccessibilityNewIcon sx={{ ...menuIconSx, color: "#a855f7" }} />
                Stretching
              </Box>
            </MenuItem>
            <MenuItem value="HIKING">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <HikingIcon sx={{ ...menuIconSx, color: "#10b981" }} />
                Hiking
              </Box>
            </MenuItem>
            <MenuItem value="DANCING">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <MusicNoteIcon sx={{ ...menuIconSx, color: "#d946ef" }} />
                Dancing
              </Box>
            </MenuItem>
            <MenuItem value="BOXING">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <SportsKabaddiIcon sx={{ ...menuIconSx, color: "#f59e0b" }} />
                Boxing
              </Box>
            </MenuItem>
            <MenuItem value="ROWING">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <RowingIcon sx={{ ...menuIconSx, color: "#0ea5e9" }} />
                Rowing
              </Box>
            </MenuItem>
            <MenuItem value="PILATES">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <FitnessCenterIcon sx={{ ...menuIconSx, color: "#f43f5e" }} />
                Pilates
              </Box>
            </MenuItem>
            <MenuItem value="OTHER">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <MoreHorizIcon sx={{ ...menuIconSx, color: "#6b7280" }} />
                Other
              </Box>
            </MenuItem>
          </Select>
        </FormControl>

        <TextField
          fullWidth
          label="Duration (minutes)"
          type="number"
          variant="outlined"
          InputLabelProps={{ shrink: true }}
          sx={numberFieldSx}
          value={activity.duration}
          onChange={(e) => setActivity({ ...activity, duration: e.target.value })}
        />

        <TextField
          fullWidth
          label="Calories Burned"
          type="number"
          variant="outlined"
          InputLabelProps={{ shrink: true }}
          sx={numberFieldSx}
          value={activity.caloriesBurned}
          onChange={(e) => setActivity({ ...activity, caloriesBurned: e.target.value })}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{
            mt: 1,
            px: 3,
            py: 1.15,
            fontWeight: 700,
            borderRadius: "12px",
            textTransform: "none",
            color: "#fff",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            boxShadow: "0 12px 24px rgba(99, 102, 241, 0.4), 0 0 22px rgba(139, 92, 246, 0.3)",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              transform: "scale(1.02)",
              boxShadow: "0 16px 28px rgba(99, 102, 241, 0.45), 0 0 26px rgba(139, 92, 246, 0.38)",
            },
            "&:active": {
              animation: "pulseClick 0.35s ease",
            },
          }}
        >
          Track Activity
        </Button>
      </Box>
    </Box>
  );
};

export default ActivityForm;
