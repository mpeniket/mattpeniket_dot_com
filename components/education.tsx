import React from "react";
import { Box, Typography, Paper } from "@mui/material";

interface EducationProps {
  isMobile: boolean;
  sectionRef: React.RefObject<HTMLDivElement>;
}

const Education: React.FC<EducationProps> = ({ isMobile, sectionRef }) => {
  return (
    <Box
      ref={sectionRef}
      minHeight={isMobile ? "auto" : "100vh"}
      display="flex"
      flexDirection="column"
      justifyContent="center"
      py={isMobile ? 4 : 0}
    >
      <Typography variant="h6" mb={3}>
        Education
      </Typography>
      <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1">MSc Computer Science</Typography>
        <Typography color="text.secondary">
          University College London, 2024 (Distinction)
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1">MSc Cognitive Neuroscience</Typography>
        <Typography color="text.secondary">
          University College London, 2020 (Distinction)
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ p: 2 }}>
        <Typography variant="subtitle1">BSc Neuroscience</Typography>
        <Typography color="text.secondary">
          King&apos;s College London, 2019 (1st Class Honours)
        </Typography>
      </Paper>
    </Box>
  );
};

export default Education;
