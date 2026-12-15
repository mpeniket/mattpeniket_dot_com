import React from "react";
import { Box, Typography } from "@mui/material";

/** A titled page section */
const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({
  id,
  title,
  children,
}) => (
  <Box
    component="section"
    id={id}
    sx={{
      pt: { xs: 3, md: 6 },
      pb: { xs: 3, md: 12 }, // extra bottom space sits the centred content slightly high
      scrollMarginTop: { xs: 56, md: 64 },
      // Desktop: each section fills the screen below the header, content centred
      minHeight: { md: "calc(100vh - 64px)" },
      display: "flex",
      flexDirection: "column",
      justifyContent: { md: "center" },
    }}
  >
    {/* Pinned under the header while its section is on screen. */}
    <Typography
      variant="h6"
      component="h2"
      sx={{
        position: "sticky",
        top: { xs: 56, md: 64 },
        zIndex: 1,
        bgcolor: "background.default",
        py: 2,
        mb: 2,
      }}
    >
      {title}
    </Typography>
    {children}
  </Box>
);

export default Section;
