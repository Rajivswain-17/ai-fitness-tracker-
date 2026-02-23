import { Button, Box, Typography } from "@mui/material";


import { Activity, useContext, useEffect, useState } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from "react-router";
import { setCredentials } from "./store/authSlice";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetail";

const ActvitiesPage = () => {
  return  (<Box component="section" sx={{ p: 2, border: '1px dashed grey' }}>
    <p>Hello</p>
  <ActivityForm onActivityAdded = {() => window.location.reload()}/>
  <ActivityList/>
    </Box>);

}

function App() {

  const {token, logIn, logOut, tokenData, isAuthenticated} = useContext(AuthContext)
  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (token) {
      dispatch(setCredentials({token, user: tokenData}));
       setAuthReady(true);
    }
  }, [token, tokenData, dispatch])

  return (
    <Router>
      {!token ? (
        <Box
          sx={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            textAlign: "center",
          }}
          >
            <Typography variant="h4" gutterBottom>
              Welcome to the Fitness Tracker App
            </Typography>
            <Typography variant="subtitle1" sx={{ mb: 3}}>
              Please log in to view and manage your activities. 
            </Typography>
      <Button variant="contained" color="#dc004e"
      onClick={() => {
        logIn()
      }}      >LOGIN</Button>
      </Box>
    ): (
      // <div>
      //   <pre>{JSON.stringify(tokenData, null, 2)}</pre>
      //   <pre>{JSON.stringify(tokenData)}</pre>
      // </div>





       <Box component="section" sx={{ p: 2, border: '1px dashed grey' }}>
         <Button variant="contained" color="secondary"
      onClick={() => {
        logOut()
      }}      >LOGOUT</Button>
     <Routes>
          <Route path="/activities" element={<ActvitiesPage/>}/>
          <Route path="/activities/:id" element={<ActivityDetail/>}/>


          <Route path="/" element={token ? <Navigate to ="/activities" replace/> : <div>Welcome! please login.  </div>} />
     </Routes>
    </Box>
    )}
    </Router>
  )
}

export default App
