/* =========================================================
   PLAYFORGE — Shared data
   Mock catalogue for the demo platform. In later phases this
   would be replaced by real creator-submitted games.
   ========================================================= */

/* Inline icon paths (stroke-based, keyed by name) so every
   thumbnail and UI icon renders with zero network requests. */
const PF_ICONS = {
  drift: '<path d="M4 17c2-5 4-9 8-9s6 4 8 9" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="7" cy="18" r="2" fill="#fff"/><circle cx="17" cy="18" r="2" fill="#fff"/>',
  islands: '<ellipse cx="7" cy="14" rx="5" ry="2.4" fill="#fff" fill-opacity=".9"/><ellipse cx="17" cy="9" rx="4" ry="2" fill="#fff" fill-opacity=".9"/><path d="M7 14v3M17 9v2.5" stroke="#fff" stroke-width="1.4"/>',
  shadow: '<circle cx="12" cy="9" r="4" fill="#fff"/><path d="M6 20c0-4 3-6 6-6s6 2 6 6" fill="#fff" fill-opacity=".8"/>',
  blocks: '<rect x="4" y="4" width="7" height="7" fill="#fff" fill-opacity=".92"/><rect x="13" y="4" width="7" height="7" fill="#fff" fill-opacity=".7"/><rect x="4" y="13" width="7" height="7" fill="#fff" fill-opacity=".7"/><rect x="13" y="13" width="7" height="7" fill="#fff" fill-opacity=".92"/>',
  speed: '<path d="M3 9h12M3 13h16M3 17h9" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
  mystery: '<path d="M9 9a3 3 0 1 1 4 2.8c-.8.4-1 .9-1 1.7" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="12" cy="17.5" r="1.1" fill="#fff"/>',
  arena: '<path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#fff" fill-opacity=".92"/>',
  forest: '<path d="M12 3l4 7h-2l3 5h-10l3-5h-2z" fill="#fff" fill-opacity=".9"/><rect x="11" y="15" width="2" height="5" fill="#fff" fill-opacity=".9"/>'
};

const PF_GAMES = [
  { id: "neon-drift", title: "Neon Drift", category: "Racing", players: 18420, theme: "drift", icon: "drift", tag: "Trending", desc: "Carve glowing streets at night in a city built for speed." },
  { id: "sky-islands", title: "Sky Islands", category: "Adventure", players: 12980, theme: "islands", icon: "islands", tag: "New", desc: "Leap between floating islands scattered across an endless sky." },
  { id: "shadow-escape", title: "Shadow Escape", category: "Horror", players: 9540, theme: "shadow", icon: "shadow", tag: "Trending", desc: "Something is following your shadow. Don't look back." },
  { id: "block-survival", title: "Block Survival", category: "Survival", players: 24110, theme: "blocks", icon: "blocks", tag: "Popular", desc: "Build, craft and outlast the night in a world made of blocks." },
  { id: "speed-legends", title: "Speed Legends", category: "Racing", players: 15230, theme: "speed", icon: "speed", tag: "Popular", desc: "Race legendary drivers across tracks that rewrite themselves." },
  { id: "mystery-world", title: "Mystery World", category: "Mystery", players: 7310, theme: "mystery", icon: "mystery", tag: "New", desc: "Every clue hides another question in this shifting realm." },
  { id: "arena-clash", title: "Arena Clash", category: "Action", players: 20870, theme: "arena", icon: "arena", tag: "Trending", desc: "Fast three-round battles in a coliseum built for champions." },
  { id: "forest-outpost", title: "Forest Outpost", category: "Survival", players: 6620, theme: "forest", icon: "forest", tag: "", desc: "Hold the outpost as the forest grows stranger each night." },
  { id: "drift-kings", title: "Drift Kings", category: "Racing", players: 5230, theme: "speed", icon: "speed", tag: "", desc: "Underground drift league with custom tuned rides." },
  { id: "lantern-deep", title: "Lantern Deep", category: "Mystery", players: 4110, theme: "mystery", icon: "mystery", tag: "", desc: "Descend with only a lantern and your nerve." },
  { id: "voxel-frontier", title: "Voxel Frontier", category: "Survival", players: 11040, theme: "blocks", icon: "blocks", tag: "", desc: "Claim territory and defend it, one block at a time." },
  { id: "cloud-temple", title: "Cloud Temple", category: "Adventure", players: 3980, theme: "islands", icon: "islands", tag: "", desc: "An ancient temple drifting above the clouds, waiting to be explored." }
];

const PF_CATEGORIES = [
  { name: "All", icon: "arena" },
  { name: "Racing", icon: "drift" },
  { name: "Adventure", icon: "islands" },
  { name: "Horror", icon: "shadow" },
  { name: "Survival", icon: "blocks" },
  { name: "Mystery", icon: "mystery" },
  { name: "Action", icon: "arena" }
];

function pfIconSvg(name, viewBox) {
  viewBox = viewBox || "0 0 24 24";
  return '<svg viewBox="' + viewBox + '" xmlns="http://www.w3.org/2000/svg">' + (PF_ICONS[name] || "") + '</svg>';
}

function pfFormatPlayers(n) {
  if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + "k";
  return String(n);
}
