import {
  Box,
  Button,
  FormControl,
  MenuItem,
  Paper,
  Select,
  Typography,
} from "@mui/material";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import PlaceDetails from "../PlaceDetails/PlaceDetails.jsx";

/**
 * Left-hand place list. Until a travel-data API is connected it renders
 * clearly-labelled preview cards (see src/data/placePreviews.js) and real
 * empty states for search / saved filters.
 */
function List({ places, totalCount, savedOnly, query, savedIds, onToggleSaved, onClearFilters }) {
  const isEmpty = places.length === 0;

  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        borderRadius: "24px",
        border: "1px solid",
        borderColor: "divider",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          px: 2.5,
          pt: 2.25,
          pb: 1.75,
          display: "flex",
          alignItems: "flex-start",
          gap: 2,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h6" component="h2">
            {savedOnly ? "Your saved previews" : "Places near you"}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {isEmpty
              ? "Nothing to show for this filter yet."
              : `${places.length} of ${totalCount} preview cards · live data pending`}
          </Typography>
        </Box>
        <FormControl size="small" disabled sx={{ minWidth: 134 }}>
          <Select
            value="recommended"
            inputProps={{ "aria-label": "Sort places (available with live data)" }}
            sx={{ borderRadius: "12px", fontSize: "0.85rem" }}
          >
            <MenuItem value="recommended">Sort: Recommended</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {isEmpty ? (
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            px: 4,
            py: 6,
            gap: 1.25,
          }}
        >
          <Box
            aria-hidden
            sx={{
              width: 64,
              height: 64,
              borderRadius: "20px",
              display: "grid",
              placeItems: "center",
              bgcolor: "rgba(14, 110, 99, 0.09)",
              color: "primary.main",
            }}
          >
            {savedOnly ? (
              <BookmarkBorderRoundedIcon sx={{ fontSize: 30 }} />
            ) : (
              <SearchOffRoundedIcon sx={{ fontSize: 30 }} />
            )}
          </Box>
          <Typography variant="subtitle1" component="h3">
            {savedOnly
              ? "No saved places yet"
              : query
                ? `No preview cards match “${query}”`
                : "No preview cards in this category"}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", maxWidth: 340 }}>
            {savedOnly
              ? "Tap the bookmark on any preview card and it will be kept here on this device."
              : "Try a different search or category — real places will appear here once a data source is connected."}
          </Typography>
          <Button variant="outlined" onClick={onClearFilters} sx={{ mt: 1, px: 2.5 }}>
            Clear filters
          </Button>
        </Box>
      ) : (
        <Box
          className="place-list-scroll"
          sx={{
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            px: 2.5,
            py: 1.75,
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          {places.map((place) => (
            <PlaceDetails
              key={place.id}
              place={place}
              saved={savedIds.includes(place.id)}
              onToggleSaved={onToggleSaved}
            />
          ))}
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", textAlign: "center", pt: 0.5, pb: 1 }}
          >
            End of previews — connect a travel-data API to load real places here.
          </Typography>
        </Box>
      )}
    </Paper>
  );
}

export default List;
