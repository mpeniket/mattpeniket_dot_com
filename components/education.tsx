import React from "react";
import Section from "@/components/section";
import { Box, Typography, Paper } from "@mui/material";

const Education: React.FC = () => {
  return (
    <Section id="education" title="Education">
      <Paper elevation={0} sx={{ py: 0.5, pl: 2.5, mb: 4 }}>
        <Typography variant="subtitle1">MSc Computer Science</Typography>
        <Typography color="text.secondary">
          University College London, 2024 (Distinction)
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ py: 0.5, pl: 2.5, mb: 4 }}>
        <Typography variant="subtitle1">MSc Cognitive Neuroscience</Typography>
        <Typography color="text.secondary">
          University College London, 2020 (Distinction)
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ py: 0.5, pl: 2.5 }}>
        <Typography variant="subtitle1">BSc Neuroscience</Typography>
        <Typography color="text.secondary">
          King&apos;s College London, 2019 (1st Class Honours)
        </Typography>
      </Paper>
    </Section>
  );
};

export default Education;
