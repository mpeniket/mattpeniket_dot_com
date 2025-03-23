import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

interface SkillsProps {
    isMobile: boolean;
    sectionRef: React.RefObject<HTMLDivElement>;
  }
  

const Skills: React.FC<SkillsProps> = ({ isMobile, sectionRef }) => {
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
        Skills
      </Typography>
      <Paper elevation={0} sx={{ p: 2 }}>
        <Typography variant="subtitle1" fontWeight="bold" mb={1}>
          Programming Languages
        </Typography>
        <Typography paragraph>
          Python, JavaScript, TypeScript, SQL, HTML, CSS
        </Typography>
        <Typography variant="subtitle1" fontWeight="bold" mb={1}>
          Technologies, Libraries, Frameworks
        </Typography>
        <Typography>
          React, Next.js, MongoDB, Postgres, Scikit-Learn, TensorFlow, Keras, Docker, AWS
        </Typography>
      </Paper>
    </Box>
  );
};

export default Skills;