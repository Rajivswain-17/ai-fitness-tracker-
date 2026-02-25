import { Card, Grid, Typography, Box, Chip, IconButton } from "@mui/material";
import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router";
import { getActivities, deleteActivity } from "../services/api";
import { motion } from "framer-motion";
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import PoolIcon from '@mui/icons-material/Pool';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DeleteIcon from '@mui/icons-material/Delete';

const MotionDiv = motion.div;

function ActivityList() {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await getActivities();
        console.log("API RESPONSE:", response.data);
        setActivities(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error("Error fetching activities:", error);
        setActivities([]);
      }
    };

    fetchActivities();
  }, []);

  const handleDelete = async (e, activityId) => {
    e.stopPropagation(); // Prevent card click when clicking delete
    
    if (window.confirm("Are you sure you want to delete this activity?")) {
      try {
        await deleteActivity(activityId);
        // Remove from state immediately for smooth UX
        setActivities(activities.filter(a => a.id !== activityId));
        console.log("Activity deleted:", activityId);
      } catch (error) {
        console.error("Error deleting activity:", error);
        alert("Failed to delete activity. Please try again.");
      }
    }
  };

  const activityConfig = {
    RUNNING: {
      icon: <DirectionsRunIcon sx={{ fontSize: 40 }} />,
      color: "#06b6d4",
      gradient: "linear-gradient(135deg, #06b6d4 0%, #0284c7 100%)",
    },
    CYCLING: {
      icon: <DirectionsBikeIcon sx={{ fontSize: 40 }} />,
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
    },
    SWIMMING: {
      icon: <PoolIcon sx={{ fontSize: 40 }} />,
      color: "#6366f1",
      gradient: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    },
  };

  if (!activities.length) {
    return (
      <Box sx={{ textAlign: "center", py: 8 }}>
        <Typography variant="h5" sx={{ color: "text.secondary" }}>
          No activities yet. Start tracking!
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {activities.map((activity, index) => {
        const config = activityConfig[activity.type] || activityConfig.RUNNING;
        
        return (
          <Grid item xs={12} sm={6} md={4} key={activity.id}>
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <Card
                onClick={() => navigate(`/activities/${activity.id}`)}
                sx={{
                  cursor: 'pointer',
                  minHeight: 200,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  background: "rgba(255, 255, 255, 0.05)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "16px",
                  overflow: "hidden",
                  position: "relative",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: `0 8px 32px ${config.color}40`,
                    borderColor: config.color,
                    transform: "translateY(-4px)",
                  },
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "4px",
                    background: config.gradient,
                  },
                }}
              >
                {/* Delete Button - Top Right */}
                <IconButton
                  onClick={(e) => handleDelete(e, activity.id)}
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    zIndex: 10,
                    width: 28,
                    height: 28,
                    background: "linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.15))",
                    backdropFilter: "blur(12px)",
                    border: "1.5px solid rgba(239, 68, 68, 0.3)",
                    borderRadius: "8px",
                    color: "#ff6b6b",
                    transition: "transform 0.2s ease, box-shadow 0.25s ease, background 0.25s ease, color 0.2s ease",
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                    "&:hover": {
                      background: "linear-gradient(135deg, rgba(239, 68, 68, 0.25), rgba(220, 38, 38, 0.25))",
                      transform: "scale(1.08)",
                      borderColor: "#ef4444",
                      boxShadow: "0 0 20px rgba(239, 68, 68, 0.5), 0 4px 12px rgba(0, 0, 0, 0.2)",
                      color: "#fff",
                    },
                    "&:active": {
                      transform: "scale(0.95)",
                    },
                  }}
                >
                  <DeleteIcon sx={{ fontSize: 14 }} />
                </IconButton>

                <Box sx={{ p: 3.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2.5 }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: "16px",
                        background: config.gradient,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        mr: 2,
                      }}
                    >
                      {config.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          fontSize: "1.1rem",
                          color: config.color,
                        }}
                      >
                        {activity.type}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.85rem",
                        }}
                      >
                        {new Date(activity.createdAt).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                    <Chip
                      icon={<AccessTimeIcon />}
                      label={`${activity.duration} min`}
                      size="medium"
                      sx={{
                        height: "32px",
                        background: "rgba(255, 255, 255, 0.1)",
                        color: "white",
                      }}
                    />
                    <Chip
                      icon={<LocalFireDepartmentIcon />}
                      label={`${activity.caloriesBurned} cal`}
                      size="medium"
                      sx={{
                        height: "32px",
                        background: "rgba(255, 255, 255, 0.1)",
                        color: "white",
                      }}
                    />
                  </Box>
                </Box>
              </Card>
            </MotionDiv>
          </Grid>
        );
      })}
    </Grid>
  );
}

export default ActivityList;
