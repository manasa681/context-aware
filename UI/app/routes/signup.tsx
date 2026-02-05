import { Box, Typography, Paper, Container, Button, TextField, useTheme } from "@mui/material";
import { Link, useNavigate } from "@remix-run/react";
import CodeIcon from "@mui/icons-material/Code";

export default function Signup() {
  const theme = useTheme();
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
          elevation={6}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 3,
          }}
        >
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.5, mb: 2 }}>
              <CodeIcon sx={{ color: "primary.main", fontSize: 40 }} />
              <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
                CodeSage
              </Typography>
            </Box>
            <Typography variant="body1" color="text.secondary">
              Join CodeSage and start analyzing your codebase
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <TextField
                required
                fullWidth
                id="email"
                name="email"
                placeholder="Email address"
                type="email"
                autoComplete="email"
                variant="outlined"
              />
              <TextField
                required
                fullWidth
                id="password"
                name="password"
                placeholder="Password"
                type="password"
                autoComplete="new-password"
                variant="outlined"
              />
              <TextField
                required
                fullWidth
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm Password"
                type="password"
                autoComplete="new-password"
                variant="outlined"
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: "none",
                  fontSize: "1.1rem",
                }}
              >
                Create Account
              </Button>
            </Box>
          </Box>

          <Box sx={{ mt: 4, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{" "}
              <Button
                component={Link}
                to="/login"
                sx={{ textTransform: "none", p: 0, minWidth: 0, verticalAlign: "baseline" }}
              >
                Sign in
              </Button>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
