"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Box, Container, Link, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import TransitionLink from "@/components/transition/transition-link";
import type { Post } from "@/lib/posts";
import {
  EASE,
  Figure,
  PhotoRow,
  ReadingProgress,
  RiseText,
} from "./motion-bits";

/**
 * A single blog post. Motion is limited to the hero on load and the curtain
 * transition; the article itself stays still while it is being read.
 */

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const textOf = (node: React.ReactNode): string =>
  typeof node === "string"
    ? node
    : Array.isArray(node)
      ? node.map(textOf).join("")
      : React.isValidElement<{ children?: React.ReactNode }>(node)
        ? textOf(node.props.children)
        : "";

const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

/** Markdown renderers styled to match the rest of the site. */
const makeComponents = (post: Post): Components => ({
  h2: ({ children }) => (
    <Typography
      variant="h6"
      component="h2"
      id={slugify(textOf(children))}
      sx={{
        mt: { xs: 7, md: 9 },
        mb: 2.5,
        scrollMarginTop: 80,
        fontSize: { xs: "1.6rem", md: "2rem" },
        lineHeight: 1.15,
        "&::before": {
          content: '""',
          display: "block",
          width: 48,
          height: 4,
          bgcolor: "primary.main",
          mb: 2,
        },
      }}
    >
      {children}
    </Typography>
  ),
  h3: ({ children }) => (
    <Typography
      component="h3"
      id={slugify(textOf(children))}
      sx={{
        fontWeight: 700,
        fontSize: "1.2rem",
        mt: 5,
        mb: 1.5,
        scrollMarginTop: 80,
      }}
    >
      {children}
    </Typography>
  ),
  p: ({ node, children }) => {
    // A paragraph holding only an image becomes a figure.
    const only = node?.children.length === 1 ? node.children[0] : null;
    if (only && only.type === "element" && only.tagName === "img") {
      return <>{children}</>;
    }
    return (
      <Typography
        component="p"
        sx={{
          fontSize: { xs: "1.05rem", md: "1.15rem" },
          lineHeight: 1.7,
          mb: 2.5,
        }}
      >
        {children}
      </Typography>
    );
  },
  img: ({ src, alt, title }) => {
    const s = String(src ?? "");
    return (
      <Figure
        src={s}
        alt={alt ?? ""}
        caption={title ?? undefined}
        size={post.images[s]}
      />
    );
  },
  a: ({ href, children }) => (
    <Link
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      sx={{ fontWeight: 500 }}
    >
      {children}
    </Link>
  ),
  ul: ({ children }) => (
    <Box component="ul" sx={{ pl: 3, mb: 3, "& li": { mb: 1 } }}>
      {children}
    </Box>
  ),
  ol: ({ children }) => (
    <Box component="ol" sx={{ pl: 3, mb: 3, "& li": { mb: 1 } }}>
      {children}
    </Box>
  ),
  li: ({ children }) => (
    <Typography
      component="li"
      sx={{ fontSize: { xs: "1.02rem", md: "1.1rem" }, lineHeight: 1.65 }}
    >
      {children}
    </Typography>
  ),
  blockquote: ({ children }) => (
    <Box
      component="blockquote"
      sx={{
        m: 0,
        my: { xs: 5, md: 6 },
        pl: { xs: 2.5, md: 3.5 },
        borderLeft: "4px solid #002fa7",
        "& p": {
          fontSize: { xs: "1.35rem", md: "1.65rem" },
          fontWeight: 600,
          lineHeight: 1.3,
          letterSpacing: "-0.02em",
          color: "primary.main",
          mb: 0,
        },
      }}
    >
      {children}
    </Box>
  ),
  table: ({ children }) => (
    <Box sx={{ overflowX: "auto", my: 4 }}>
      <Box
        component="table"
        sx={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "0.95rem",
          "& th": {
            textAlign: "left",
            fontWeight: 700,
            borderBottom: "2px solid #002fa7",
            py: 1.25,
            pr: 2,
          },
          "& td": {
            borderBottom: "1px solid",
            borderColor: "divider",
            py: 1.25,
            pr: 2,
            verticalAlign: "top",
            lineHeight: 1.5,
          },
        }}
      >
        {children}
      </Box>
    </Box>
  ),
  code: ({ className, children }) =>
    className === "language-gallery" ? (
      <PhotoRow
        images={post.images}
        items={String(children)
          .trim()
          .split("\n")
          .map((line) => {
            const [src, ...rest] = line.split("|");
            return { src: src.trim(), caption: rest.join("|").trim() };
          })
          .filter((i) => i.src)}
      />
    ) : (
      <Box
        component="code"
        sx={
          className
            ? {
                display: "block",
                whiteSpace: "pre",
                fontFamily: mono,
                fontSize: "0.88rem",
                lineHeight: 1.6,
              }
            : {
                fontFamily: mono,
                fontSize: "0.9em",
                bgcolor: "rgba(0,47,167,0.07)",
                px: 0.6,
                py: 0.2,
              }
        }
      >
        {children}
      </Box>
    ),
  pre: ({ node, children }) => {
    // Galleries render outside the dark code box.
    const code = node?.children[0];
    const cls =
      code && code.type === "element" ? code.properties?.className : undefined;
    if (Array.isArray(cls) && cls.includes("language-gallery"))
      return <>{children}</>;
    return (
      <Box
        component="pre"
        sx={{
          bgcolor: "#14161f",
          color: "#e8ebf5",
          p: { xs: 2, md: 3 },
          my: 4,
          overflowX: "auto",
          borderLeft: "4px solid #002fa7",
        }}
      >
        {children}
      </Box>
    );
  },
  hr: () => (
    <Box
      component="hr"
      sx={{ border: 0, height: 4, width: 48, bgcolor: "primary.main", my: 8 }}
    />
  ),
});

/**
 * The fixed header: white text over the hero and cover, then a solid bar once
 * the article reaches it. It keeps its own scroll state so that the change
 * re-renders these few links and nothing else on the page.
 */
const PostHeader: React.FC<{
  articleRef: React.RefObject<HTMLElement | null>;
}> = ({ articleRef }) => {
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", () => {
    const top = articleRef.current?.getBoundingClientRect().top ?? Infinity;
    setSolid(top <= 64);
  });

  return (
    <Box
      component="header"
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        height: 64,
        px: { xs: 2, md: 5 },
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: solid ? "text.primary" : "#fff",
        bgcolor: solid ? "rgba(255,255,255,0.94)" : "transparent",
        backdropFilter: solid ? "blur(8px)" : "none",
        borderBottom: "1px solid",
        borderColor: solid ? "divider" : "transparent",
        transition: "background-color 0.3s, color 0.3s, border-color 0.3s",
      }}
    >
      <Link
        component={TransitionLink}
        href="/"
        underline="none"
        sx={{
          color: "inherit",
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          fontWeight: 600,
        }}
      >
        <ArrowBackIcon fontSize="small" /> Matt Peniket
      </Link>
      <Link
        component={TransitionLink}
        href="/blog"
        word="Blog"
        kicker="All posts"
        underline="none"
        sx={{ color: "inherit", fontWeight: 600 }}
      >
        blog
      </Link>
    </Box>
  );
};

const PostView: React.FC<{ post: Post }> = ({ post }) => {
  const articleRef = useRef<HTMLElement>(null);
  const components = useMemo(() => makeComponents(post), [post]);

  return (
    <Box
      sx={{
        bgcolor: "background.default",
        minHeight: "100vh",
        // Full-width photo rows are 100vw, which includes the scrollbar; clip
        // the sliver so the page never scrolls sideways.
        overflowX: "clip",
      }}
    >
      <ReadingProgress />

      <PostHeader articleRef={articleRef} />

      {/* Hero: blue panel that matches the curtain, so the transition lands on it. */}
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "#fff",
          pt: { xs: 14, md: 18 },
          pb: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 3, md: 6 } }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
          >
            <Typography
              sx={{
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                fontSize: "0.85rem",
                mb: 3,
              }}
            >
              {[post.location, formatDate(post.date)]
                .filter(Boolean)
                .join(" · ")}
            </Typography>
          </motion.div>
          <Typography
            component="h1"
            sx={{
              fontWeight: 700,
              letterSpacing: "-0.045em",
              lineHeight: 0.95,
              fontSize: "clamp(2.6rem, 7vw, 6.5rem)",
              maxWidth: "14ch",
              mb: 4,
            }}
          >
            <RiseText text={post.title} delay={0.55} />
          </Typography>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
          >
            <Typography
              sx={{
                fontSize: { xs: "1.15rem", md: "1.4rem" },
                lineHeight: 1.45,
                maxWidth: "46ch",
                opacity: 0.85,
              }}
            >
              {post.dek}
            </Typography>
            <Typography sx={{ mt: 3, opacity: 0.65, fontSize: "0.95rem" }}>
              {post.readingMinutes} min read
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {post.cover && (
        <Box
          sx={{
            position: "relative",
            height: "min(72vh, 720px)",
            bgcolor: "primary.main",
          }}
        >
          <Image
            src={post.cover}
            alt={post.coverAlt ?? ""}
            fill
            priority
            quality={90}
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </Box>
      )}

      <Container
        component="article"
        ref={articleRef}
        sx={{
          maxWidth: "720px !important",
          px: { xs: 3, md: 4 },
          py: { xs: 6, md: 10 },
        }}
      >
        {/* skipHtml hides <!-- draft notes --> left in the markdown. */}
        <ReactMarkdown
          skipHtml
          remarkPlugins={[remarkGfm]}
          components={components}
        >
          {post.content}
        </ReactMarkdown>

        <Box
          sx={{ mt: 12, pt: 4, borderTop: "1px solid", borderColor: "divider" }}
        >
          <Link
            component={TransitionLink}
            href="/"
            sx={{ fontWeight: 600, fontSize: "1.1rem" }}
          >
            ← Back to mattpeniket.com
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default PostView;
