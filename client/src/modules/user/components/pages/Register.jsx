import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
} from "@mui/material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import bg from "../images/bg.jpg"; // Import the background image
import log from "../images/lock.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import config from "../../../../config/Hosts";

function RegistrationForm() {
  const host = config.host;
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [data, setData] = useState({});
  const nav = useNavigate();

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.password !== data.confirm_password) {
      toast.error("Passwords do not match");
      return;
    }
    axios
      .post(`${host}/api/user/register`, data)
      .then((res) => {
        toast.success("Registration successful");
        setTimeout(() => {
          nav("/login");
        }, 1000);
      })
      .catch((error) => {
        toast.error("Registration failed");
      });
  };

  return (
    <div style={{ backgroundImage: `url(${bg})` }}>
      <ToastContainer />
      <Container
        maxWidth="sm"
        sx={{
          backgroundImage: `url(${bg})`, // Use the imported background image
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "20px",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          animation: "fadeIn 1s ease-in-out",
        }}
      >
        <Box
          sx={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "8px",
            boxShadow: 3,
            width: "100%",
            animation: "slideUp 1s ease-in-out",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: "20px",
              justifyContent: "center",
            }}
          >
            <img src={log} alt="" width={40} height={40} />
            <Typography
              variant="h5"
              align="center"
              gutterBottom
              sx={{ color: "#8bc34a", marginBottom: "20px" }}
            >
              Sign-Up
            </Typography>
          </Box>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="First Name"
                variant="outlined"
                margin="normal"
                required
                sx={{
                  "& .MuiInputLabel-root": { color: "#f53474" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#8bc34a" },
                    "&:hover fieldset": { borderColor: "#f53474" },
                    "&.Mui-focused fieldset": { borderColor: "#8bc34a" },
                  },
                }}
                name="name"
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Last Name"
                variant="outlined"
                margin="normal"
                required
                sx={{
                  "& .MuiInputLabel-root": { color: "#f53474" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#8bc34a" },
                    "&:hover fieldset": { borderColor: "#f53474" },
                    "&.Mui-focused fieldset": { borderColor: "#8bc34a" },
                  },
                }}
                name="last_name"
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                variant="outlined"
                margin="normal"
                required
                sx={{
                  "& .MuiInputLabel-root": { color: "#f53474" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#8bc34a" },
                    "&:hover fieldset": { borderColor: "#f53474" },
                    "&.Mui-focused fieldset": { borderColor: "#8bc34a" },
                  },
                }}
                name="email"
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Password"
                type="password"
                variant="outlined"
                margin="normal"
                required
                sx={{
                  "& .MuiInputLabel-root": { color: "#f53474" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#8bc34a" },
                    "&:hover fieldset": { borderColor: "#f53474" },
                    "&.Mui-focused fieldset": { borderColor: "#8bc34a" },
                  },
                }}
                name="password"
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Confirm Password"
                type="password"
                variant="outlined"
                margin="normal"
                required
                sx={{
                  "& .MuiInputLabel-root": { color: "#f53474" },
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#8bc34a" },
                    "&:hover fieldset": { borderColor: "#f53474" },
                    "&.Mui-focused fieldset": { borderColor: "#8bc34a" },
                  },
                }}
                name="confirm_password"
                onChange={handleChange}
              />
            </Grid>
            <p style={{ margin: "20px" }}>
              Dont have an Account? <Link to="/login">Sign-In</Link>
            </p>

            <Grid item xs={12}>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  backgroundColor: "#8bc34a",
                  color: "white",
                  "&:hover": { backgroundColor: "#f53474" },
                  mt: 2,
                }}
                onClick={handleSubmit}
              >
                Sign Up
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </div>
  );
}

export default RegistrationForm;
