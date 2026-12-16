"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Box } from "@mui/material";

/**
 * Full-screen page transition. A link calls `go(href, ...)`: two curtains
 * (ink then blue) burst out of the click point while a big word rises, the
 * route changes underneath, then the curtains lift away to reveal the new page.
 * Lives in the root layout so it survives the route change.
 */

type Phase = "idle" | "cover" | "hold" | "reveal";

type Transition = {
  href: string;
  word: string;
  kicker: string;
  x: number;
  y: number;
};

type Go = (
  href: string,
  opts: { word?: string; kicker?: string; origin?: { x: number; y: number } },
) => void;

const RouteTransitionContext = createContext<Go | null>(null);

export const useRouteTransition = () => {
  const go = useContext(RouteTransitionContext);
  if (!go) throw new Error("useRouteTransition needs RouteTransitionProvider");
  return go;
};

const EASE = [0.76, 0, 0.24, 1] as const;
const COVER_S = 0.75;

const RouteTransitionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [t, setT] = useState<Transition | null>(null);
  const fallback = useRef<ReturnType<typeof setTimeout>>();

  const go = useCallback<Go>(
    (href, { word = "", kicker = "", origin }) => {
      if (phase !== "idle") return;
      if (reduceMotion || href === pathname) {
        router.push(href);
        return;
      }
      router.prefetch(href);
      setT({
        href,
        word,
        kicker,
        x: origin?.x ?? window.innerWidth / 2,
        y: origin?.y ?? window.innerHeight / 2,
      });
      setPhase("cover");
    },
    [phase, pathname, reduceMotion, router],
  );

  // Once covered, swap the route underneath.
  const onCovered = () => {
    if (phase !== "cover" || !t) return;
    setPhase("hold");
    window.scrollTo(0, 0);
    router.push(t.href);
    // Never leave the screen covered if navigation stalls.
    fallback.current = setTimeout(() => setPhase("reveal"), 4000);
  };

  useEffect(() => {
    if (phase === "hold" && t && pathname === t.href.split("#")[0]) {
      clearTimeout(fallback.current);
      // A beat for the new page to paint before lifting the curtain.
      const id = setTimeout(() => setPhase("reveal"), 120);
      return () => clearTimeout(id);
    }
  }, [pathname, phase, t]);

  const onRevealed = () => {
    if (phase !== "reveal") return;
    setPhase("idle");
    setT(null);
  };

  const covering = phase === "cover" || phase === "hold";
  const at = t ? `${t.x}px ${t.y}px` : "50% 50%";

  return (
    <RouteTransitionContext.Provider value={go}>
      {children}
      {t && phase !== "idle" && (
        <Box
          aria-hidden
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            pointerEvents: "all",
            overflow: "hidden",
          }}
        >
          {/* Ink curtain leads; blue follows a beat later. */}
          <motion.div
            style={{ position: "absolute", inset: 0, background: "#14161f" }}
            initial={{ clipPath: `circle(0px at ${at})`, y: "0%" }}
            animate={
              covering
                ? { clipPath: `circle(150vmax at ${at})`, y: "0%" }
                : { clipPath: `circle(150vmax at ${at})`, y: "-100%" }
            }
            transition={
              covering
                ? { duration: COVER_S, ease: EASE }
                : { duration: 0.8, ease: EASE, delay: 0.12 }
            }
          />
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              background: "#002fa7",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "clamp(24px, 5vw, 72px)",
              color: "#fff",
            }}
            initial={{ clipPath: `circle(0px at ${at})`, y: "0%" }}
            animate={
              covering
                ? { clipPath: `circle(150vmax at ${at})`, y: "0%" }
                : { clipPath: `circle(150vmax at ${at})`, y: "-100%" }
            }
            transition={
              covering
                ? { duration: COVER_S, ease: EASE, delay: 0.1 }
                : { duration: 0.8, ease: EASE }
            }
            onAnimationComplete={covering ? onCovered : onRevealed}
          >
            {t.word && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={
                    covering ? { opacity: 0.75, y: 0 } : { opacity: 0, y: -16 }
                  }
                  transition={{ duration: 0.4, delay: covering ? 0.45 : 0 }}
                  style={{
                    fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    marginBottom: "1.5vw",
                  }}
                >
                  {t.kicker}
                </motion.div>
                <Box
                  sx={{
                    display: "flex",
                    overflow: "hidden",
                    fontWeight: 700,
                    letterSpacing: "-0.055em",
                    lineHeight: 0.85,
                    // Sized so the whole word fits on one line.
                    fontSize: `clamp(3rem, ${Math.min(17, 160 / t.word.length).toFixed(2)}vw, 15rem)`,
                    pb: "0.06em",
                  }}
                >
                  {[...t.word].map((ch, i) => (
                    <motion.span
                      key={`${ch}-${i}`}
                      style={{ display: "inline-block", whiteSpace: "pre" }}
                      initial={{ y: "110%" }}
                      animate={covering ? { y: "0%" } : { y: "-110%" }}
                      transition={{
                        duration: 0.6,
                        ease: EASE,
                        delay: covering ? 0.35 + i * 0.035 : i * 0.02,
                      }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </Box>
              </>
            )}
          </motion.div>
        </Box>
      )}
    </RouteTransitionContext.Provider>
  );
};

export default RouteTransitionProvider;
