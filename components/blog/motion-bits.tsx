"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Box, Typography } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import type { ImageSize } from "@/lib/posts";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Words that rise one after another out of a mask. */
export const RiseText: React.FC<{
  text: string;
  delay?: number;
  stagger?: number;
}> = ({ text, delay = 0, stagger = 0.045 }) => (
  <>
    {text.split(" ").map((word, i) => (
      <Box
        component="span"
        key={`${word}-${i}`}
        sx={{
          display: "inline-block",
          overflow: "hidden",
          verticalAlign: "top",
          pb: "0.08em",
          mb: "-0.08em",
        }}
      >
        <motion.span
          style={{ display: "inline-block", whiteSpace: "pre" }}
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
        >
          {word}{" "}
        </motion.span>
      </Box>
    ))}
  </>
);

/** Thin bar pinned to the top of the screen that fills as you read */
export const ReadingProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: "#002fa7",
        transformOrigin: "0% 50%",
        scaleX,
        zIndex: 1200,
      }}
    />
  );
};

/** A still photo with an optional caption.  */
export const Figure: React.FC<{
  src: string;
  alt: string;
  size?: ImageSize;
  caption?: string;
}> = ({ src, alt, size, caption }) => {
  const { width, height } = size ?? { width: 1600, height: 1200 };
  return (
    <Box component="figure" sx={{ m: 0, my: { xs: 5, md: 7 } }}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        quality={90}
        sizes="(min-width: 800px) 720px, 100vw"
        style={{ width: "100%", height: "auto", display: "block" }}
      />
      {caption && (
        <Typography
          component="figcaption"
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1.5, pl: 1.5, borderLeft: "2px solid #002fa7" }}
        >
          {caption}
        </Typography>
      )}
    </Box>
  );
};

const drift = keyframes`
  from { transform: translateX(clamp(0px, calc((100% - 100vw) * 0.1), 80px)); }
  to { transform: translateX(min(0px, calc(100vw - 100%))); }
`;

/** Splits photos into two runs of roughly equal total width, keeping order. */
const splitInTwo = <T,>(items: T[], widthOf: (item: T) => number): T[][] => {
  if (items.length < 4) return [items];
  const total = items.reduce((sum, item) => sum + widthOf(item), 0);
  let best = 1;
  let bestGap = Infinity;
  let run = 0;
  for (let i = 0; i < items.length - 1; i++) {
    run += widthOf(items[i]);
    const gap = Math.abs(total - 2 * run);
    if (gap < bestGap) {
      bestGap = gap;
      best = i + 1;
    }
  }
  return [items.slice(0, best), items.slice(best)];
};

/**
 * A full-width row of photos that drifts sideways as you scroll down past it,
 * so the whole row crosses the screen. The drift is its only motion and the
 * row itself cannot be scrolled or swiped. Written in markdown as a ```gallery
 * block, one "/src.jpg | description" per line; the description is the alt
 * text and is not shown.
 *
 * On phones the photos sit in two shorter lines. One long line would have to
 * travel about twice as fast as the page to cross a narrow screen; two lines
 * move at under half the page's speed.
 *
 * Where the browser supports scroll-driven CSS animations the drift runs
 * there, in step with the scroll itself, and overrides the inline transform.
 * Elsewhere framer-motion drives it from scroll events, which on phones
 * arrive a little after the page moves.
 * With reduced motion the photos wrap onto several still lines instead.
 */
export const PhotoRow: React.FC<{
  items: { src: string; caption: string }[];
  images: Record<string, ImageSize>;
}> = ({ items, images }) => {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [overflow, setOverflow] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!ref.current || !track.current) return;
      setOverflow(
        Math.max(0, track.current.scrollWidth - ref.current.clientWidth),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (ref.current) ro.observe(ref.current);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, []);

  // Photos past the edge of the screen are clipped, so the browser's own lazy
  // loading would fetch each one only as it slides into view and it would pop
  // in late. Fetch the whole row shortly before it arrives instead.
  const near = useInView(ref, { once: true, margin: "800px 0px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(
    scrollYProgress,
    [0.1, 0.9],
    reduce ? [0, 0] : [Math.min(80, overflow * 0.1), -overflow],
  );

  const ratio = (src: string) => {
    const size = images[src] ?? { width: 1200, height: 1600 };
    return size.width / size.height;
  };
  const lines = splitInTwo(items, (item) => ratio(item.src));

  return (
    <Box
      ref={ref}
      component="section"
      aria-label="Photos"
      sx={{
        "--photo-h": { xs: "200px", md: "420px" },
        "--photo-gap": { xs: "10px", md: "20px" },
        // Break out of the text column to the full viewport width.
        width: "100vw",
        position: "relative",
        left: "50%",
        ml: "-50vw",
        my: { xs: 6, md: 9 },
        overflow: "clip",
        py: 1,
      }}
    >
      <Box
        component={motion.div}
        ref={track}
        style={{ x }}
        sx={{
          display: "flex",
          gap: "var(--photo-gap)",
          px: { xs: 2, md: 6 },
          ...(reduce
            ? { flexWrap: "wrap", justifyContent: "center", width: "100%" }
            : {
                flexDirection: { xs: "column", md: "row" },
                width: "max-content",
                minWidth: "100%",
                "@media (prefers-reduced-motion: no-preference)": {
                  "@supports (animation-timeline: view())": {
                    animation: `${drift} linear both`,
                    animationTimeline: "view()",
                    animationRange: "cover 10% cover 90%",
                  },
                },
              }),
        }}
      >
        {lines.map((line, i) => (
          <Box
            key={i}
            sx={{
              // One line on wide screens: the wrapper disappears and every
              // photo sits directly in the row.
              display: reduce ? "contents" : { xs: "flex", md: "contents" },
              gap: "var(--photo-gap)",
            }}
          >
            {line.map((item) => (
              <Box
                component="figure"
                key={item.src}
                sx={{
                  m: 0,
                  position: "relative",
                  overflow: "hidden",
                  height: "var(--photo-h)",
                  // Lines stretch to the same length on phones.
                  flex: reduce
                    ? "0 0 auto"
                    : { xs: "1 0 auto", md: "0 0 auto" },
                  width: `calc(var(--photo-h) * ${ratio(item.src).toFixed(4)})`,
                }}
              >
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  loading={near ? "eager" : "lazy"}
                  quality={90}
                  sizes="(min-width: 900px) 560px, 400px"
                  style={{ objectFit: "cover" }}
                />
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
};
