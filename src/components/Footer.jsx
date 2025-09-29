import React from "react";
import { Box, Typography } from "@mui/material";

function Footer() {
  return (
    <Box
      textAlign="center"
      py={2}
      mt={4}
      sx={{
        backgroundColor: "#FF7043", // coral background
        color: "#FFF8F0", // light text
      }}
    >
      <Typography
        variant="body2"
        sx={{
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        © {new Date().getFullYear()} AswaniTA. All rights reserved.
      </Typography>
    </Box>
  );
}

export default Footer;
