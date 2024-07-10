import React from 'react';
import { Box, Typography, List, ListItem, ListItemText, Link } from '@mui/material';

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
    >
      <Typography variant="h6" fontWeight="bold" mb={3}>
        Projects
      </Typography>
      <List>
        <ListItem>
          <ListItemText
            primary="Microsoft Summer Project – AI Engineering / Web Application Development"
            secondary={
              <>
                <Typography component="span" variant="body2" color="text.primary">
                  May 2024-present
                </Typography>
                <br />
                Building with TypeScript, React, Next.js, MongoDB, Microsoft Azure AI products.
                <br />
                Supervised by Lee Stott, Principal Cloud Advocate, Microsoft, and Dr Yun Fu, UCL.
              </>
            }
          />
        </ListItem>
        <ListItem>
          <ListItemText
            primary="This website!"
            secondary={
              <>
                <Typography component="span" variant="body2" color="text.primary">
                  July 2024
                </Typography>
                <br />
                Built with React, Next.js, JavaScript.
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
                <Typography component="span" variant="body2" color="text.primary">
                  Jan-April 2024 – for MotionInput Games Ltd.
                </Typography>
                <br />
                Built with React, Node.js, Next.js, Postgres, JavaScript, Figma.
                <br />
                Grade: Distinction
                <br />
                <Link href="https://motioninputgames.com" target="_blank" rel="noopener noreferrer">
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
                <Typography component="span" variant="body2" color="text.primary">
                  Feb-April 2024
                </Typography>
                <br />
                For the software engineering module within my CS MSc. Software architecture designed with UML. UI / prototype built in Figma.
                <br />
                Grade: Distinction
                <br />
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
                <Typography component="span" variant="body2" color="text.primary">
                  Feb 2024 – UCL-FHIR hackathon 2024 (with Roche & GOSH)
                </Typography>
                <br />
                An LLM proof-of-concept web tool for converting a clinical consultation to a clinical letter and JSON format for electronic health records. Built with Python.
                <br />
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
                <Typography component="span" variant="body2" color="text.primary">
                  Nov-Dec 2023
                </Typography>
                <br />
                Fully-featured auction website for the databases module within my CS MSc. Built with PHP, HTML, CSS and SQL.
                <br />
                Grade: Distinction
                <br />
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
                <Typography component="span" variant="body2" color="text.primary">
                  Nov-Dec 2023
                </Typography>
                <br />
                For the programming module within my CS MSc. Built with Python and tkinter.
                <br />
                Grade: Merit
                <br />
                {/* <Link href="#" target="_blank" rel="noopener noreferrer">Video</Link> */}
              </>
            }
          />
        </ListItem>
      </List>
    </Box>
  );
};

export default Projects;