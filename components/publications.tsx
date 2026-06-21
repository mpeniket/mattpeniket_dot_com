import React from "react";
import { Box, Typography, List, ListItem, ListItemText } from "@mui/material";

interface PublicationsProps {
  isMobile: boolean;
  sectionRef: React.RefObject<HTMLDivElement>;
}

const Publications: React.FC<PublicationsProps> = ({
  isMobile,
  sectionRef,
}) => {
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
        Publications
      </Typography>
      <List>
        <ListItem>
          <ListItemText
            primary="'Electroceutical enhancement of self-compassion training using transcutaneous vagus nerve stimulation: results from a preregistered fully factorial randomized controlled trial'."
            secondary={
              <>
                Kamboj, S.K., Peniket, M.J., et al. (2025).
                <br />
                Psychological Medicine.
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="'Building Safer AI Applications: A Practical Approach'."
            secondary={
              <>
                Peniket, M.J. (2024).
                <br />
                Microsoft Developer Community Blog.
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="'A Beginner's Guide to Text Moderation and Prompt Shields for Large Language Model (LLM) Chatbots'."
            secondary={
              <>
                Peniket, M.J. (2024).
                <br />
                Microsoft Educator Developer Blog.
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="'Enhancing Applications with AI – RoomRadar.Ai's Chatbot, Search, and Recommendation Systems'."
            secondary={
              <>
                Peniket, M.J. (2024).
                <br />
                Microsoft Educator Developer Blog.
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="'The effects of paranoia and dopamine on perception of cohesion and conspiracy: a pre-registered, double-blind, placebo-controlled experiment'."
            secondary={
              <>
                Raihani, N.J., Kamboj, S.K., Peniket, M.J., et al. (2023).
                <br />
                Psychopharmacology.
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="'A Bioelectronic Route to Compassion: Rationale and Study Protocol for Combining Transcutaneous Vagus Nerve Stimulation (tVNS) with Compassionate Mental Imagery'."
            secondary={
              <>
                Kamboj, S., Peniket, M.J., Simeonov, L. (2023).
                <br />
                PLOS ONE.
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="'No-Think, No Drink? Assessing the ability of reconsolidation interference by intentional forgetting to suppress alcohol memories in hazardous drinkers'."
            secondary={
              <>
                Simeonov, L., Peniket, M.J., Das, R. (2022).
                <br />
                Behaviour Research and Therapy.
              </>
            }
          />
        </ListItem>
      </List>
    </Box>
  );
};

export default Publications;
