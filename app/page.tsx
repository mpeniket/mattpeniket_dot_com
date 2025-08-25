"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Box,
  Typography,
  Button,
  Container,
  AppBar,
  Toolbar,
  useMediaQuery,
  Theme,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Link,
  LinearProgress,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Education from "@/components/education";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Publications from "@/components/publications";
import Skills from "@/components/skills";
import Certifications from "@/components/certifications";
import MailIcon from "@mui/icons-material/Mail";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
// @ts-ignore
import profilePic from "@/public/matt_peniket_v2.jpeg";

const sections = [
  "education",
  "skills",
  "projects",
  "experience",
  "certifications",
  "publications",
] as const;

const contactItems = [
  {
    icon: <MailIcon />,
    text: "mattpeniket at gmail dot com",
  },
  {
    icon: <GitHubIcon />,
    text: "mpeniket",
    href: "https://github.com/mpeniket",
  },
  {
    icon: <LinkedInIcon />,
    text: "matt-peniket-6a051318a",
    href: "https://www.linkedin.com/in/matt-peniket-6a051318a/",
  },
];

type Section = (typeof sections)[number];

interface ButtonColors {
  color: string;
  backgroundColor?: string;
}

const ProfilePage: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<Section>("education");
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const sectionRefs = useRef<Array<React.RefObject<HTMLDivElement>>>(
    sections.map(() => React.createRef<HTMLDivElement>())
  );
  const navbarRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<React.RefObject<HTMLButtonElement>>>(
    sections.map(() => React.createRef<HTMLButtonElement>())
  );

  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("md")
  );

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = window.scrollY / totalHeight;
      setScrollProgress(progress);

      const currentScrollPosition = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sectionRefs.current[i].current;
        if (section && section.offsetTop <= currentScrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    const element = sectionRefs.current[index].current;
    if (element) {
      let yOffset = -75;

      if (sections[index] === "projects") {
        yOffset = -200;
      }

      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    if (isMobile) {
      setDrawerOpen(false);
    }
  };

  const getButtonColor = (index: number): ButtonColors => {
    if (activeSection !== sections[index]) {
      return {
        color: "primary.main",
      };
    } else {
      return {
        color: "primary.main",
        backgroundColor: "white",
      };
    }
  };

  const renderNavigation = () => (
    <Box
      sx={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        width: "100%",
      }}
    >
      {sections.map((section, index) => (
        <Button
          key={section}
          ref={buttonRefs.current[index]}
          sx={{
            textTransform: "lowercase",
            zIndex: 1,
            flex: isMobile ? "none" : 1,
            color: isMobile ? "primary.main" : getButtonColor(index),
            "&:hover": {
              color: "white",
              backgroundColor: "primary.main",
            },
            transition: "color 0.3s, background-color 0.3s",
            borderRadius: 0,
          }}
          onClick={() => scrollToSection(index)}
        >
          {section}
        </Button>
      ))}
    </Box>
  );

  const handleMouseEnter = (index: number) => {
    setHoveredItem(index);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  const getItemStyle = (index: number) => ({
    color: hoveredItem === index ? "primary.main" : "inherit",
    transform: hoveredItem === index ? "translateY(-2px)" : "none",
    transition: "color 0.3s, transform 0.3s",
    "&:hover": {
      backgroundColor: "transparent",
    },
  });

  const renderMobileHeader = () => (
    <Box
      sx={{
        position: "relative",
        height: "auto",
        padding: 3,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        bgcolor: "white",
        color: "primary.main",
        borderBottom: 0,
        borderColor: "divider",
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Box
          sx={{
            width: 300,
            height: 200,
            position: "relative",
            // borderRadius: '50%',
            overflow: "hidden",
            mr: 3,
          }}
        >
          <Image
            src={profilePic}
            alt="Matthew Peniket"
            fill
            priority
            sizes="300px"
            style={{ objectFit: "cover" }}
          />
        </Box>
        <Box>
          <Typography variant="h4" color="white" fontWeight={"light"}>
            Matt Peniket
          </Typography>
          {/* <Typography variant="subtitle1" color="rgba(255, 255, 255, 0.7)">
            Subtitle
          </Typography> */}
        </Box>
      </Box>
    </Box>
  );

  const renderMobileNavigation = () => (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "primary.main",
        borderTop: "none",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: "48px" }}>
        <IconButton
          edge="start"
          aria-label="menu"
          onClick={() => setDrawerOpen(true)}
          sx={{
            color: "white",
            borderRadius: 0,
          }}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>
      <LinearProgress
        variant="determinate"
        value={scrollProgress * 100}
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          "& .MuiLinearProgress-bar": {
            backgroundColor: "primary.main",
          },
        }}
      />
    </AppBar>
  );

  return (
    <Box
      display="flex"
      flexDirection={isMobile ? "column" : "row"}
      minHeight="100vh"
    >
      {isMobile ? (
        <>
          {/* Mobile View */}
          {renderMobileNavigation()}
          {renderMobileHeader()}
          <Container>
            <Box py={4}>
              <List>
                {contactItems.map((item, index) => (
                  <ListItem
                    key={index}
                    component={Link}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={handleMouseLeave}
                    sx={getItemStyle(index)}
                  >
                    <ListItemIcon sx={{ color: "inherit", minWidth: "40px" }}>
                      {React.cloneElement(item.icon, {
                        color: hoveredItem === index ? "primary" : "inherit",
                      })}
                    </ListItemIcon>
                    <ListItemText primary={item.text} />
                  </ListItem>
                ))}
              </List>
            </Box>
            <Education
              isMobile={isMobile}
              sectionRef={sectionRefs.current[0]}
            />
            <Skills isMobile={isMobile} sectionRef={sectionRefs.current[1]} />
            <Projects isMobile={isMobile} sectionRef={sectionRefs.current[2]} />
            <Experience
              isMobile={isMobile}
              sectionRef={sectionRefs.current[3]}
            />
            <Certifications
              isMobile={isMobile}
              sectionRef={sectionRefs.current[4]}
            />
            <Publications
              isMobile={isMobile}
              sectionRef={sectionRefs.current[5]}
            />
          </Container>
          <Drawer
            anchor="left"
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
          >
            {renderNavigation()}
          </Drawer>
        </>
      ) : (
        <>
          {/* Desktop View */}
          <Box
            width="50%"
            bgcolor="primary.main"
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            p={4}
            position="fixed"
            height="100vh"
          >
            <Box
              sx={{
                position: "absolute",
                top: (theme) => theme.spacing(3),
                left: (theme) => theme.spacing(4),
              }}
            >
              <Typography variant="h5" color="white">
                Matt Peniket
              </Typography>
            </Box>
            <Box
              position="relative"
              width="60%"
              paddingTop="70%"
              overflow="hidden"
            >
              <Image
                src={profilePic}
                alt="Matthew Peniket"
                fill
                priority
                sizes="35vw"
                style={{ objectFit: "contain" }}
              />
            </Box>
          </Box>
          <Box width="50%" marginLeft="50%" overflow="auto">
            <Box
              position="fixed"
              top={0}
              right={0}
              width="50%"
              bgcolor="background.paper"
              zIndex={1000}
            >
              <AppBar
                position="static"
                color="transparent"
                elevation={0}
                ref={navbarRef}
              >
                <Toolbar
                  sx={{ position: "relative", justifyContent: "space-between" }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: `${scrollProgress * 100}%`,
                      bgcolor: "primary.main",
                      transition: "width 0.1s",
                    }}
                  />
                  {renderNavigation()}
                </Toolbar>
              </AppBar>
            </Box>
            <Container sx={{ pt: "200px" }}>
              <Box
                minHeight="50vh"
                display="flex"
                flexDirection="column"
                justifyContent="center"
              >
                {/* <Typography variant="h5" color="text.secondary" mb={4}>
                  Subtitle
                </Typography> */}
                <List>
                  {contactItems.map((item, index) => (
                    <ListItem
                      key={index}
                      component={Link}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => handleMouseEnter(index)}
                      onMouseLeave={handleMouseLeave}
                      sx={{
                        ...getItemStyle(index),
                        display: "flex",
                        alignItems: "center",
                        textDecoration: "none",
                        "&:hover": {
                          textDecoration: "none",
                        },
                      }}
                    >
                      <ListItemIcon sx={{ color: "inherit", minWidth: "40px" }}>
                        {React.cloneElement(item.icon, {
                          color: hoveredItem === index ? "primary" : "inherit",
                        })}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body1">{item.text}</Typography>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
              <Education
                isMobile={isMobile}
                sectionRef={sectionRefs.current[0]}
              />
              <Skills isMobile={isMobile} sectionRef={sectionRefs.current[1]} />
              <Projects
                isMobile={isMobile}
                sectionRef={sectionRefs.current[2]}
              />
              <Experience
                isMobile={isMobile}
                sectionRef={sectionRefs.current[3]}
              />
              <Certifications
                isMobile={isMobile}
                sectionRef={sectionRefs.current[4]}
              />
              <Publications
                isMobile={isMobile}
                sectionRef={sectionRefs.current[5]}
              />
            </Container>
          </Box>
        </>
      )}
    </Box>
  );
};

export default ProfilePage;
