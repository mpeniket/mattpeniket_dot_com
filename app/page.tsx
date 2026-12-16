"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Box,
  Typography,
  Button,
  Container,
  useMediaQuery,
  Theme,
  Drawer,
  IconButton,
  Link,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import MailIcon from "@mui/icons-material/Mail";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Education from "@/components/education";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Publications from "@/components/publications";
import Skills from "@/components/skills";
import Certifications from "@/components/certifications";
import TransitionLink from "@/components/transition/transition-link";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
// @ts-ignore
import profilePic from "@/public/matt_peniket_v2.jpeg";

const sections = [
  "education",
  "skills",
  "experience",
  "certifications",
  "publications",
  "projects",
] as const;

const contactItems = [
  {
    icon: <MailIcon fontSize="small" />,
    text: "mattpeniket@gmail.com",
    href: "mailto:mattpeniket@gmail.com",
  },
  {
    icon: <GitHubIcon fontSize="small" />,
    text: "mpeniket",
    href: "https://github.com/mpeniket",
  },
  {
    icon: <LinkedInIcon fontSize="small" />,
    text: "LinkedIn",
    href: "https://www.linkedin.com/in/matt-peniket-6a051318a/",
  },
];

const ROLE = "Software / Platform Engineer (AI)";
const STACK = "Terraform, Python, TypeScript, Agents, AWS";

const ContactList: React.FC = () => (
  <Box
    component="ul"
    sx={{ listStyle: "none", p: 0, m: 0, display: "grid", gap: 1.25 }}
  >
    {contactItems.map((item) => {
      const content = (
        <>
          <Box component="span" sx={{ display: "inline-flex", opacity: 0.8 }}>
            {item.icon}
          </Box>
          <span>{item.text}</span>
        </>
      );
      const sx = {
        display: "inline-flex",
        alignItems: "center",
        gap: 1.5,
        color: "#fff",
        fontSize: "1rem",
      };
      return (
        <li key={item.text}>
          {item.href ? (
            <Link
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              underline="hover"
              sx={sx}
            >
              {content}
            </Link>
          ) : (
            <Box component="span" sx={sx}>
              {content}
            </Box>
          )}
        </li>
      );
    })}
  </Box>
);

const BLOG = { href: "/blog", word: "Blog", kicker: "Matt Peniket" };

const ProfilePage: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>(sections[0]);

  const isMobile = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down("md")
  );

  // Active section = the last one whose top is above a third of the way down
  // the screen, or the last section once the page is scrolled to the bottom.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
      const atBottom = window.scrollY >= max - 2;
      setActiveSection(
        atBottom
          ? sections[sections.length - 1]
          : sections.findLast(
              (id) =>
                document.getElementById(id)!.getBoundingClientRect().top <=
                window.innerHeight / 3
            ) ?? sections[0]
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const focusSx = {
    "& > section": {
      opacity: 0,
      pointerEvents: "none",
      transition: "opacity 0.5s ease",
    },
    [`& > #${activeSection}`]: { opacity: 1, pointerEvents: "auto" },
  };

  const renderSections = () => (
    <>
      <Education />
      <Skills />
      <Experience />
      <Certifications />
      <Publications />
      <Projects />
    </>
  );

  const scrolled = scrollProgress > 0.04;

  if (isMobile) {
    return (
      <Box minHeight="100vh">
        <Box
          component="header"
          sx={{
            position: "sticky",
            top: 0,
            zIndex: 1100,
            bgcolor: "primary.main",
            color: "#fff",
            height: 56,
            px: 2,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              opacity: scrolled ? 1 : 0,
              transition: "opacity 0.2s",
            }}
          >
            Matt Peniket
          </Typography>
          <Typography
            component="span"
            sx={{ fontSize: "0.875rem", opacity: 0.8, ml: "auto", mr: 1 }}
          >
            {scrolled ? activeSection : ""}
          </Typography>
          {/* The blog link stays in view on phones; the rest is in the menu. */}
          <Button
            component={TransitionLink}
            {...BLOG}
            endIcon={<ArrowOutwardIcon sx={{ fontSize: "1rem !important" }} />}
            sx={{
              ml: scrolled ? 0 : "auto",
              mr: 0.5,
              px: 1.75,
              minHeight: 36,
              textTransform: "lowercase",
              fontSize: "0.95rem",
              fontWeight: 700,
              color: "primary.main",
              bgcolor: "#fff",
              "&:hover": { bgcolor: "rgba(255,255,255,0.88)" },
            }}
          >
            blog
          </Button>
          <IconButton
            aria-label="Open section menu"
            onClick={() => setDrawerOpen(true)}
            sx={{ color: "#fff" }}
          >
            <MenuIcon />
          </IconButton>
        </Box>

        <Box
          sx={{ bgcolor: "primary.main", color: "#fff", px: 3, pt: 2, pb: 4 }}
        >
          <Typography
            component="h1"
            sx={{
              fontSize: "clamp(1.875rem, 8vw, 2.375rem)",
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: "-0.04em",
              mb: 2,
            }}
          >
            Matt
            <br />
            Peniket
          </Typography>
          <Typography sx={{ fontSize: "1.05rem", fontWeight: 500 }}>
            {ROLE}
          </Typography>
          <Typography sx={{ opacity: 0.75, mb: 3 }}>{STACK}</Typography>
          <Box
            sx={{
              position: "relative",
              width: "100%",
              aspectRatio: "4 / 3",
              mb: 3,
            }}
          >
            <Image
              src={profilePic}
              alt="Matt Peniket standing among pine trees"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "50% 60%" }}
            />
          </Box>
          <ContactList />
        </Box>

        <Container sx={{ px: 3, ...focusSx }}>{renderSections()}</Container>

        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{
            sx: { width: "78vw", bgcolor: "primary.main", color: "#fff" },
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
            <IconButton
              aria-label="Close section menu"
              onClick={() => setDrawerOpen(false)}
              sx={{ color: "#fff" }}
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box component="nav" sx={{ display: "grid", px: 3 }}>
            {sections.map((section) => {
              const active = activeSection === section;
              return (
                <Button
                  key={section}
                  href={`#${section}`}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={active ? "true" : undefined}
                  sx={{
                    justifyContent: "flex-start",
                    color: "#fff",
                    textTransform: "lowercase",
                    fontSize: "1.75rem",
                    fontWeight: active ? 700 : 400,
                    opacity: active ? 1 : 0.7,
                    px: 0,
                    py: 1,
                  }}
                >
                  {section}
                </Button>
              );
            })}
            <Button
              component={TransitionLink}
              {...BLOG}
              onClick={() => setDrawerOpen(false)}
              endIcon={<ArrowOutwardIcon />}
              sx={{
                justifyContent: "flex-start",
                color: "#fff",
                textTransform: "lowercase",
                fontSize: "1.75rem",
                fontWeight: 700,
                px: 0,
                py: 1,
                mt: 2,
                borderTop: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              blog
            </Button>
          </Box>
        </Drawer>
      </Box>
    );
  }

  return (
    <Box display="flex" minHeight="100vh">
      <Box
        component="aside"
        sx={{
          position: "fixed",
          top: 0,
          bottom: 0,
          left: 0,
          width: "45%",
          bgcolor: "primary.main",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          p: { md: 5, lg: 7 },
          overflow: "hidden",
        }}
      >
        <Box>
          <Typography
            component="h1"
            sx={{
              fontSize: "clamp(2rem, 3vw, 2.875rem)",
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.045em",
              mb: 3,
            }}
          >
            Matt
            <br />
            Peniket
          </Typography>
          <Typography sx={{ fontSize: "1.25rem", fontWeight: 500 }}>
            {ROLE}
          </Typography>
          <Typography sx={{ fontSize: "1.05rem", opacity: 0.75 }}>
            {STACK}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "flex-end",
            gap: 4,
            justifyContent: "space-between",
          }}
        >
          <ContactList />
          <Box
            sx={{
              position: "relative",
              width: "42%",
              maxWidth: 320,
              aspectRatio: "3 / 4",
              flexShrink: 0,
            }}
          >
            <Image
              src={profilePic}
              alt="Matt Peniket standing among pine trees"
              fill
              priority
              sizes="20vw"
              style={{ objectFit: "cover", objectPosition: "48% 50%" }}
            />
          </Box>
        </Box>
      </Box>

      <Box sx={{ width: "55%", ml: "45%" }}>
        <Box
          component="nav"
          sx={{
            position: "fixed",
            top: 0,
            right: 0,
            width: "55%",
            zIndex: 1000,
            height: 64,
            boxSizing: "border-box",
            bgcolor: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid",
            borderColor: "divider",
            display: "flex",
            px: 3,
          }}
        >
          {sections.map((section) => {
            const active = activeSection === section;
            return (
              <Button
                key={section}
                href={`#${section}`}
                aria-current={active ? "true" : undefined}
                sx={{
                  flex: 1,
                  minWidth: 0,
                  textTransform: "lowercase",
                  fontSize: "0.95rem",
                  color: active ? "primary.main" : "text.secondary",
                  fontWeight: active ? 700 : 500,
                  // Underline sits directly under the section being read.
                  boxShadow: active ? "inset 0 -3px 0 currentColor" : "none",
                  transition: "box-shadow 0.3s, color 0.3s",
                  "&:hover": { color: "primary.main", bgcolor: "transparent" },
                }}
              >
                {section}
              </Button>
            );
          })}
          <Button
            component={TransitionLink}
            {...BLOG}
            endIcon={<ArrowOutwardIcon sx={{ fontSize: "1rem !important" }} />}
            sx={{
              flex: 1,
              minWidth: 0,
              my: 1.25,
              ml: 1,
              textTransform: "lowercase",
              fontSize: "0.95rem",
              fontWeight: 700,
              color: "#fff",
              bgcolor: "primary.main",
              "&:hover": { bgcolor: "primary.dark" },
            }}
          >
            blog
          </Button>
        </Box>

        <Container maxWidth="md" sx={{ px: { md: 6, lg: 8 }, pt: 8, ...focusSx }}>
          {renderSections()}
        </Container>
      </Box>
    </Box>
  );
};

export default ProfilePage;
