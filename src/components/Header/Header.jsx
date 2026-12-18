import {
  AppBar,
  Badge,
  Box,
  Button,
  Chip,
  Toolbar,
  Typography,
} from "@mui/material";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

/**
 * Top bar. Styled entirely with MUI v7 `sx` (the old `@mui/styles`
 * `makeStyles` sheet that crashed the app is gone). The Google Places
 * `Autocomplete` wrapper that used to sit here needs a Maps API key, so
 * search now lives in the hero as a local filter until a key is connected.
 */
function Header({ savedCount, savedOnly, onShowDiscover, onShowSaved, onHowItWorks }) {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: "rgba(255, 253, 248, 0.85)",
        backdropFilter: "blur(10px)",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar
        sx={{
          gap: 2,
          px: { xs: 2, md: 4 },
          minHeight: { xs: 60, md: 68 },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
          <Box
            aria-hidden
            sx={{
              width: 42,
              height: 42,
              borderRadius: "13px",
              display: "grid",
              placeItems: "center",
              color: "#fff",
              background: "linear-gradient(135deg, #0e6e63 0%, #3d968a 55%, #f26b4f 130%)",
              boxShadow: "0 8px 18px rgba(14, 110, 99, 0.35)",
              flexShrink: 0,
            }}
          >
            <ExploreRoundedIcon />
          </Box>
          <Box sx={{ lineHeight: 1.1 }}>
            <Typography variant="h6" component="p" sx={{ fontSize: "1.12rem" }}>
              Travel Adviser
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 600 }}>
              Restaurants · Stays · Attractions
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 0.5, ml: 3 }}>
          <Button
            onClick={onShowDiscover}
            sx={{
              color: savedOnly ? "text.secondary" : "primary.dark",
              bgcolor: savedOnly ? "transparent" : "rgba(14, 110, 99, 0.1)",
              px: 2,
            }}
          >
            Discover
          </Button>
          <Button
            onClick={onShowSaved}
            startIcon={
              <Badge badgeContent={savedCount} color="secondary" max={99}>
                <BookmarkBorderRoundedIcon />
              </Badge>
            }
            sx={{
              color: savedOnly ? "primary.dark" : "text.secondary",
              bgcolor: savedOnly ? "rgba(14, 110, 99, 0.1)" : "transparent",
              px: 2,
            }}
          >
            Saved
          </Button>
        </Box>

        <Box sx={{ flex: 1 }} />

        <Chip
          size="small"
          variant="outlined"
          icon={
            <Box
              aria-hidden
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: "warning.main",
                ml: 1,
                boxShadow: "0 0 0 3px rgba(217, 119, 6, 0.18)",
              }}
            />
          }
          label="Live data not connected"
          sx={{
            display: { xs: "none", sm: "inline-flex" },
            borderColor: "rgba(217, 119, 6, 0.45)",
            color: "#92400e",
            bgcolor: "rgba(217, 119, 6, 0.08)",
            "& .MuiChip-label": { pl: 0.75 },
          }}
        />
        <Button
          variant="contained"
          color="primary"
          startIcon={<InfoOutlinedIcon />}
          onClick={onHowItWorks}
          sx={{ px: 2.25, "&:hover": { boxShadow: "0 8px 18px rgba(14, 110, 99, 0.3)" } }}
        >
          How it works
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
