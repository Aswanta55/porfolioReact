import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

function Header() {
  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "#FF7043", // coral background
      }}
    >
      <Toolbar>
        {/* Portfolio title */}
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontFamily: "'Poppins', sans-serif",
            color: "#FFF8F0", // light text
            fontWeight: 600,
          }}
        >
         Aswani TA
        </Typography>

        {/* Nav links */}
        <Button
          color="inherit"
          component={Link}
          to="/"
          sx={{ fontFamily: "'Poppins', sans-serif", color: "#FFF8F0" }}
        >
          Home
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/about"
          sx={{ fontFamily: "'Poppins', sans-serif", color: "#FFF8F0" }}
        >
          About
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/projects"
          sx={{ fontFamily: "'Poppins', sans-serif", color: "#FFF8F0" }}
        >
          Projects
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/contact"
          sx={{ fontFamily: "'Poppins', sans-serif", color: "#FFF8F0" }}
        >
          Contact
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
