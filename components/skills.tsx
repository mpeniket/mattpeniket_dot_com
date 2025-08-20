import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { motion } from 'framer-motion';

interface SkillsProps {
  isMobile: boolean;
  sectionRef: React.RefObject<HTMLDivElement>;
}

interface SkillTag {
  name: string;
  url: string;
  category: 'language' | 'framework' | 'tool' | 'other';
}

const Skills: React.FC<SkillsProps> = ({ isMobile, sectionRef }) => {
  const skills: SkillTag[] = [
    { name: 'Python',      url: 'https://www.python.org',                   category: 'language' },
    { name: 'JavaScript',  url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', category: 'language' },
    { name: 'TypeScript',  url: 'https://www.typescriptlang.org',            category: 'language' },
    { name: 'SQL',         url: 'https://en.wikipedia.org/wiki/SQL',          category: 'language' },
    { name: 'C',           url: 'https://en.wikipedia.org/wiki/C_(programming_language)', category: 'language' },
    { name: 'HTML',        url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',     category: 'language' },
    { name: 'CSS',         url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',      category: 'language' },
    { name: 'React',       url: 'https://reactjs.org',                         category: 'framework' },
    { name: 'Next.js',     url: 'https://nextjs.org',                          category: 'framework' },
    { name: 'MongoDB',     url: 'https://www.mongodb.com',                     category: 'tool' },
    { name: 'Postgres',    url: 'https://www.postgresql.org',                 category: 'tool' },
    { name: 'Scikit-Learn',url: 'https://scikit-learn.org',                   category: 'framework' },
    { name: 'TensorFlow',  url: 'https://www.tensorflow.org',                 category: 'framework' },
    { name: 'Keras',       url: 'https://keras.io',                           category: 'framework' },
    { name: 'Docker',      url: 'https://www.docker.com',                     category: 'tool' },
    { name: 'AWS',         url: 'https://aws.amazon.com',                     category: 'tool' },
    { name: 'Terraform',   url: 'https://www.terraform.io',                   category: 'tool' },
    { name: 'Kubernetes',  url: 'https://kubernetes.io',                      category: 'tool' },
    { name: 'Lambda',      url: 'https://aws.amazon.com/lambda/',             category: 'tool' },
    { name: 'Bedrock',     url: 'https://aws.amazon.com/bedrock/',            category: 'tool' },
    { name: 'Linux',       url: 'https://www.linux.org',                      category: 'tool' },
    { name: 'Grafana',     url: 'https://grafana.com',                        category: 'tool' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const categories = {
    language: 'Programming Languages',
    framework: 'Libraries & Frameworks',
    tool: 'Tools & Technologies',
    other: 'Other Skills'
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
          Skills
        </Typography>

        {(Object.keys(categories) as Array<keyof typeof categories>).map(category => {
          const categorySkills = skills.filter(skill => skill.category === category);
          if (categorySkills.length === 0) return null;

          return (
            <Box key={category} mb={4} p={2}>
              <Typography variant="subtitle1" mb={2}>
                {categories[category]}
              </Typography>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {categorySkills.map(skill => (
                    <motion.div key={skill.name} variants={itemVariants}>
                    <Chip
                      component="a"
                      href={skill.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      label={skill.name}
                      clickable
                      sx={{
                      m: 0.5,
                      fontWeight: 'medium',
                      color: 'white',
                      backgroundColor: 'primary.main',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      borderRadius: 0,
                      '&:hover': {
                        backgroundColor: 'primary.dark',
                        transform: 'translateY(-3px) scale(1.05)',
                        boxShadow: 2
                      }
                      }}
                    />
                    </motion.div>
                ))}
              </Box>
            </Box>
          );
        })}
      </motion.div>
    </Box>
  );
};

export default Skills;