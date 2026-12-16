"use client";

import React from "react";
import Link from "next/link";
import { useRouteTransition } from "./route-transition";

type Props = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href: string;
  /** The big word shown on the curtain. Leave out for a plain curtain. */
  word?: string;
  kicker?: string;
};

/** A Next link that plays the full-screen curtain on a plain left click. */
const TransitionLink = React.forwardRef<HTMLAnchorElement, Props>(
  ({ href, word, kicker, onClick, ...rest }, ref) => {
    const go = useRouteTransition();
    return (
      <Link
        ref={ref}
        href={href}
        onClick={(e) => {
          onClick?.(e);
          // Leave new-tab and modified clicks to the browser.
          if (
            e.defaultPrevented ||
            e.button !== 0 ||
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey
          )
            return;
          e.preventDefault();
          go(href, { word, kicker, origin: { x: e.clientX, y: e.clientY } });
        }}
        {...rest}
      />
    );
  },
);
TransitionLink.displayName = "TransitionLink";

export default TransitionLink;
