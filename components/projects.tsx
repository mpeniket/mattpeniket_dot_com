import React from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Link,
} from "@mui/material";

interface ProjectsProps {
  isMobile: boolean;
  sectionRef: React.RefObject<HTMLDivElement>;
}

const Projects: React.FC<ProjectsProps> = ({ isMobile, sectionRef }) => {
  return (
    <Box
      ref={sectionRef}
      minHeight={isMobile ? "auto" : "100vh"}
      display="flex"
      flexDirection="column"
      justifyContent="center"
      py={isMobile ? 4 : 0}
      mt={5}
    >
      <Typography variant="h6" mb={3}>
        Projects
      </Typography>
      <List>
        <ListItem>
          <ListItemText
            primary="Microsoft Summer Project – AI Engineering / Web Application Development"
            secondary={
              <>
                <Typography
                  component="span"
                  variant="body2"
                  color="text.primary"
                >
                  May-September 2024
                </Typography>
                <br />
                Building with TypeScript, React, Next.js, MongoDB, Microsoft
                Azure AI products.
                <br />
                Supervised by Lee Stott, Principal Cloud Advocate, Microsoft,
                and Dr Yun Fu, UCL.
                <br />
                Grade: Distinction
                <br />
                <Link
                  href="https://youtu.be/t5eiNkla0EM"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Video Demo
                </Link>
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="This website!"
            secondary={
              <>
                <Typography
                  component="span"
                  variant="body2"
                  color="text.primary"
                >
                  July 2024 – present
                </Typography>
                <br />
                Built with React, Next.js, TypeScript.
                <br />
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="MotionInput Games website"
            secondary={
              <>
                <Typography
                  component="span"
                  variant="body2"
                  color="text.primary"
                >
                  January-April 2024 – for MotionInput Games Ltd.
                </Typography>
                <br />
                Built with React, Node.js, Next.js, Postgres, JavaScript, Figma.
                <br />
                Grade: Distinction
                <br />
                <Link
                  href="https://motioninputgames.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  motioninputgames.com
                </Link>
                {/* , <Link href="#" target="_blank" rel="noopener noreferrer">Video</Link> */}
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="Mental Health Management Platform"
            secondary={
              <>
                <Typography
                  component="span"
                  variant="body2"
                  color="text.primary"
                >
                  February-April 2024
                </Typography>
                <br />
                EHR system for psychiatric care designed for the Software
                Engineering module within my CS MSc. Software system designed
                with UML and prototype developed in Figma.
                <br />
                Grade: Distinction
                <br />
                <Link
                  href="https://mediacentral.ucl.ac.uk/Play/110013"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Video Demo
                </Link>
              </>
            }
          />
        </ListItem>

        <ListItem>
          <ListItemText
            primary="Aurora"
            secondary={
              <>
                <Typography
                  component="span"
                  variant="body2"
                  color="text.primary"
                >
                  Feb-April 2024
                </Typography>
                <br />
                For the Tech Entrepreneurship module within my CS MSc. Figma
                Prototype.
                <br />
                Grade: Distinction
                <br />
                <Link
                  href="https://www.aurora-health.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  aurora-health.uk
                </Link>
                <br />
                <Link
                  href="https://www.youtube.com/watch?v=0v5xVxbPxoU"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Video Demo
                </Link>
                {/* <Link href="#" target="_blank" rel="noopener noreferrer">Video</Link> */}
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="ClinScribe"
            secondary={
              <>
                <Typography
                  component="span"
                  variant="body2"
                  color="text.primary"
                >
                  February 2024 – UCL-FHIR hackathon 2024 (with Roche & GOSH)
                </Typography>
                <br />
                An LLM proof-of-concept web tool for converting a clinical
                consultation to a clinical letter and JSON format for electronic
                health records. Built with Python, Flask, HTML, and CSS.
                <br />
                <Link
                  href="https://youtu.be/DVBFQOtbaOk"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Video Demo
                </Link>
                {/* <Link href="#" target="_blank" rel="noopener noreferrer">Video</Link> */}
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="BidHouse"
            secondary={
              <>
                <Typography
                  component="span"
                  variant="body2"
                  color="text.primary"
                >
                  November-December 2023
                </Typography>
                <br />
                Fully-featured auction website for the databases module within
                my CS MSc. Built with PHP, HTML, CSS and SQL.
                <br />
                Grade: Distinction
                <br />
                <Link
                  href="https://youtu.be/Iu5Ea52wA7g"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Video Demo
                </Link>
                {/* <Link href="#" target="_blank" rel="noopener noreferrer">Video</Link> */}
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="Refugee Management system"
            secondary={
              <>
                <Typography
                  component="span"
                  variant="body2"
                  color="text.primary"
                >
                  November-December 2023
                </Typography>
                <br />
                For the programming module within my CS MSc. Built with Python
                and tkinter.
                <br />
                Grade: Merit
                <br />
                <Link
                  href="https://mediacentral.ucl.ac.uk/Play/105823"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Video Demo
                </Link>
              </>
            }
          />
        </ListItem>
      </List>
    </Box>
  );
};

export default Projects;
