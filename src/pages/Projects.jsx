import React from "react";
import { Grid, Typography } from "@mui/material";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

function Projects() {
  return (
    <>
      <Typography variant="h4" gutterBottom>
        My Projects
      </Typography>
      <Grid container>
        {projects.map((project, i) => (
          <Grid item key={i}>
            <ProjectCard {...project} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default Projects;
