export const DECORATIONS = [
  { id: "red-bauble", name: "Ruby bauble", colour: "#da2c38", kind: "bauble" },
  { id: "gold-bauble", name: "Golden bauble", colour: "#f0c75e", kind: "bauble" },
  { id: "green-bauble", name: "Mint bauble", colour: "#87c38f", kind: "bauble" },
  { id: "candy-cane", name: "Candy cane", colour: "#fff8e6", kind: "candy-cane" },
  { id: "tinsel", name: "Twinkly tinsel", colour: "#f4d36a", kind: "tinsel" },
  { id: "angel", name: "Angel topper", colour: "#f4f0bb", kind: "angel" },
] as const;

export type DecorationId = (typeof DECORATIONS)[number]["id"];
export type ThemePreference = "light" | "dark" | "system";
export type DecorationsBySpot = Record<string, DecorationId>;

export const TREE_SPOTS = [
  { id: "angel-top", label: "Tree top", x: 250, y: 61 },
  { id: "upper-centre", label: "Upper centre", x: 250, y: 126 },
  { id: "upper-left", label: "Upper left", x: 208, y: 181 },
  { id: "upper-right", label: "Upper right", x: 292, y: 181 },
  { id: "middle-left", label: "Middle left", x: 171, y: 245 },
  { id: "middle-centre", label: "Middle centre", x: 250, y: 260 },
  { id: "middle-right", label: "Middle right", x: 329, y: 245 },
  { id: "lower-left", label: "Lower left", x: 135, y: 321 },
  { id: "lower-inner-left", label: "Lower inner left", x: 207, y: 337 },
  { id: "lower-inner-right", label: "Lower inner right", x: 293, y: 337 },
  { id: "lower-right", label: "Lower right", x: 365, y: 321 },
  { id: "bottom-left", label: "Bottom left", x: 190, y: 397 },
  { id: "bottom-right", label: "Bottom right", x: 310, y: 397 },
] as const;

export const INITIAL_DECORATIONS: DecorationsBySpot = {
  "angel-top": "angel",
  "upper-centre": "gold-bauble",
  "upper-left": "red-bauble",
  "upper-right": "green-bauble",
  "middle-centre": "candy-cane",
  "lower-right": "tinsel",
};

export const TREE_STORAGE_KEY = "brains-xmas-tree.decorations";
export const THEME_STORAGE_KEY = "brains-xmas-tree.theme";

export function getDecoration(id: DecorationId) {
  return DECORATIONS.find((decoration) => decoration.id === id)!;
}

export function isDecorationId(value: unknown): value is DecorationId {
  return DECORATIONS.some((decoration) => decoration.id === value);
}
