import React from "react";
import { Typography, Box, Avatar } from "@mui/material";



function About() {
  return (
    <Box
      id="about"
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: "center",
        justifyContent: "center",
        textAlign: { xs: "center", md: "left" },
        px: 4,
        py: 8,
        background: "linear-gradient(135deg, #fbf8f8ff, #f7f5f5ff, #f8f6f6ff)", // dark aesthetic background
        color: "white",
      }}
    >
      

      {/* About Text */}
      <Box maxWidth="600px">
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            color: "#FFB74D",
          }}
        >
          About Me
        </Typography>

        <Typography
          variant="body1"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: "1.1rem",

            lineHeight: 1.8,
            color: "#100b0bff",
          }}
        >
          Hello! 👋 I'm <strong>Aswani TA</strong>, a passionate{" "}
          <span style={{ color: "#FF9800" }}>Web Developer</span> who loves
          crafting modern, responsive, and user-friendly applications.
        </Typography>

        <Typography
          variant="body1"
          sx={{
            mt: 2,
            fontFamily: "'Poppins', sans-serif",
            fontSize: "1rem",
            lineHeight: 1.7,
            color: "#140e0eff",
          }}
        >
          I specialize in the{" "}
          <span style={{ color: "#FF9800" }}>MERN Stack</span> and have
          experience working on full-stack projects. I enjoy problem-solving,
          UI/UX design, and constantly learning new technologies to keep
          improving my skills.
        </Typography>
      </Box>
    </Box>
  );
}

export default About;
