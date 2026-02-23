import { Card, Grid, Typography, CardContent } from "@mui/material";
import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router";
import { getActivities } from "../services/api";

function ActivityList() {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();
const fetchActivities = async () => {
    try {
      const response = await getActivities();
      console.log("API RESPONSE:", response.data);
      
      // Handle both array and object responses
      if (Array.isArray(response.data)) {
        setActivities(response.data);
      } else if (response.data && Array.isArray(response.data.content)) {
        setActivities(response.data.content); // Spring Page object
      } else {
        setActivities([]); // fallback
      }
    } catch (error) {
      console.error("Error fetching activities:", error);
      setActivities([]);
    }
  };

  
  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <Grid container spacing={2}>
      {activities.map((activity) => (
        <Grid item key={activity.id} xs={4} sm={8} md={12}>
          <Card
            sx={{ cursor: 'pointer' }}
            onClick={() => navigate(`/activities/${activity.id}`)}
          >
            <CardContent>
              <Typography variant="h6">{activity.type}</Typography>
              <Typography>Duration: {activity.duration}</Typography>
              <Typography>Calories: {activity.caloriesBurned}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default ActivityList;