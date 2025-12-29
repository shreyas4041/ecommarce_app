import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        height: 48,
        backgroundColor: "#6A1B9A",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <Typography variant="body2">
        © 2025 E-Shop. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
