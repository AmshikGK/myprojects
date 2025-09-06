import React from "react";
import { Box, Typography, Button, Container, Grid } from "@mui/material";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // Import carousel styles

function Slider() {
  return (
    <Carousel
      infiniteLoop
      showIndicators={false}
      showStatus={false}
      showThumbs={false}
      autoPlay
      interval={5000}
    >
      <Box
        sx={{
          height: "100vh",
          backgroundImage: "url(images/hero_bg_2.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <Container>
          <Grid container alignItems="center" justifyContent="center">
            <Grid item xs={12} md={8}>
              <Box>
              <Typography
                  variant="h2"
                  component="h2"
                  sx={{
                    fontWeight: "light",
                    mb: 2,
                    fontSize: { xs: "2rem", sm: "3rem", md: "4rem" }, // Responsive font size
                  }}
                >
                  Your one-stop solution for all electronic gadget repairs and
                  services
                </Typography>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "black",
                    color: "white",
                    "&:hover": {
                      backgroundColor: "gray",
                    },
                  }}
                >
                  Book Now!
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box
        sx={{
          height: "100vh",
          backgroundImage: "url(images/bg.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <Container>
          <Grid container alignItems="center" justifyContent="center">
            <Grid item xs={12} md={8}>
              <Box>
                <Typography
                  variant="h2"
                  component="h2"
                  sx={{
                    fontWeight: "light",
                    mb: 2,
                    fontSize: { xs: "2rem", sm: "3rem", md: "4rem" }, // Responsive font size
                  }}
                >
                  Your one-stop solution for all electronic gadget repairs and
                  services
                </Typography>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "black",
                    color: "white",
                    "&:hover": {
                      backgroundColor: "gray",
                    },
                  }}
                >
                  Book Now!
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box
        sx={{
          height: "100vh",
          backgroundImage: "url(images/hero_bg_1.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <Container>
          <Grid container alignItems="center" justifyContent="center">
            <Grid item xs={12} md={8}>
              <Box>
                
                <Typography
                  variant="h5"
                  component="h5"
                  sx={{
                    fontWeight: "light",
                    textTransform: "uppercase",
                    mb: 1,
                  }}
                >
                  Welcome to Hairsal
                </Typography>
                <Typography
                  variant="h2"
                  component="h2"
                  sx={{
                    fontWeight: "light",
                    mb: 2,
                    fontSize: { xs: "2rem", sm: "3rem", md: "4rem" }, // Responsive font size
                  }}
                >
                  Hair Salon Expert
                </Typography>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "black",
                    color: "white",
                    "&:hover": {
                      backgroundColor: "gray",
                    },
                  }}
                >
                  Book Now!
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Carousel>
  );
}

export default Slider;
