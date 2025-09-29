import React from "react";
import { Card, CardMedia, CardContent, Typography, Button, Box } from "@mui/material";

function ProjectCard({ title, image, tech, link, github }) {
  return (
    <Card sx={{ maxWidth: 345, margin: 2, backgroundColor: "#df5318ff", color: "white" }}>
      {/* Project image */}
      <CardMedia component="img" height="180" image={image} alt={title} />

      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>

        {/* Tech stack */}
        <Typography variant="body2" color="gray" gutterBottom>
          {tech.join(", ")}
        </Typography>

        {/* Buttons */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
          <Button
            size="small"
            href={link}
            target="_blank"
            variant="contained"
            sx={{ backgroundColor: "#FF9800", "&:hover": { backgroundColor: "#e68900" } }}
          >
            Live Demo
          </Button>
          <Button
            size="small"
            href={github}
            target="_blank"
            variant="outlined"
            sx={{ borderColor: "#FF9800", color: "#FF9800", "&:hover": { borderColor: "#e68900", color: "#e68900" } }}
          >
            GitHub
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ProjectCard;
