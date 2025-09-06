import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
} from "@mui/material";
import bg from "../../../user/components/images/bg.jpg"; // Import the background image
import log from "../../../user/components/images/lock.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import config from "../../../../config/Hosts";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const host = config.host;
  const [data, setData] = useState({ email: "", password: "" });
  const nav = useNavigate();

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
  
    axios.post(`${host}/api/service-provider/login`, data)
      .then((res) => {
        setLoading(false);
        if (res.data.success) {
          // Store serviceProviderId and serviceToken in localStorage
          localStorage.setItem("serviceProviderId", JSON.stringify(res.data.serviceProviderId));
          localStorage.setItem("serviceToken", JSON.stringify(res.data.serviceToken)); // Ensure key names match
  
          toast.success("Login successful");
          setTimeout(() => {
            nav("/service-provider/");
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
              Don't have an Account?{" "}
              <Link to="/service-provider/register">Sign Up</Link>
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
                Sign In
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </div>
  );
}

export default Login;
