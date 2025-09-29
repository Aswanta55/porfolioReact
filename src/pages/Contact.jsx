import React from "react";
import { Box, Typography, Button, TextField } from "@mui/material";

function Contact() {
  return (
    <Box
      id="contact"
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffff", // pure white background
        color: "#222",
        px: 3,
      }}
    >
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: 700, color: "#333" }}
      >
        Contact Me
      </Typography>

      {/* Contact Form */}
      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          width: "100%",
          maxWidth: "500px",
          mt: 3,
          background: "#f9f9f9", // light grey box
          p: 3,
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <TextField label="Your Name" variant="outlined" fullWidth required />
        <TextField
          label="Your Email"
          type="email"
          variant="outlined"
          fullWidth
          required
        />
        <TextField
          label="Message"
          multiline
          rows={4}
          variant="outlined"
          fullWidth
          required
        />

        {/* Orange Button */}
        <Button
          variant="contained"
          type="submit"
          sx={{
            backgroundColor: "#FF9800", // Orange
            color: "white",
            fontFamily: "'Poppins', sans-serif",
            borderRadius: "30px",
            fontWeight: "600",
            "&:hover": {
              backgroundColor: "#e68900",
            },
          }}
        >
          Send Message
        </Button>
      </Box>
    </Box>
  );
}

export default Contact;
