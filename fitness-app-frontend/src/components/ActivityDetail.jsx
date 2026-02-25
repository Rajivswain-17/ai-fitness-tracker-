import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getActivityDetail } from '../services/api';
import { 
  Box, 
  Card, 
  Typography, 
  Container,
  CardContent, 
  Accordion, 
  AccordionSummary, 
  AccordionDetails,
  IconButton
} from '@mui/material';
import { motion } from 'framer-motion';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import PoolIcon from '@mui/icons-material/Pool';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import ShieldIcon from '@mui/icons-material/Shield';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DirectionsWalkIcon from '@mui/icons-material/DirectionsWalk';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import BoltIcon from '@mui/icons-material/Bolt';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import HikingIcon from '@mui/icons-material/Hiking';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import SportsKabaddiIcon from '@mui/icons-material/SportsKabaddi';
import RowingIcon from '@mui/icons-material/Rowing';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

const MotionDiv = motion.div;

const ActivityDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activity, setActivity] = useState(null);
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    const fetchActivityDetail = async () => {
      try {
        const response = await getActivityDetail(id);
        const data = response?.data ?? {};
        console.log("Activity Detail Response:", data);

        const normalizedActivity = {
          ...data,
          type: data.type || data.activityType || data.activity?.type,
          duration: data.duration ?? data.activity?.duration ?? data.recommendation?.duration ?? 0,
          caloriesBurned:
            data.caloriesBurned ?? data.activity?.caloriesBurned ?? data.recommendation?.caloriesBurned ?? 0,
          createdAt: data.createdAt ?? data.activity?.createdAt,
          recommendation: data.recommendation ?? data.analysis ?? data.activity?.recommendation ?? "",
          improvements: data.improvements ?? data.improvement ?? data.recommendation?.improvements ?? [],
          suggestions: data.suggestions ?? data.recommendation?.suggestions ?? [],
          safety: data.safety ?? data.recommendation?.safety ?? [],
        };

        setActivity(normalizedActivity);
        setRecommendation(
          normalizedActivity.recommendation ||
            normalizedActivity.improvements.length ||
            normalizedActivity.suggestions.length ||
            normalizedActivity.safety.length
        );
      } catch (error) {
        console.error("Error fetching activity:", error);
      }
    };
    fetchActivityDetail();
  }, [id]);

  const activityConfig = {
    RUNNING: {
      icon: <DirectionsRunIcon sx={{ fontSize: 50 }} />,
      color: "#06b6d4",
      gradient: "linear-gradient(135deg, #06b6d4 0%, #0284c7 100%)",
    },
    CYCLING: {
      icon: <DirectionsBikeIcon sx={{ fontSize: 50 }} />,
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
    },
    SWIMMING: {
      icon: <PoolIcon sx={{ fontSize: 50 }} />,
      color: "#6366f1",
      gradient: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    },
    WALKING: {
      icon: <DirectionsWalkIcon sx={{ fontSize: 50 }} />,
      color: "#14b8a6",
      gradient: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
    },
    YOGA: {
      icon: <SelfImprovementIcon sx={{ fontSize: 50 }} />,
      color: "#ec4899",
      gradient: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
    },
    WEIGHT_TRAINING: {
      icon: <FitnessCenterIcon sx={{ fontSize: 50 }} />,
      color: "#f97316",
      gradient: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
    },
    HIIT: {
      icon: <BoltIcon sx={{ fontSize: 50 }} />,
      color: "#ef4444",
      gradient: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
    },
    CARDIO: {
      icon: <FavoriteIcon sx={{ fontSize: 50 }} />,
      color: "#fb923c",
      gradient: "linear-gradient(135deg, #fb923c 0%, #f97316 100%)",
    },
    STRETCHING: {
      icon: <AccessibilityNewIcon sx={{ fontSize: 50 }} />,
      color: "#a855f7",
      gradient: "linear-gradient(135deg, #a855f7 0%, #9333ea 100%)",
    },
    HIKING: {
      icon: <HikingIcon sx={{ fontSize: 50 }} />,
      color: "#10b981",
      gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    },
    DANCING: {
      icon: <MusicNoteIcon sx={{ fontSize: 50 }} />,
      color: "#d946ef",
      gradient: "linear-gradient(135deg, #d946ef 0%, #c026d3 100%)",
    },
    BOXING: {
      icon: <SportsKabaddiIcon sx={{ fontSize: 50 }} />,
      color: "#f59e0b",
      gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    },
    ROWING: {
      icon: <RowingIcon sx={{ fontSize: 50 }} />,
      color: "#0ea5e9",
      gradient: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
    },
    PILATES: {
      icon: <FitnessCenterIcon sx={{ fontSize: 50 }} />,
      color: "#f43f5e",
      gradient: "linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)",
    },
    OTHER: {
      icon: <MoreHorizIcon sx={{ fontSize: 50 }} />,
      color: "#6b7280",
      gradient: "linear-gradient(135deg, #6b7280 0%, #4b5563 100%)",
    },
  };

  if (!activity) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Typography variant="h5" sx={{ color: 'text.secondary' }}>Loading...</Typography>
      </Box>
    );
  }

  const config = activityConfig[activity.type] || activityConfig.RUNNING;

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        py: 4,
        px: 0,
        background: "transparent",
      }}
    >
      <Container
        maxWidth="xl"
        disableGutters
        sx={{
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
      {/* Back Button */}
      <IconButton
        onClick={() => navigate('/activities')}
        sx={{
          mb: 3,
          color: 'white',
          '&:hover': {
            background: 'rgba(255, 255, 255, 0.1)',
          }
        }}
      >
        <ArrowBackIcon />
      </IconButton>

      {/* Hero Section */}
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card
          sx={{
            mb: 4,
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "20px",
            overflow: "visible",
            position: "relative",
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
          <CardContent sx={{ p: 4 }}>
            {/* Activity Icon and Type */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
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
                  mb: 2,
                  boxShadow: `0 8px 32px ${config.color}60`,
                }}
              >
                {config.icon}
              </Box>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  background: config.gradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {activity.type}
              </Typography>
            </Box>

            {/* Stats Cards */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
              {/* Duration Card */}
              <MotionDiv
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card
                  sx={{
                    background: "rgba(255, 255, 255, 0.05)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "16px",
                    p: 3,
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)',
                    }
                  }}
                >
                  <AccessTimeIcon sx={{ fontSize: 40, color: '#06b6d4', mb: 1 }} />
                  <Typography variant="h4" sx={{ fontWeight: 700, color: 'white', mb: 0.5 }}>
                    {activity.duration || 0}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Minutes
                  </Typography>
                </Card>
              </MotionDiv>

              {/* Calories Card */}
              <MotionDiv
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card
                  sx={{
                    background: "rgba(255, 255, 255, 0.05)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "16px",
                    p: 3,
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(239, 68, 68, 0.3)',
                    }
                  }}
                >
                  <LocalFireDepartmentIcon sx={{ fontSize: 40, color: '#ef4444', mb: 1 }} />
                  <Typography variant="h4" sx={{ fontWeight: 700, color: 'white', mb: 0.5 }}>
                    {activity.caloriesBurned || 0}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Calories
                  </Typography>
                </Card>
              </MotionDiv>

              {/* Date Card */}
              <MotionDiv
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card
                  sx={{
                    background: "rgba(255, 255, 255, 0.05)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "16px",
                    p: 3,
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(139, 92, 246, 0.3)',
                    }
                  }}
                >
                  <CalendarTodayIcon sx={{ fontSize: 40, color: '#8b5cf6', mb: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600, color: 'white', mb: 0.5 }}>
                    {new Date(activity.createdAt).toLocaleDateString()}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Date
                  </Typography>
                </Card>
              </MotionDiv>
            </Box>
          </CardContent>
        </Card>
      </MotionDiv>

      {/* AI Recommendation Section */}
      {recommendation && (
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card
            sx={{
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "20px",
              overflow: "hidden",
              position: "relative",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              },
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h4"
                sx={{
                  mb: 3,
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                AI Recommendation
              </Typography>

              {/* Analysis Accordion */}
              <Accordion
                defaultExpanded
                sx={{
                  background: "rgba(255, 255, 255, 0.03)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  borderLeft: "4px solid #06b6d4",
                  mb: 2,
                  '&:before': { display: 'none' },
                  borderRadius: '12px !important',
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <AnalyticsIcon sx={{ color: '#06b6d4' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>Analysis</Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                    {activity.recommendation || "No analysis available"}
                  </Typography>
                </AccordionDetails>
              </Accordion>

              {/* Improvements Accordion */}
              <Accordion
                sx={{
                  background: "rgba(255, 255, 255, 0.03)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  borderLeft: "4px solid #8b5cf6",
                  mb: 2,
                  '&:before': { display: 'none' },
                  borderRadius: '12px !important',
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <TrendingUpIcon sx={{ color: '#8b5cf6' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>Improvements</Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  {activity.improvements && activity.improvements.length > 0 ? (
                    activity.improvements.map((item, index) => (
                      <Typography key={index} sx={{ color: 'text.secondary', mb: 1.5, lineHeight: 1.8 }}>
                        • {item}
                      </Typography>
                    ))
                  ) : (
                    <Typography sx={{ color: 'text.secondary' }}>No improvements suggested</Typography>
                  )}
                </AccordionDetails>
              </Accordion>

              {/* Suggestions Accordion */}
              <Accordion
                sx={{
                  background: "rgba(255, 255, 255, 0.03)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  borderLeft: "4px solid #f59e0b",
                  mb: 2,
                  '&:before': { display: 'none' },
                  borderRadius: '12px !important',
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <LightbulbIcon sx={{ color: '#f59e0b' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>Suggestions</Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  {activity.suggestions && activity.suggestions.length > 0 ? (
                    activity.suggestions.map((item, index) => (
                      <Typography key={index} sx={{ color: 'text.secondary', mb: 1.5, lineHeight: 1.8 }}>
                        • {item}
                      </Typography>
                    ))
                  ) : (
                    <Typography sx={{ color: 'text.secondary' }}>No suggestions available</Typography>
                  )}
                </AccordionDetails>
              </Accordion>

              {/* Safety Guidelines Accordion */}
              <Accordion
                sx={{
                  background: "rgba(255, 255, 255, 0.03)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  borderLeft: "4px solid #10b981",
                  '&:before': { display: 'none' },
                  borderRadius: '12px !important',
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <ShieldIcon sx={{ color: '#10b981' }} />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>Safety Guidelines</Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  {activity.safety && activity.safety.length > 0 ? (
                    activity.safety.map((item, index) => (
                      <Typography key={index} sx={{ color: 'text.secondary', mb: 1.5, lineHeight: 1.8 }}>
                        • {item}
                      </Typography>
                    ))
                  ) : (
                    <Typography sx={{ color: 'text.secondary' }}>No safety guidelines available</Typography>
                  )}
                </AccordionDetails>
              </Accordion>
            </CardContent>
          </Card>
        </MotionDiv>
      )}
      </Container>
    </Box>
  );
};

export default ActivityDetail;
