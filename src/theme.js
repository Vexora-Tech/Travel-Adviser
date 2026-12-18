import { createTheme } from "@mui/material/styles";

/**
 * MUI v7 theme.
 *
 * The previous build crashed with "Cannot read properties of undefined
 * (reading 'up')": `makeStyles` from the legacy `@mui/styles` v6 package
 * expected the old theme shape, while `@mui/material` v7 was installed.
 * `@mui/styles` is removed entirely — all styling now goes through the
 * v7-native `sx` prop and this theme.
 */
const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0e6e63", dark: "#0a554c", light: "#3d968a" },
    secondary: { main: "#f26b4f", dark: "#d94f33", light: "#ff9a7d" },
    warning: { main: "#d97706" },
    background: { default: "#f5f1e8", paper: "#fffdf8" },
    text: { primary: "#16211e", secondary: "#5c6b66" },
    divider: "rgba(22, 33, 30, 0.1)",
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily:
      '"Inter", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif',
    h4: { fontWeight: 800, letterSpacing: "-0.02em" },
    h5: { fontWeight: 800, letterSpacing: "-0.015em" },
    h6: { fontWeight: 750, letterSpacing: "-0.01em" },
    subtitle1: { fontWeight: 650 },
    button: { fontWeight: 650, textTransform: "none" },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiButton: {
      styleOverrides: { root: { borderRadius: 999, boxShadow: "none" } },
    },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: "#f5f1e8" },
      },
    },
  },
});

export default theme;
