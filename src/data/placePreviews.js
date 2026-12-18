/**
 * Illustrative preview cards.
 *
 * There is deliberately NO live place data in this build: no API key is
 * configured, so no real places, ratings, prices or availability are shown.
 * These cards exist only to demonstrate the intended list layout. Each one
 * is labelled "Preview" in the UI and lists the fields that will be filled
 * in once a Maps / travel-data API is connected (see README).
 */

export const CATEGORIES = [
  { id: "all", label: "All previews" },
  { id: "restaurants", label: "Restaurants" },
  { id: "hotels", label: "Hotels" },
  { id: "attractions", label: "Attractions" },
  { id: "cafes", label: "Cafés" },
];

export const CATEGORY_LABEL = {
  restaurants: "Restaurant",
  hotels: "Hotel",
  attractions: "Attraction",
  cafes: "Café",
};

export const PLACE_PREVIEWS = [
  {
    id: "preview-restaurant-1",
    category: "restaurants",
    title: "Restaurant listing preview",
    blurb:
      "The place name, photo, cuisine and opening hours will appear here once live data is connected.",
    fields: ["Cuisine", "Price level", "Open now"],
    gradient: ["#f26b4f", "#f59e6c"],
  },
  {
    id: "preview-hotel-1",
    category: "hotels",
    title: "Hotel listing preview",
    blurb:
      "Photos, nightly rates and availability load here from the travel-data API — nothing is priced yet.",
    fields: ["Rate", "Amenities", "Availability"],
    gradient: ["#0e6e63", "#3d968a"],
  },
  {
    id: "preview-attraction-1",
    category: "attractions",
    title: "Attraction listing preview",
    blurb:
      "Landmarks and things to do nearby will be listed here with distance from the map centre.",
    fields: ["Distance", "Hours", "Tickets"],
    gradient: ["#7c5cbf", "#a78bda"],
  },
  {
    id: "preview-cafe-1",
    category: "cafes",
    title: "Café listing preview",
    blurb:
      "Coffee spots around you, with ratings and reviews, stream in once a data source is connected.",
    fields: ["Rating", "Reviews", "Wi-Fi"],
    gradient: ["#b07a45", "#d9a05b"],
  },
  {
    id: "preview-restaurant-2",
    category: "restaurants",
    title: "Restaurant listing preview",
    blurb:
      "A second slot showing how the list scrolls and how saved places are bookmarked locally.",
    fields: ["Cuisine", "Dietary", "Outdoor"],
    gradient: ["#d94f33", "#f26b4f"],
  },
  {
    id: "preview-hotel-2",
    category: "hotels",
    title: "Hotel listing preview",
    blurb:
      "Stays are sorted by distance from the visible map area when the live map is connected.",
    fields: ["Rate", "Star class", "Cancellation"],
    gradient: ["#155e75", "#2a9db8"],
  },
];
