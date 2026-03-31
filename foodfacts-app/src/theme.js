import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#2e7d32",
    },
    secondary: {
      main: "#ff9800",
    },
  },

  typography: {
    fontFamily: "Roboto, Arial",
  },

  shape: {
    borderRadius: 10,
  },
});

export default theme;