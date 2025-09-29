import React from "react";
import { Typography, Button, Box } from "@mui/material";
import Typewriter from "typewriter-effect";

import Contact from "./Contact";

function Home() {
  return (
    <Box
      sx={{
        textAlign: "center",
        mt: 0,
        minHeight: "100vh", // full screen height
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
       
        color: "#1c1a17ff", // makes text readable on dark bg
      }}
    >
      {/* Heading with custom font */}
      <Typography
        variant="h3"
        gutterBottom
        sx={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
        }}
      >
        Hi, I'm <strong>Aswani TA</strong>
      </Typography>

      {/* Typewriter effect */}
      <Typography
        variant="h5"
        gutterBottom
        sx={{
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <Typewriter
          options={{
            strings: ["Web Developer", "React Enthusiast", "UI/UX Learner"],
            autoStart: true,
            loop: true,
          }}
        />
      </Typography>

      {/* Resume button */}
      <Button
        variant="contained"
        sx={{
          mt: 3,
          backgroundColor: "#FFB74D",
          color: "#212121",
          fontFamily: "'Poppins', sans-serif",
          borderRadius: "30px",
          "&:hover": {
            backgroundColor: "#FF9800",
          },
        }}
        href="/resume.pdf"
      >
        Download Resume
      </Button>

      {/* Social Links */}
      {/* <Box mt={3}>
        <SocialLinks />
      </Box> */}
            <Contact />
    </Box>
    
  );
}

export default Home;
