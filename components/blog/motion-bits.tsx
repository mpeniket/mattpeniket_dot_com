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

/**
 * A full-width row of photos that drifts sideways as you scroll down past it,
 * so the whole row crosses the screen. The drift is its only motion and the
 * row itself cannot be scrolled or swiped. Written in markdown as a ```gallery
 * block, one "/src.jpg | description" per line; the description is the alt
 * text and is not shown. With reduced motion the photos
 * wrap onto several still lines instead.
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

  return (
    <Box
      ref={ref}
      component="section"
      aria-label="Photos"
      sx={{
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
      <motion.div
        ref={track}
        style={{
          x,
          display: "flex",
          flexWrap: reduce ? "wrap" : "nowrap",
          justifyContent: reduce ? "center" : "flex-start",
          gap: 20,
          width: reduce ? "100%" : "max-content",
          paddingInline: 48,
        }}
      >
        {items.map((item) => {
          const size = images[item.src] ?? { width: 1200, height: 1600 };
          return (
            <figure key={item.src} style={{ margin: 0, flexShrink: 0 }}>
              <Box
                sx={{
                  height: { xs: 300, md: 420 },
                  aspectRatio: `${size.width} / ${size.height}`,
                  position: "relative",
                  overflow: "hidden",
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
            </figure>
          );
        })}
      </motion.div>
    </Box>
  );
};
