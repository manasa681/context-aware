import { Box, Typography, Paper, Container, Button, TextField, useTheme, useMediaQuery } from "@mui/material";
import { Form, Link, useNavigate } from "@remix-run/react";
import CodeIcon from "@mui/icons-material/Code";

export default function Login() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/chat");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(145deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`,
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={isMobile ? 0 : 6}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 3,
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            boxShadow: isMobile ? "none" : "0 8px 32px rgba(0, 0, 0, 0.12)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 4, gap: 1.5 }}>
              <CodeIcon sx={{ color: "primary.main", fontSize: { xs: 32, sm: 40 } }} />
              <Typography
                component="h1"
                variant={isMobile ? "h5" : "h4"}
                sx={{ fontWeight: 700, letterSpacing: "-0.01em" }}
              >
                CodeSage
              </Typography>
            </Box>

            <Typography variant="body1" align="center" sx={{ mb: 3, color: "text.secondary", maxWidth: 400 }}>
              Sign in to your account to continue your coding journey
            </Typography>

            <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
              <TextField
                margin="normal"
                fullWidth
                id="email"
                placeholder="Email Address"
                name="email"
                autoComplete="email"
                autoFocus
              />
              <TextField
                margin="normal"
                fullWidth
                name="password"
                placeholder="Password"
                type="password"
                id="password"
                autoComplete="current-password"
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  mt: 3,
                  mb: 2,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: "none",
                  fontSize: "1.1rem",
                }}
              >
                Login
              </Button>
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Don't have an account?{" "}
              <Button
                component={Link}
                to="/signup"
                sx={{ textTransform: "none", p: 0, minWidth: 0, verticalAlign: "baseline" }}
              >
                Sign Up
              </Button>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
