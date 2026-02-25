import { Box, Button, Typography } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router";
import { motion } from "framer-motion";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import GroupsIcon from "@mui/icons-material/Groups";
import BarChartIcon from "@mui/icons-material/BarChart";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import DirectionsBikeIcon from "@mui/icons-material/DirectionsBike";
import HikingIcon from "@mui/icons-material/Hiking";
import SelfImprovementIcon from "@mui/icons-material/SelfImprovement";
import PoolIcon from "@mui/icons-material/Pool";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import SportsGymnasticsIcon from "@mui/icons-material/SportsGymnastics";
import AccessibilityNewIcon from "@mui/icons-material/AccessibilityNew";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import SportsMmaIcon from "@mui/icons-material/SportsMma";
import RowingIcon from "@mui/icons-material/Rowing";
import SpaIcon from "@mui/icons-material/Spa";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import GitHubIcon from "@mui/icons-material/GitHub";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { setCredentials } from "./store/authSlice";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetail";

const ActivitiesPage = () => (
  <Box sx={{ display: "grid", gap: "48px" }}>
    <ActivityForm onActivityAdded={() => window.location.reload()} />
    <ActivityList />
  </Box>
);

const CountStat = ({ end, suffix, label, Icon }) => {
  const [count, setCount] = useState(0);
  const IconComponent = Icon;

  useEffect(() => {
    let frameId;
    const duration = 1400;
    const startTime = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.round(end * progress));
      if (progress < 1) frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [end]);

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
      <Box
        sx={{
          width: 34,
          height: 34,
          borderRadius: "10px",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.16)",
          display: "grid",
          placeItems: "center",
        }}
      >
        <IconComponent sx={{ color: "#c7d2fe", fontSize: "1.1rem" }} />
      </Box>
      <Box>
        <Typography sx={{ color: "#fff", fontWeight: 700, lineHeight: 1.1 }}>
          {count.toLocaleString()}
          {suffix}
        </Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.72)", fontSize: "0.82rem" }}>{label}</Typography>
      </Box>
    </Box>
  );
};

function App() {
  const { token, logIn, logOut, tokenData } = useContext(AuthContext);
  const dispatch = useDispatch();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const features = [
    {
      title: "AI Recommendations",
      description: "Smart suggestions based on workout patterns.",
      Icon: PsychologyAltIcon,
    },
    {
      title: "Real-time Tracking",
      description: "Capture activities and stats with live updates.",
      Icon: QueryStatsIcon,
    },
    {
      title: "Personalized Insights",
      description: "Target-focused insights tailored to your goals.",
      Icon: TrackChangesIcon,
    },
  ];

  const activityTypes = [
    { label: "Running", Icon: DirectionsRunIcon, color: "#06b6d4", active: true },
    { label: "Walking", Icon: DirectionsWalkIcon, color: "#14b8a6" },
    { label: "Cycling", Icon: DirectionsBikeIcon, color: "#8b5cf6" },
    { label: "Hiking", Icon: HikingIcon, color: "#10b981" },
    { label: "Yoga", Icon: SelfImprovementIcon, color: "#ec4899" },
    { label: "Swimming", Icon: PoolIcon, color: "#6366f1" },
    { label: "HIIT", Icon: WhatshotIcon, color: "#ef4444" },
    { label: "Weight Training", Icon: SportsGymnasticsIcon, color: "#f97316" },
    { label: "Stretching", Icon: AccessibilityNewIcon, color: "#a855f7" },
    { label: "Dancing", Icon: MusicNoteIcon, color: "#d946ef" },
    { label: "Boxing", Icon: SportsMmaIcon, color: "#f59e0b" },
    { label: "Rowing", Icon: RowingIcon, color: "#0ea5e9" },
    { label: "Pilates", Icon: SpaIcon, color: "#f43f5e" },
    { label: "Cardio", Icon: FavoriteIcon, color: "#fb923c" },
    { label: "Other", Icon: AddCircleOutlineIcon, color: "#6b7280" },
  ];

  useEffect(() => {
    if (token) {
      dispatch(setCredentials({ token, user: tokenData }));
    }
  }, [token, tokenData, dispatch]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setScrollY(y);
      setIsScrolled(y > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!token) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          width: "100%",
          maxWidth: "100vw",
          overflowX: "hidden",
          margin: 0,
          padding: 0,
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          position: "relative",
          color: "#fff",
          "@keyframes pulseOrb": {
            "0%": { transform: "scale(1)", opacity: 0.18 },
            "50%": { transform: "scale(1.08)", opacity: 0.26 },
            "100%": { transform: "scale(1)", opacity: 0.18 },
          },
          "@keyframes pulseCta": {
            "0%": { boxShadow: "0 10px 30px rgba(99,102,241,0.35)" },
            "50%": { boxShadow: "0 16px 38px rgba(139,92,246,0.5)" },
            "100%": { boxShadow: "0 10px 30px rgba(99,102,241,0.35)" },
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            opacity: 0.05,
            pointerEvents: "none",
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0), radial-gradient(circle at 50% 50%, rgba(255,255,255,0.25) 1px, transparent 0)",
            backgroundSize: "18px 18px, 27px 27px",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "-140px",
            left: "-110px",
            width: 420,
            height: 420,
            borderRadius: "50%",
            pointerEvents: "none",
            background: "radial-gradient(circle, rgba(99,102,241,0.2), transparent 70%)",
            animation: "pulseOrb 11s ease-in-out infinite",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            right: "-140px",
            top: "18%",
            width: 460,
            height: 460,
            borderRadius: "50%",
            pointerEvents: "none",
            background: "radial-gradient(circle, rgba(139,92,246,0.22), transparent 70%)",
            animation: "pulseOrb 13s ease-in-out infinite",
          }}
        />

        <Box sx={{ width: "100%", mx: "auto", px: { xs: 2, sm: 4, md: 8, lg: 12 }, py: { xs: "60px", md: "120px" }, boxSizing: "border-box" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              alignItems: "center",
              gap: { xs: 5, md: 8 },
              minHeight: { xs: "auto", md: "calc(100vh - 240px)" },
            }}
          >
            <Box component={motion.div} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <Box
                sx={{
                  width: "fit-content",
                  px: 2,
                  py: 0.7,
                  borderRadius: "999px",
                  background: "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))",
                  border: "1px solid rgba(255,255,255,0.16)",
                  mb: 2.5,
                }}
              >
                <Typography sx={{ fontSize: "0.78rem", color: "#e2e8f0", fontWeight: 600 }}>AI-Powered Fitness Tracking</Typography>
              </Box>

              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: "2.25rem", md: "3.5rem" },
                  lineHeight: 1.05,
                  fontWeight: 800,
                  mb: 2,
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Transform Your Fitness Journey
              </Typography>

              <Typography component="h2" sx={{ fontSize: { xs: "1.1rem", md: "1.5rem" }, color: "rgba(255,255,255,0.8)", fontWeight: 400, mb: 4 }}>
                Track activities, get AI-powered insights, and achieve your goals faster than ever
              </Typography>

              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0,1fr))" }, gap: 2.2, mb: 4 }}>
                <CountStat end={1500} suffix="+" label="Active Users" Icon={GroupsIcon} />
                <CountStat end={10000} suffix="+" label="Activities Logged" Icon={BarChartIcon} />
                <CountStat end={15} suffix="+" label="Activity Types" Icon={FitnessCenterIcon} />
              </Box>

              <Button
                variant="contained"
                onClick={() => logIn()}
                endIcon={<ChevronRightIcon />}
                sx={{
                  minHeight: 52,
                  textTransform: "none",
                  fontWeight: 700,
                  px: 4,
                  borderRadius: "14px",
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  animation: "pulseCta 2.8s ease-in-out infinite",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    transform: "scale(1.05)",
                    boxShadow: "0 16px 36px rgba(99,102,241,0.45), 0 0 28px rgba(139,92,246,0.35)",
                  },
                }}
              >
                Get Started with Keycloak
              </Button>

            </Box>

            <Box
              component={motion.div}
              initial={{ opacity: 0, x: 44 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              sx={{
                display: "grid",
                placeItems: "center",
                transform: `translateY(${Math.min(scrollY * 0.08, 24)}px)`,
              }}
            >
              <Box
                component={motion.div}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                sx={{
                  width: { xs: "60%", sm: "70%", md: "88%" },
                  maxWidth: 540,
                  minWidth: 260,
                  borderRadius: "26px",
                  p: 2.4,
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow: "0 24px 60px rgba(2,6,23,0.5), 0 0 30px rgba(99,102,241,0.28)",
                  position: "relative",
                }}
              >
                <Box sx={{ position: "absolute", inset: -16, borderRadius: "30px", border: "1px solid rgba(99,102,241,0.22)" }} />
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2.5 }}>
                  <Typography sx={{ color: "#fff", fontWeight: 700 }}>Today Dashboard</Typography>
                  <MonitorHeartIcon sx={{ color: "#8b5cf6" }} />
                </Box>
                <Box sx={{ display: "grid", gap: 1.4 }}>
                  <Box sx={{ p: 1.6, borderRadius: "14px", background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)" }}>
                    <Typography sx={{ color: "#fff", fontWeight: 600 }}>7.4 km Running</Typography>
                    <Typography sx={{ color: "rgba(255,255,255,0.75)", fontSize: "0.85rem" }}>642 calories burned</Typography>
                  </Box>
                  <Box sx={{ p: 1.6, borderRadius: "14px", background: "rgba(6,182,212,0.13)", border: "1px solid rgba(6,182,212,0.3)" }}>
                    <Typography sx={{ color: "#fff", fontWeight: 600 }}>Heart Rate Stable</Typography>
                    <Typography sx={{ color: "rgba(255,255,255,0.75)", fontSize: "0.85rem" }}>Avg 126 bpm in zone</Typography>
                  </Box>
                  <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 1.2 }}>
                    <Box sx={{ p: 1.2, borderRadius: "12px", background: "rgba(255,255,255,0.06)" }}><DirectionsRunIcon sx={{ color: "#06b6d4" }} /></Box>
                    <Box sx={{ p: 1.2, borderRadius: "12px", background: "rgba(255,255,255,0.06)" }}><TrendingUpIcon sx={{ color: "#8b5cf6" }} /></Box>
                    <Box sx={{ p: 1.2, borderRadius: "12px", background: "rgba(255,255,255,0.06)" }}><LocalFireDepartmentIcon sx={{ color: "#fb7185" }} /></Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box sx={{ mt: "80px" }}>
            <Box
              sx={{
                display: "flex",
                gap: 1.2,
                overflowX: "auto",
                flexWrap: { xs: "nowrap", md: "wrap" },
                pb: 1,
                borderRadius: "16px",
                p: 1.2,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(12px)",
              }}
            >
              {activityTypes.map((item) => (
                <Box
                  key={item.label}
                  sx={{
                    flex: "0 0 auto",
                    px: 1.6,
                    py: 1,
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.12)",
                    background: item.active
                      ? "linear-gradient(135deg, rgba(99,102,241,0.42), rgba(139,92,246,0.38))"
                      : "rgba(255,255,255,0.05)",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: `0 0 18px ${item.color}66, 0 8px 20px rgba(2,6,23,0.35)`,
                      background: item.active
                        ? "linear-gradient(135deg, rgba(99,102,241,0.52), rgba(139,92,246,0.5))"
                        : "rgba(255,255,255,0.08)",
                    },
                  }}
                >
                  <item.Icon sx={{ color: item.color, fontSize: "1rem" }} />
                  <Typography sx={{ fontSize: "0.9rem" }}>{item.label}</Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Box sx={{ mt: "80px" }}>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: "32px" }}>
              {features.map((feature, idx) => (
                <Box
                  key={feature.title}
                  component={motion.div}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.35, delay: idx * 0.1 }}
                  sx={{
                    p: 3,
                    borderRadius: "18px",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(14px)",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 18px 34px rgba(2,6,23,0.45), 0 0 24px rgba(99,102,241,0.28)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: "14px",
                      mb: 2,
                      display: "grid",
                      placeItems: "center",
                      background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    }}
                  >
                    <feature.Icon sx={{ color: "#fff", fontSize: "1.5rem" }} />
                  </Box>
                  <Typography sx={{ color: "#fff", fontWeight: 700, mb: 1 }}>{feature.title}</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.8)" }}>{feature.description}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Footer Section */}
        <Box
          component="footer"
          sx={{
            background: "rgba(255, 255, 255, 0.03)",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            width: "100%",
            py: 6,
            px: { xs: 4, md: 8, lg: 12 },
            mt: 8,
            boxSizing: "border-box",
          }}
        >
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "2fr 1fr 1fr" }, gap: 4, mb: 6 }}>
            {/* Column 1 - About */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
                <Box
                  sx={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    display: "grid",
                    placeItems: "center",
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  }}
                >
                  <FitnessCenterIcon sx={{ color: "#fff", fontSize: "1.2rem" }} />
                </Box>
                <Typography sx={{ fontWeight: 700, fontSize: "1.2rem", color: "#fff" }}>FitTrack Pro</Typography>
              </Box>
              <Typography sx={{ color: "rgba(255, 255, 255, 0.7)", mb: 3 }}>
                Your AI-powered fitness companion
              </Typography>
              <Box sx={{ display: "flex", gap: 2 }}>
                {[GitHubIcon, TwitterIcon, LinkedInIcon].map((Icon, idx) => (
                  <Box
                    key={idx}
                    component="a"
                    href="#"
                    sx={{
                      color: "rgba(255, 255, 255, 0.5)",
                      transition: "all 0.2s ease",
                      "&:hover": { color: "#8b5cf6", transform: "translateY(-2px)" },
                    }}
                  >
                    <Icon />
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Column 2 - Quick Links */}
            <Box>
              <Typography sx={{ color: "#fff", fontWeight: 600, mb: 3 }}>Quick Links</Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {["Features", "Pricing", "About Us", "Contact"].map((link) => (
                  <Typography
                    key={link}
                    component="a"
                    href="#"
                    sx={{
                      color: "rgba(255, 255, 255, 0.7)",
                      textDecoration: "none",
                      fontSize: "0.95rem",
                      transition: "color 0.2s ease",
                      "&:hover": {
                        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      },
                    }}
                  >
                    {link}
                  </Typography>
                ))}
              </Box>
            </Box>

            {/* Column 3 - Legal */}
            <Box>
              <Typography sx={{ color: "#fff", fontWeight: 600, mb: 3 }}>Legal</Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
                  <Typography
                    key={link}
                    component="a"
                    href="#"
                    sx={{
                      color: "rgba(255, 255, 255, 0.7)",
                      textDecoration: "none",
                      fontSize: "0.95rem",
                      transition: "color 0.2s ease",
                      "&:hover": {
                        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      },
                    }}
                  >
                    {link}
                  </Typography>
                ))}
              </Box>
            </Box>
          </Box>

          {/* Bottom Section */}
          <Box
            sx={{
              pt: 4,
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Typography sx={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "0.9rem" }}>
              © 2026 FitTrack Pro. All rights reserved.
            </Typography>
            <Box
              sx={{
                px: 2,
                py: 0.5,
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <Typography sx={{ fontSize: "0.8rem", fontWeight: 600 }}>
                Powered by{" "}
                <Box
                  component="span"
                  sx={{
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  AI
                </Box>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Router>
      <Box
        sx={{
          minHeight: "100vh",
          width: "100%",
          overflow: "hidden",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "#fff",
        }}
      >
        <Box
          sx={{
            position: "sticky",
            top: 0,
            zIndex: 1200,
            px: 4,
            py: 2,
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            background: "rgba(15, 23, 42, 0.65)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            transition: "box-shadow 0.25s ease",
            boxShadow: isScrolled ? "0 10px 28px rgba(2, 6, 23, 0.5)" : "none",
          }}
        >
          <Box sx={{ maxWidth: "1400px", mx: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
              <Box
                sx={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  display: "grid",
                  placeItems: "center",
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  boxShadow: "0 10px 20px rgba(99, 102, 241, 0.35)",
                }}
              >
                <FitnessCenterIcon sx={{ color: "#fff" }} />
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: "1.25rem" }}>FitTrack Pro</Typography>
            </Box>
            <Button
              variant="outlined"
              startIcon={<LogoutIcon />}
              onClick={() => logOut()}
              sx={{
                textTransform: "none",
                color: "#fff",
                borderColor: "rgba(255, 255, 255, 0.35)",
                borderRadius: "12px",
                "&:hover": {
                  borderColor: "#8b5cf6",
                  backgroundColor: "rgba(139, 92, 246, 0.15)",
                },
              }}
            >
              Logout
            </Button>
          </Box>
        </Box>

        <Box sx={{ maxWidth: "1400px", mx: "auto", p: "32px" }}>
          <Routes>
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/activities/:id" element={<ActivityDetail />} />
            <Route path="/" element={<Navigate to="/activities" replace />} />
          </Routes>
        </Box>
      </Box>
    </Router>
  );
}

export default App;
