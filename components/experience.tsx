import React from "react";
import { Box, Typography, Paper } from "@mui/material";

interface ExperienceProps {
  isMobile: boolean;
  sectionRef: React.RefObject<HTMLDivElement>;
}

const Experience: React.FC<ExperienceProps> = ({ isMobile, sectionRef }) => {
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
        Experience
      </Typography>
      <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1">Full Stack Engineer, Reply</Typography>
        <Typography color="text.secondary">
          January 2025 – Present (8 months)
        </Typography>
        <Typography color="text.secondary" variant="body2" mb={1}>
          Greater London, England, United Kingdom
        </Typography>
        <Typography variant="body2" mt={2} mb={2}>
          AWS-focussed Full Stack Engineer within &apos;Storm&apos; Reply.
          Selection of project highlights:
        </Typography>
        <Box component="ul" sx={{ pl: 2, mt: 1 }}>
          <Typography component="li" variant="body2" mb={1}>
            Microkubernetes edge-deployment with AWS Kinesis Video Streams and
            analytics by Anthropic Claude on Bedrock - real-time streaming to
            Grafana dashboard
          </Typography>
          <Typography component="li" variant="body2" mb={1}>
            GenAI RAG architecture LLM setup with Elastic Container Service
            architecture, defined in Terraform - to deploy Claude on AWS Bedrock
          </Typography>
          <Typography component="li" variant="body2" mb={1}>
            Python Lambda functions to mediate industrial equipment control
          </Typography>
          <Typography component="li" variant="body2" mb={1}>
            AWS cloud architecture refactoring / modernisation
          </Typography>
          <Typography component="li" variant="body2">
            Meta RayBan websocket-based video streaming and YOLO AI model-based
            classification - React dashboard visualisation
          </Typography>
        </Box>
        <Typography
          variant="caption"
          color="text.secondary"
          mt={2}
          display="block"
        >
          Technologies: Docker, Amazon Web Services (AWS), Python, TypeScript,
          React, Terraform, Kubernetes, Lambda Functions, Grafana
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1">
          Research Assistant, UCL Clinical Psychopharmacology Unit
        </Typography>
        <Typography color="text.secondary">
          November 2021 – September 2023
        </Typography>
        <Typography variant="body2" mt={2}>
          Over this two-year period, I was employed as an RA. I ran three
          research studies involving {">"}200 participants. I recruited
          participants, collected data, carried out data analysis, management,
          transformation, and visualisation (using SPSS Statistics, the
          &apos;R&apos; statistical programming language), managed large
          datasets, contributed to academic papers for publication in
          peer-reviewed journals, trained interns, MSc students, research
          assistants and PhD rotation students.
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ p: 2 }}>
        <Typography variant="subtitle1">
          British Association for Psychopharmacology (BAP) Summer Research
          Intern
        </Typography>
        <Typography>UCL Clinical Psychopharmacology Unit</Typography>
        <Typography color="text.secondary">July 2021 – October 2021</Typography>
      </Paper>
    </Box>
  );
};

export default Experience;
