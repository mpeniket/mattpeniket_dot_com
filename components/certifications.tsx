import React from "react";
import { Box, Typography, Paper, Chip } from "@mui/material";
import { motion } from "framer-motion";

interface CertificationsProps {
  isMobile: boolean;
  sectionRef: React.RefObject<HTMLDivElement>;
}

interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills: string[];
  description?: string;
}

const Certifications: React.FC<CertificationsProps> = ({
  isMobile,
  sectionRef,
}) => {
  const certifications: Certification[] = [
    {
      name: "AWS Certified Security – Specialty",
      issuer: "Amazon Web Services (AWS)",
      date: "2026",
      skills: ["Cloud Security", "Amazon Web Services (AWS)"],
    },
    {
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services (AWS)",
      date: "2026",
      skills: ["Cloud Architecture", "Amazon Web Services (AWS)"],
    },
    {
      name: "AWS Certified Developer – Associate",
      issuer: "Amazon Web Services (AWS)",
      date: "2025",
      skills: ["Cloud Development", "Amazon Web Services (AWS)"],
    },
    {
      name: "AWS Certified AI Practitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "2025",
      skills: [
        "Artificial Intelligence (AI)",
        "Large Language Models (LLM)",
        "Machine Learning",
      ],
    },
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "2025",
      skills: ["Cloud Computing", "Amazon Web Services (AWS)"],
    },
    {
      name: "Frontend Developer (React)",
      issuer: "HackerRank",
      date: "Apr 2025",
      skills: ["React.js", "JavaScript"],
    },
    {
      name: "C Programming with Linux Specialization",
      issuer: "Dartmouth College",
      date: "Jan 2025",
      skills: ["C (Programming Language)", "Linux"],
    },
    {
      name: "AI Safety Fundamentals: Alignment",
      issuer: "BlueDot Impact",
      date: "Oct 2024",
      skills: [
        "Responsible AI",
        "Large Language Models (LLM)",
        "AI Safety",
        "Artificial Intelligence (AI)",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <Box
      ref={sectionRef}
      minHeight={isMobile ? "auto" : "100vh"}
      display="flex"
      flexDirection="column"
      justifyContent="center"
      py={isMobile ? 4 : 0}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        <Typography variant="h6" mb={3}>
          Licenses & Certifications
        </Typography>

        {certifications.map((cert, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Paper elevation={0} sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {cert.name}
              </Typography>
              <Typography color="text.secondary" mb={1}>
                {cert.issuer} • Issued {cert.date}
              </Typography>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 1 }}>
                {cert.skills.map((skill, skillIndex) => (
                  <Chip
                    key={skillIndex}
                    label={skill}
                    size="small"
                    variant="outlined"
                    sx={{
                      borderColor: "primary.main",
                      color: "primary.main",
                      fontSize: "0.75rem",
                      height: "24px",
                    }}
                  />
                ))}
              </Box>
            </Paper>
          </motion.div>
        ))}
      </motion.div>
    </Box>
  );
};

export default Certifications;
