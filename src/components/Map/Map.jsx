import { useState } from "react";
import { Box, Button, Chip, IconButton, Paper, Tooltip, Typography } from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import MyLocationRoundedIcon from "@mui/icons-material/MyLocationRounded";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import { CATEGORY_ICON } from "../categoryIcons.js";
import { CATEGORY_LABEL } from "../../data/placePreviews.js";

/**
 * Map panel.
 *
 * A live Google Map needs an API key (`VITE_GOOGLE_MAPS_API_KEY`), which
 * this build intentionally does not ship. Rather than a blank box or a
 * broken embed, this renders an honest, styled layout preview: the pins
 * are real controls that filter the list, and zoom really scales the
 * artwork. Swap this panel for `@react-google-maps/api`'s `GoogleMap`
 * once a key is available.
 */

const PINS = [
  { category: "restaurants", left: "24%", top: "30%", color: "#f26b4f" },
  { category: "hotels", left: "58%", top: "22%", color: "#0e6e63" },
  { category: "attractions", left: "74%", top: "46%", color: "#7c5cbf" },
  { category: "cafes", left: "38%", top: "58%", color: "#b07a45" },
  { category: "restaurants", left: "66%", top: "68%", color: "#f26b4f" },
  { category: "hotels", left: "16%", top: "72%", color: "#0e6e63" },
];

function MapArtwork({ zoom }) {
  return (
    <Box
      aria-hidden
      sx={{
        position: "absolute",
        inset: 0,
        transform: `scale(${zoom})`,
        transition: "transform 450ms cubic-bezier(0.2, 0.8, 0.25, 1)",
      }}
    >
      <svg
        viewBox="0 0 800 520"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <rect width="800" height="520" fill="#e2ecd9" />
        {/* city blocks */}
        <g fill="#f0e7cf" stroke="#e3d7b8" strokeWidth="1.5">
          <rect x="36" y="30" width="150" height="92" rx="10" />
          <rect x="226" y="24" width="172" height="80" rx="10" />
          <rect x="450" y="34" width="142" height="96" rx="10" />
          <rect x="632" y="28" width="132" height="84" rx="10" />
          <rect x="50" y="162" width="126" height="104" rx="10" />
          <rect x="448" y="170" width="162" height="92" rx="10" />
          <rect x="650" y="156" width="112" height="112" rx="10" />
          <rect x="64" y="306" width="158" height="92" rx="10" />
          <rect x="498" y="300" width="138" height="100" rx="10" />
          <rect x="676" y="312" width="92" height="88" rx="10" />
          <rect x="110" y="438" width="196" height="58" rx="10" />
          <rect x="462" y="442" width="214" height="54" rx="10" />
        </g>
        {/* minor streets */}
        <g stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.75">
          <path d="M0 76 H800" />
          <path d="M0 214 H800" />
          <path d="M0 392 H800" />
          <path d="M116 0 V520" />
          <path d="M322 0 V520" />
          <path d="M532 0 V520" />
          <path d="M716 0 V520" />
        </g>
        {/* parks */}
        <g fill="#b7ddba">
          <ellipse cx="305" cy="205" rx="86" ry="54" />
          <ellipse cx="700" cy="262" rx="50" ry="38" />
          <ellipse cx="150" cy="412" rx="66" ry="30" />
          <circle cx="582" cy="104" r="32" />
        </g>
        <g fill="#93c795">
          <circle cx="272" cy="192" r="13" />
          <circle cx="330" cy="218" r="16" />
          <circle cx="303" cy="178" r="10" />
          <circle cx="696" cy="258" r="11" />
          <circle cx="140" cy="410" r="10" />
          <circle cx="578" cy="100" r="9" />
        </g>
        {/* river */}
        <path
          d="M -20 368 C 150 332, 240 404, 390 378 S 640 298, 820 340"
          fill="none"
          stroke="#9fcbe4"
          strokeWidth="40"
          strokeLinecap="round"
        />
        <path
          d="M -20 368 C 150 332, 240 404, 390 378 S 640 298, 820 340"
          fill="none"
          stroke="#c0e0f0"
          strokeWidth="15"
          strokeLinecap="round"
        />
        {/* main streets */}
        <g stroke="#ffffff" strokeLinecap="round" fill="none">
          <path d="M0 142 H800" strokeWidth="16" />
          <path d="M0 288 H800" strokeWidth="12" />
          <path d="M206 0 V520" strokeWidth="14" />
          <path d="M424 0 V520" strokeWidth="16" />
          <path d="M624 0 V520" strokeWidth="11" />
          <path d="M0 436 H800" strokeWidth="10" />
          <path d="M60 520 C 220 372, 430 258, 800 104" strokeWidth="9" />
          <path d="M0 58 C 260 104, 520 50, 800 128" strokeWidth="7" />
        </g>
        <g stroke="#f0b269" strokeLinecap="round" fill="none">
          <path d="M0 142 H800" strokeWidth="2.5" strokeDasharray="14 12" />
          <path d="M424 0 V520" strokeWidth="2.5" strokeDasharray="14 12" />
        </g>
        {/* illustrative area labels */}
        <g fill="#6f8274" fontFamily="inherit" fontWeight="700" letterSpacing="2.5">
          <text x="302" y="210" fontSize="13" textAnchor="middle">PARK</text>
          <text x="110" y="82" fontSize="12" textAnchor="middle">OLD TOWN</text>
          <text x="648" y="76" fontSize="12" textAnchor="middle">MARKET SQ.</text>
          <text x="632" y="356" fontSize="12" textAnchor="middle" fill="#4f7f9e">RIVERWALK</text>
        </g>
      </svg>
    </Box>
  );
}

function Map({ category, onSelectCategory, onHowItWorks }) {
  const [zoom, setZoom] = useState(1);
  const clampZoom = (next) => Math.min(1.9, Math.max(1, Math.round(next * 100) / 100));

  return (
    <Paper
      elevation={0}
      sx={{
        position: "relative",
        height: "100%",
        minHeight: { xs: 420, md: 0 },
        borderRadius: "24px",
        border: "1px solid",
        borderColor: "divider",
        overflow: "hidden",
      }}
    >
      <MapArtwork zoom={zoom} />

      <Chip
        size="small"
        icon={<MapOutlinedIcon sx={{ fontSize: 16 }} />}
        label="Map layout preview — not live"
        sx={{
          position: "absolute",
          top: 16,
          left: 16,
          bgcolor: "rgba(255, 253, 248, 0.92)",
          backdropFilter: "blur(6px)",
          boxShadow: "0 6px 16px rgba(22, 33, 30, 0.12)",
        }}
      />

      {/* category pins — real controls that filter the list */}
      {PINS.map((pin, index) => {
        const Icon = CATEGORY_ICON[pin.category];
        const selected = category === pin.category;
        return (
          <Tooltip
            key={`${pin.category}-${index}`}
            title={`Show ${CATEGORY_LABEL[pin.category].toLowerCase()} previews`}
          >
            <IconButton
              className="map-pin"
              onClick={() => onSelectCategory(selected ? "all" : pin.category)}
              aria-label={`Filter by ${CATEGORY_LABEL[pin.category]}`}
              aria-pressed={selected}
              style={{ animationDelay: `${index * 70}ms` }}
              sx={{
                position: "absolute",
                left: pin.left,
                top: pin.top,
                transform: "translate(-50%, -100%)",
                width: 40,
                height: 40,
                color: "#fff",
                bgcolor: pin.color,
                border: "2.5px solid #fff",
                borderRadius: "50% 50% 50% 6px",
                rotate: "-45deg",
                boxShadow: selected
                  ? `0 0 0 5px ${pin.color}44, 0 12px 20px rgba(22,33,30,0.3)`
                  : "0 10px 18px rgba(22, 33, 30, 0.28)",
                "&:hover": { bgcolor: pin.color, scale: "1.1" },
                transition: "scale 150ms ease, box-shadow 150ms ease",
              }}
            >
              <Icon sx={{ fontSize: 19, rotate: "45deg" }} />
            </IconButton>
          </Tooltip>
        );
      })}

      {/* zoom + reset controls */}
      <Paper
        elevation={0}
        sx={{
          position: "absolute",
          top: 16,
          right: 16,
          borderRadius: "14px",
          border: "1px solid",
          borderColor: "divider",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 0.5,
          px: 0.75,
          minWidth: 46,
          boxShadow: "0 8px 20px rgba(22, 33, 30, 0.14)",
        }}
      >
        <Tooltip title="Zoom in">
          <span>
            <IconButton
              size="small"
              disabled={zoom >= 1.9}
              onClick={() => setZoom((z) => clampZoom(z + 0.3))}
              aria-label="Zoom in"
            >
              <AddRoundedIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
        <Typography variant="caption" sx={{ fontWeight: 750, color: "text.secondary" }}>
          {Math.round(zoom * 100)}%
        </Typography>
        <Tooltip title="Zoom out">
          <span>
            <IconButton
              size="small"
              disabled={zoom <= 1}
              onClick={() => setZoom((z) => clampZoom(z - 0.3))}
              aria-label="Zoom out"
            >
              <RemoveRoundedIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
        <Box sx={{ width: 22, borderTop: "1px solid", borderColor: "divider", my: 0.5 }} />
        <Tooltip title="Reset view">
          <IconButton size="small" onClick={() => setZoom(1)} aria-label="Reset map view">
            <MyLocationRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Paper>

      {/* honest connection card */}
      <Paper
        elevation={0}
        sx={{
          position: "absolute",
          left: "50%",
          bottom: 18,
          transform: "translateX(-50%)",
          width: "min(560px, calc(100% - 32px))",
          borderRadius: "18px",
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "rgba(255, 253, 248, 0.94)",
          backdropFilter: "blur(8px)",
          boxShadow: "0 18px 36px rgba(22, 33, 30, 0.18)",
          px: 2.5,
          py: 2,
          display: "flex",
          gap: 2,
          alignItems: "center",
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="subtitle1" component="h2" sx={{ lineHeight: 1.3 }}>
            Live map not connected yet
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.25 }}>
            Add a Google Maps key as{" "}
            <Box
              component="code"
              sx={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.78em",
                bgcolor: "rgba(14, 110, 99, 0.1)",
                color: "primary.dark",
                px: 0.6,
                py: 0.15,
                borderRadius: "6px",
                whiteSpace: "nowrap",
              }}
            >
              VITE_GOOGLE_MAPS_API_KEY
            </Box>{" "}
            to load the real map here. Pins above already filter the list.
          </Typography>
        </Box>
        <Button variant="contained" color="secondary" onClick={onHowItWorks} sx={{ flexShrink: 0, px: 2.25 }}>
          Connection steps
        </Button>
      </Paper>
    </Paper>
  );
}

export default Map;
