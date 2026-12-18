import { Box, Button, Chip, IconButton, Paper, Tooltip, Typography } from "@mui/material";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { CATEGORY_LABEL } from "../../data/placePreviews.js";
import { CATEGORY_ICON } from "../categoryIcons.js";

/**
 * One illustrative place card. It intentionally shows no name, rating,
 * price or photo of a real place — those arrive with the live data API.
 * The bookmark toggle is real local state.
 */
function PlaceDetails({ place, saved, onToggleSaved }) {
  const Icon = CATEGORY_ICON[place.category];
  const [from, to] = place.gradient;

  return (
    <Paper
      elevation={0}
      sx={{
        display: "flex",
        gap: 2,
        p: 1.5,
        borderRadius: "20px",
        border: "1px solid",
        borderColor: "divider",
        transition: "transform 160ms ease, box-shadow 160ms ease, border-color 160ms ease",
        "&:hover": {
          transform: "translateY(-2px)",
          borderColor: "rgba(14, 110, 99, 0.35)",
          boxShadow: "0 14px 28px rgba(22, 33, 30, 0.1)",
        },
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "relative",
          width: { xs: 84, sm: 104 },
          minHeight: 106,
          borderRadius: "14px",
          flexShrink: 0,
          overflow: "hidden",
          display: "grid",
          placeItems: "center",
          color: "rgba(255,255,255,0.95)",
          background: `linear-gradient(145deg, ${from}, ${to})`,
          "&::before, &::after": {
            content: '""',
            position: "absolute",
            borderRadius: "50%",
            border: "1.5px solid rgba(255,255,255,0.35)",
          },
          "&::before": { width: 92, height: 92, top: -38, right: -30 },
          "&::after": { width: 58, height: 58, bottom: -26, left: -18 },
        }}
      >
        <Icon sx={{ fontSize: 40, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.25))" }} />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mb: 0.75 }}>
              <Chip
                size="small"
                label={CATEGORY_LABEL[place.category]}
                sx={{ bgcolor: "rgba(14, 110, 99, 0.1)", color: "primary.dark", height: 22 }}
              />
              <Chip
                size="small"
                variant="outlined"
                label="Preview — no live data"
                sx={{ height: 22, color: "text.secondary", borderStyle: "dashed" }}
              />
            </Box>
            <Typography variant="subtitle1" component="h3" sx={{ lineHeight: 1.25 }}>
              {place.title}
            </Typography>
          </Box>
          <Tooltip title={saved ? "Remove from saved" : "Save for later"}>
            <IconButton
              size="small"
              onClick={() => onToggleSaved(place.id)}
              aria-label={saved ? `Remove ${place.title} from saved` : `Save ${place.title}`}
              sx={{
                color: saved ? "secondary.main" : "text.secondary",
                border: "1px solid",
                borderColor: saved ? "rgba(242, 107, 79, 0.45)" : "divider",
                bgcolor: saved ? "rgba(242, 107, 79, 0.08)" : "transparent",
              }}
            >
              {saved ? (
                <BookmarkRoundedIcon fontSize="small" />
              ) : (
                <BookmarkBorderRoundedIcon fontSize="small" />
              )}
            </IconButton>
          </Tooltip>
        </Box>

        <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
          {place.blurb}
        </Typography>

        <Box
          sx={{
            mt: "auto",
            pt: 1.25,
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexWrap: "nowrap",
          }}
        >
          {place.fields.map((field) => (
            <Chip
              key={field}
              size="small"
              label={field}
              sx={{ height: 22, bgcolor: "rgba(22, 33, 30, 0.05)", color: "text.secondary", "& .MuiChip-label": { px: 0.9 } }}
            />
          ))}
          <Box sx={{ flex: 1 }} />
          <Button
            size="small"
            disabled
            startIcon={<LockOutlinedIcon sx={{ fontSize: 15 }} />}
            sx={{ px: 1.25, py: 0.25, flexShrink: 0, whiteSpace: "nowrap" }}
          >
            Pending
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}

export default PlaceDetails;
