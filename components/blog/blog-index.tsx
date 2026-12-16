"use client";

import React from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Box, Container, Link, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import TransitionLink from "@/components/transition/transition-link";
import type { PostMeta } from "@/lib/posts";
import { EASE, RiseText } from "./motion-bits";

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/** A band of outlined words that drifts slowly sideways at a constant pace. */
const Marquee: React.FC<{ words: string[] }> = ({ words }) => {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  // Content is repeated twice, so wrapping at -50% loops seamlessly.
  const x = useTransform(base, (v) => `${v % 50}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    base.set(base.get() - 0.8 * (delta / 1000));
  });

  const row = words.join(" · ") + " · ";
  return (
    <Box
      sx={{
        overflow: "hidden",
        py: { xs: 2, md: 3 },
        borderBlock: "1px solid rgba(255,255,255,0.25)",
      }}
    >
      <motion.div
        style={{
          x,
          display: "flex",
          whiteSpace: "nowrap",
          width: "max-content",
        }}
      >
        {[0, 1].map((k) => (
          <Typography
            key={k}
            component="span"
            aria-hidden={k === 1}
            sx={{
              fontWeight: 700,
              letterSpacing: "-0.04em",
              fontSize: "clamp(2.5rem, 7vw, 6rem)",
              lineHeight: 1,
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(255,255,255,0.85)",
              pr: "0.3em",
            }}
          >
            {row}
          </Typography>
        ))}
      </motion.div>
    </Box>
  );
};

const PostRow: React.FC<{ post: PostMeta; index: number }> = ({
  post,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease: EASE, delay: 0.1 * index }}
    >
      <Link
        component={TransitionLink}
        href={`/blog/${post.slug}`}
        word={post.title.split(" ").slice(-2).join(" ")}
        kicker={post.location ?? "Blog"}
        underline="none"
        sx={{
          color: "inherit",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" },
          gap: { xs: 3, md: 6 },
          alignItems: "end",
          py: { xs: 5, md: 8 },
          borderBottom: "1px solid",
          borderColor: "divider",
          "& .cover-img": {
            transition: "transform 1.2s cubic-bezier(0.22,1,0.36,1)",
          },
          "&:hover .cover-img": { transform: "scale(1.06)" },
          "& .arrow": {
            transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
          },
          "&:hover .arrow": { transform: "translate(6px, -6px)" },
          "&:hover .title": { color: "primary.main" },
        }}
      >
        <Box sx={{ order: { xs: 2, md: 1 } }}>
          <Typography
            sx={{
              color: "text.secondary",
              fontSize: "0.9rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              mb: 2,
            }}
          >
            {String(index + 1).padStart(2, "0")} · {formatDate(post.date)} ·{" "}
            {post.readingMinutes} min
          </Typography>
          <Typography
            className="title"
            component="h2"
            sx={{
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 0.98,
              fontSize: "clamp(2.2rem, 4.8vw, 4.4rem)",
              mb: 2.5,
              transition: "color 0.3s",
            }}
          >
            {post.title}
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: "1.05rem", md: "1.2rem" },
              color: "text.secondary",
              maxWidth: "40ch",
              mb: 3,
            }}
          >
            {post.dek}
          </Typography>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              fontWeight: 600,
              color: "primary.main",
            }}
          >
            Read the post{" "}
            <ArrowOutwardIcon className="arrow" fontSize="small" />
          </Box>
        </Box>
        {post.cover && (
          <Box
            sx={{
              order: { xs: 1, md: 2 },
              position: "relative",
              aspectRatio: "4 / 3",
              overflow: "hidden",
              bgcolor: "#e8ebf5",
            }}
          >
            <Image
              className="cover-img"
              src={post.cover}
              alt={post.coverAlt ?? ""}
              fill
              sizes="(min-width: 900px) 45vw, 100vw"
              quality={90}
              style={{ objectFit: "cover" }}
            />
          </Box>
        )}
      </Link>
    </motion.div>
  );
};

const BlogIndex: React.FC<{ posts: PostMeta[] }> = ({ posts }) => {
  const tags = [...new Set(posts.flatMap((p) => p.tags))];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* Blue hero: the curtain lifts onto the same colour and the same word. */}
      <Box
        component="header"
        sx={{
          bgcolor: "primary.main",
          color: "#fff",
          minHeight: { xs: "88vh", md: "100vh" },
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: { xs: 3, md: 6 },
            height: 72,
          }}
        >
          <Link
            component={TransitionLink}
            href="/"
            underline="none"
            sx={{
              color: "#fff",
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              fontWeight: 600,
            }}
          >
            <ArrowBackIcon fontSize="small" /> Matt Peniket
          </Link>
          <Typography sx={{ opacity: 0.7, fontSize: "0.95rem" }}>
            {posts.length} {posts.length === 1 ? "post" : "posts"}
          </Typography>
        </Box>

        <Box sx={{ px: { xs: 3, md: 6 } }}>
          <Typography
            component="h1"
            sx={{
              fontWeight: 700,
              letterSpacing: "-0.055em",
              lineHeight: 0.85,
              // Matches the curtain's size for "Blog" so the hand-off lines up.
              fontSize: "clamp(3rem, 17vw, 15rem)",
              mb: { xs: 4, md: 6 },
            }}
          >
            <RiseText text="Blog" delay={0.45} />
          </Typography>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
          >
            <Typography
              sx={{
                fontSize: { xs: "1.15rem", md: "1.45rem" },
                maxWidth: "36ch",
                mb: { xs: 5, md: 7 },
              }}
            >
              Writings on software, large language models, and cloud platforms.
            </Typography>
          </motion.div>
        </Box>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.1 }}
        >
          <Marquee words={["re:Invent 2026", ...tags]} />
        </motion.div>
      </Box>

      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 6 }, pb: 12 }}>
        {posts.map((post, i) => (
          <PostRow key={post.slug} post={post} index={i} />
        ))}
      </Container>
    </Box>
  );
};

export default BlogIndex;
