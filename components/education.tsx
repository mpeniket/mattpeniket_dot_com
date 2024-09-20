import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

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
      <Typography variant="h6" fontWeight="bold" mb={3}>
        Education
      </Typography>
      <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1" fontWeight="bold">
          MSc Computer Science
        </Typography>
        <Typography>University College London</Typography>
        <Typography color="text.secondary">
          2024 (Finished, Grade Pending)
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1" fontWeight="bold">
          MSc Cognitive Neuroscience
        </Typography>
        <Typography>University College London</Typography>
        <Typography color="text.secondary">
          2020 (Distinction)
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ p: 2 }}>
        <Typography variant="subtitle1" fontWeight="bold">
          BSc Neuroscience
        </Typography>
        <Typography>King&apos;s College London</Typography>
        <Typography color="text.secondary">
          2019 (1st Class Honours)
        </Typography>
      </Paper>
    </Box>
  );
};

export default Education;