import { Box, Typography, Button, Container, IconButton } from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const Coffee1 = new URL("../assets/Coffee 1.jpg", import.meta.url).href;
const Coffee2 = new URL("../assets/Coffee 2.webp", import.meta.url).href;
const Coffee3 = new URL("../assets/Coffee 3.jpg", import.meta.url).href;
const Coffee4 = new URL("../assets/Coffee 4.jpg", import.meta.url).href;
const Coffee5 = new URL("../assets/Coffee 4.webp", import.meta.url).href;
const Coffee6 = new URL("../assets/Coffee 5.webp", import.meta.url).href;
const Coffee7 = new URL("../assets/Coffee 6.webp", import.meta.url).href;
const Coffee8 = new URL("../assets/Coffee 7.webp", import.meta.url).href;
const Coffee9 = new URL("../assets/Coffee 8.webp", import.meta.url).href;
const Coffee10 = new URL("../assets/Coffee.jpg", import.meta.url).href;
const Coffee11 = new URL("../assets/Coffee.png", import.meta.url).href;

const images = [
  Coffee1,
  Coffee2,
  Coffee3,
  Coffee4,
  Coffee5,
  Coffee6,
  Coffee7,
  Coffee8,
  Coffee9,
  Coffee10,
  Coffee11,
];

const Landing = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        <Box
          sx={{
            position: "relative",
            height: { xs: "300px", sm: "380px", md: "480px", lg: "550px" },
          }}
        >
          {images.map((img, i) => (
            <Box
              key={i}
              sx={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${img})`,
                backgroundSize: "contain",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundColor: "#c2c2c2ff",
                opacity: i === index ? 1 : 0,
                transition: "opacity 0.8s ease-in-out",
                willChange: "opacity",
              }}
            />
          ))}

          <IconButton
            onClick={prevSlide}
            sx={{
              position: "absolute",
              top: "50%",
              left: 16,
              transform: "translateY(-50%)",
              backgroundColor: "rgba(0,0,0,0.4)",
              color: "#fff",
              "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" },
            }}
          >
            <ArrowBackIosNewIcon />
          </IconButton>

          <IconButton
            onClick={nextSlide}
            sx={{
              position: "absolute",
              top: "50%",
              right: 16,
              transform: "translateY(-50%)",
              backgroundColor: "rgba(0,0,0,0.4)",
              color: "#fff",
              "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" },
            }}
          >
            <ArrowForwardIosIcon />
          </IconButton>

          <Box
            sx={{
              position: "absolute",
              bottom: 16,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: 1,
            }}
          >
            {images.map((_, i) => (
              <Box
                key={i}
                onClick={() => setIndex(i)}
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  cursor: "pointer",
                  backgroundColor:
                    i === index ? "#fff" : "rgba(255,255,255,0.5)",
                }}
              />
            ))}
          </Box>
        </Box>

        <Container sx={{ textAlign: "center", py: 6 }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Discover Products You’ll Love
          </Typography>

          <Typography color="text.secondary" mb={3}>
            Shop electronics, fashion, accessories and more at best prices.
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/products")}
          >
            Show Products
          </Button>
        </Container>

        <Container sx={{ py: 6 }}>
          <Box
            display="grid"
            gridTemplateColumns={{ xs: "1fr", md: "repeat(3, 1fr)" }}
            gap={4}
            textAlign="center"
          >
            <Box>
              <Typography variant="h6" fontWeight={600}>
                Fast Delivery
              </Typography>
              <Typography color="text.secondary">
                Get products delivered quickly at your doorstep.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={600}>
                Secure Payments
              </Typography>
              <Typography color="text.secondary">
                100% secure payment methods supported.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={600}>
                Quality Products
              </Typography>
              <Typography color="text.secondary">
                Only verified and high-quality products.
              </Typography>
            </Box>
          </Box>
        </Container>

        <Box
          sx={{
            bgcolor: "primary.main",
            color: "#fff",
            textAlign: "center",
            py: 6,
          }}
        >
          <Typography
            variant="h5"
            fontWeight={600}
            mb={2}
            onClick={() => navigate("/products")}
            sx={{ cursor: "pointer" }}
          >
            Ready to explore?
          </Typography>
          <Button
            variant="outlined"
            sx={{ color: "#fff", borderColor: "#fff" }}
            onClick={() => navigate("/signup")}
          >
            Create Account
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Landing;
