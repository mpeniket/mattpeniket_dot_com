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
        <Typography variant="subtitle1">
          Senior Machine Learning Engineer, BAE Systems Digital Intelligence
        </Typography>
        <Typography color="text.secondary">
          April 2026 – present
        </Typography>
        <Typography color="text.secondary" variant="body2" mb={1}>
          Greater London, England, United Kingdom
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1">Software Engineer, Reply</Typography>
        <Typography color="text.secondary">
          January 2025 – April 2026
        </Typography>
        <Typography color="text.secondary" variant="body2" mb={1}>
          Greater London, England, United Kingdom
        </Typography>
        <Typography variant="body2" mt={2} mb={2}>
          Building software across a range of client projects within
          &apos;Storm&apos; Reply – an AWS Premier Partner. Promoted from E1 to
          E4 (July 2025). Selection of project highlights:
        </Typography>
        <Box component="ul" sx={{ pl: 2, mt: 1 }}>
          <Typography component="li" variant="body2" mb={1}>
            Financial services client: led the build of a CI/CD Terraform plan
            review system using Anthropic Claude with Bedrock AgentCore and
            Strands Agents
          </Typography>
          <Typography component="li" variant="body2" mb={1}>
            Internal product build: project lead for an automated
            document-processing LLM multimodal RAG chatbot system - for use
            with external clients
          </Typography>
          <Typography component="li" variant="body2" mb={1}>
            Industrial sector client: project lead for an LLM RAG chatbot
            migration and software refactoring - from local servers to AWS
            Elastic Container Service
          </Typography>
          <Typography component="li" variant="body2" mb={1}>
            Aviation sector client: backend services and AWS infrastructure to
            support a computer vision aircraft monitoring system
          </Typography>
          <Typography component="li" variant="body2" mb={1}>
            Energy sector client: AWS infrastructure and backend software to
            monitor data from substations in the UK
          </Typography>
          <Typography component="li" variant="body2" mb={1}>
            Travel sector client: architected transformation of the AWS estate
            and data pipeline with serverless technologies and AWS
            Well-Architected best practices
          </Typography>
          <Typography component="li" variant="body2">
            Reply Xchange presentation: Meta RayBan computer vision setup with
            an edge (YOLO) model to classify circuit boards and upload images
            to AWS
          </Typography>
        </Box>
        <Typography
          variant="caption"
          color="text.secondary"
          mt={2}
          display="block"
        >
          Technologies: Python, Terraform, Docker, Amazon Web Services (AWS),
          GitHub Actions, TypeScript, React
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1">
          Web Development, MotionInput Games
        </Typography>
        <Typography color="text.secondary">
          October 2024 – December 2024
        </Typography>
        <Typography variant="body2" mt={2}>
          Building and maintaining MotionInput Games&apos; web presence.
        </Typography>
      </Paper>
      <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle1">
          Research Assistant, UCL Clinical Psychopharmacology Unit
        </Typography>
        <Typography color="text.secondary">
          July 2021 – September 2023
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
