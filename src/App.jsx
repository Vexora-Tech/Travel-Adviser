import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputBase,
  Paper,
  Typography,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import TravelExploreRoundedIcon from "@mui/icons-material/TravelExploreRounded";
import Header from "./components/Header/Header.jsx";
import List from "./components/List/List.jsx";
import Map from "./components/Map/Map.jsx";
import { CATEGORY_ICON } from "./components/categoryIcons.js";
import { CATEGORIES, PLACE_PREVIEWS } from "./data/placePreviews.js";

const CONNECTION_STEPS = [
  {
    title: "1. Create a Google Maps API key",
    body: "Enable the Maps JavaScript API and Places API in Google Cloud, then restrict the key to your domain. No key is bundled with this repo.",
  },
  {
    title: "2. Add it to a local .env file",
    body: "Set VITE_GOOGLE_MAPS_API_KEY in .env (git-ignored). The map panel then swaps its layout preview for the live Google Map via @react-google-maps/api.",
  },
  {
    title: "3. Connect a travel-data source",
    body: "Fetch nearby restaurants, hotels and attractions with Axios as the map moves, and replace the labelled preview cards with real place details.",
  },
];

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [savedIds, setSavedIds] = useState([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);

  const visiblePlaces = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return PLACE_PREVIEWS.filter((place) => {
      if (savedOnly && !savedIds.includes(place.id)) return false;
      if (category !== "all" && place.category !== category) return false;
      if (!needle) return true;
      const haystack = [place.title, place.category, place.blurb, ...place.fields]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [query, category, savedIds, savedOnly]);

  const toggleSaved = (id) =>
    setSavedIds((ids) => (ids.includes(id) ? ids.filter((saved) => saved !== id) : [...ids, id]));

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setSavedOnly(false);
  };

  const selectCategory = (next) => {
    setCategory(next);
    setSavedOnly(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        height: { xs: "auto", md: "100dvh" },
        display: "flex",
        flexDirection: "column",
        background:
          "radial-gradient(900px 420px at 85% -80px, rgba(61, 150, 138, 0.22), transparent 60%), radial-gradient(700px 380px at -10% 0%, rgba(242, 107, 79, 0.14), transparent 55%), #f5f1e8",
      }}
    >
      <Header
        savedCount={savedIds.length}
        savedOnly={savedOnly}
        onShowDiscover={() => setSavedOnly(false)}
        onShowSaved={() => setSavedOnly(true)}
        onHowItWorks={() => setHowItWorksOpen(true)}
      />

      {/* Hero + search */}
      <Box sx={{ px: { xs: 2, md: 4 }, pt: { xs: 2.5, md: 3 }, pb: 2 }}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            gap: { xs: 2, md: 4 },
          }}
        >
          <Box sx={{ flex: "1 1 420px", minWidth: 0 }}>
            <Typography
              variant="h4"
              component="h1"
              sx={{ fontSize: { xs: "1.9rem", md: "2.3rem" }, lineHeight: 1.12 }}
            >
              Discover places{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(90deg, #0e6e63, #f26b4f)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                worth the trip.
              </Box>
            </Typography>
            <Typography sx={{ color: "text.secondary", mt: 1, maxWidth: 620 }}>
              Browse restaurants, stays and attractions around you on one map. This build
              ships the full discovery interface — connect a Maps and travel-data API key
              to stream in real places.
            </Typography>
          </Box>

          <Paper
            elevation={0}
            component="form"
            onSubmit={(event) => event.preventDefault()}
            sx={{
              flex: "1 1 380px",
              maxWidth: 560,
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 0.75,
              borderRadius: "999px",
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "0 14px 30px rgba(22, 33, 30, 0.1)",
              "&:focus-within": {
                borderColor: "primary.main",
                boxShadow: "0 0 0 4px rgba(14, 110, 99, 0.16)",
              },
            }}
          >
            <SearchRoundedIcon sx={{ color: "primary.main" }} />
            <InputBase
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search preview cards — try “hotel” or “café”"
              inputProps={{ "aria-label": "Search preview cards" }}
              sx={{ flex: 1, fontSize: "0.98rem" }}
            />
            {query ? (
              <IconButton size="small" onClick={() => setQuery("")} aria-label="Clear search">
                <CloseRoundedIcon fontSize="small" />
              </IconButton>
            ) : (
              <Chip
                size="small"
                icon={<TravelExploreRoundedIcon sx={{ fontSize: 15 }} />}
                label="Local filter"
                sx={{ bgcolor: "rgba(14, 110, 99, 0.09)", color: "primary.dark" }}
              />
            )}
          </Paper>
        </Box>

        <Box
          sx={{
            mt: 2.25,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1,
          }}
        >
          {CATEGORIES.map(({ id, label }) => {
            const Icon = CATEGORY_ICON[id];
            const selected = category === id && !savedOnly;
            return (
              <Chip
                key={id}
                clickable
                onClick={() => selectCategory(id)}
                icon={Icon ? <Icon sx={{ fontSize: 17 }} /> : undefined}
                label={label}
                aria-pressed={selected}
                sx={{
                  height: 36,
                  px: 0.75,
                  fontSize: "0.9rem",
                  border: "1px solid",
                  borderColor: selected ? "primary.main" : "divider",
                  bgcolor: selected ? "primary.main" : "rgba(255, 253, 248, 0.85)",
                  color: selected ? "#fff" : "text.primary",
                  "& .MuiChip-icon": { color: selected ? "#fff" : "primary.main" },
                  "&:hover": { bgcolor: selected ? "primary.dark" : "rgba(14, 110, 99, 0.08)" },
                }}
              />
            );
          })}
          <Box sx={{ flex: 1 }} />
          <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 600 }}>
            {visiblePlaces.length} of {PLACE_PREVIEWS.length} preview cards
            {savedIds.length > 0 ? ` · ${savedIds.length} saved` : ""}
          </Typography>
        </Box>
      </Box>

      {/* Split list / map */}
      <Box
        component="main"
        sx={{
          flex: 1,
          minHeight: 0,
          px: { xs: 2, md: 4 },
          pb: 2,
          display: "grid",
          gap: 2.5,
          gridTemplateColumns: { xs: "1fr", md: "minmax(400px, 5fr) 7fr" },
          gridTemplateRows: { md: "minmax(0, 1fr)" },
          alignItems: "stretch",
          "& > *": { minHeight: 0 },
        }}
      >
        <List
          places={visiblePlaces}
          totalCount={PLACE_PREVIEWS.length}
          savedOnly={savedOnly}
          query={query.trim()}
          savedIds={savedIds}
          onToggleSaved={toggleSaved}
          onClearFilters={clearFilters}
        />
        <Map
          category={category}
          onSelectCategory={selectCategory}
          onHowItWorks={() => setHowItWorksOpen(true)}
        />
      </Box>

      <Typography
        variant="caption"
        component="footer"
        sx={{ textAlign: "center", color: "text.secondary", pb: 2, px: 2 }}
      >
        Built with React, Vite &amp; MUI v7 · No real places, ratings or prices are shown
        until a data source is connected.
      </Typography>

      <Dialog
        open={howItWorksOpen}
        onClose={() => setHowItWorksOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: "22px" } }}
      >
        <DialogTitle sx={{ fontWeight: 800, pb: 0.5 }}>
          Connecting live travel data
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
            Everything you see works locally today — search, category filters, map pins
            and saved places. Real places need two external services:
          </Typography>
          {CONNECTION_STEPS.map((step) => (
            <Box key={step.title} sx={{ mb: 1.75 }}>
              <Typography variant="subtitle2">{step.title}</Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {step.body}
              </Typography>
            </Box>
          ))}
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Until then, the cards and map are clearly labelled previews — no invented
            ratings, prices or bookings.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button variant="contained" onClick={() => setHowItWorksOpen(false)} sx={{ px: 3 }}>
            Got it
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default App;
