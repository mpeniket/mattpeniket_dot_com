import React from 'react';
import { Box, Typography, List, ListItem, ListItemText } from '@mui/material';

interface PublicationsProps {
    isMobile: boolean;
    sectionRef: React.RefObject<HTMLDivElement>;
  }
  
const Publications: React.FC<PublicationsProps> = ({ isMobile, sectionRef }) => {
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
        Publications
      </Typography>
      <List>
        <ListItem>
          <ListItemText
            primary="Raihani, N.J., Kamboj, S.K., Peniket, M.J., et al. (2023)"
            secondary="'The effects of paranoia and dopamine on perception of cohesion and conspiracy: a pre-registered, double-blind, placebo-controlled experiment'. Psychopharmacology."
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="Kamboj, S., Peniket, M.J., Simeonov, L. (2023)"
            secondary="'A Bioelectronic Route to Compassion: Rationale and Study Protocol for Combining Transcutaneous Vagus Nerve Stimulation (tVNS) with Compassionate Mental Imagery'. PLOS ONE."
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="Simeonov, L., Peniket, M.J., Das, R. (2022)"
            secondary="'No-Think, No Drink? Assessing the ability of reconsolidation interference by intentional forgetting to suppress alcohol memories in hazardous drinkers'. Behaviour Research and Therapy."
          />
        </ListItem>
      </List>
    </Box>
  );
};

export default Publications;