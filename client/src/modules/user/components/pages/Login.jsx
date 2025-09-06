import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
} from "@mui/material";
import bg from "../images/bg.jpg";
import log from "../images/lock.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import config from "../../../../config/Hosts";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const host = config.host;
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
  
    axios.post(`${host}/api/user/login`, data)
      .then((res) => {
        setLoading(false);
        if (res.data.success) {
          // Store userId and userToken in localStorage
          localStorage.setItem("userId", res.data.userId);
          localStorage.setItem("userToken", res.data.userToken); // Save userToken
  
          toast.success("Login successful");
          setTimeout(() => {
            nav("/");
          }, 1000);
        } else {
          toast.error("Invalid Email or Password");
        }
      })
      .catch((error) => {
        setLoading(false);
        toast.error("Login failed. Please check your credentials and try again.");
      });
  };
  



  return (
    <div style={{ backgroundImage: `url(${bg})`, height: "100vh" }}>
      <ToastContainer />
      <Container
        maxWidth="sm"
        sx={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "20px",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <Box
          sx={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "8px",
            boxShadow: 3,
            width: "100%",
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
            <img src={log} alt="lock" width={40} height={40} />
            <Typography
              variant="h5"
              align="center"
              gutterBottom
              sx={{ color: "#8bc34a", marginBottom: "20px" }}
            >
              Sign-In
            </Typography>
          </Box>

          <Grid container spacing={2}>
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

            <p style={{ margin: "20px" }}>
              Don't have an Account? <Link to="/register">Sign Up</Link>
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
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In"}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </div>
  );
}

export default Login;
