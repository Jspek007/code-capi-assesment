const COLOR_HEX_MAP: Record<string, string> = {
  black: "#18181B",
  white: "#FFFFFF",
  olive: "#4D5D53",
  green: "#2E5A44",
  forest: "#1E3F20",
  sand: "#D6C7B2",
  beige: "#E5D9C5",
  grey: "#9CA3AF",
  gray: "#9CA3AF",
  charcoal: "#374151",
  navy: "#1E293B",
  blue: "#2563EB",
  brown: "#6B4423",
  red: "#B91C1C",
};

export const mapColorNameToHex = (colorName: string): string => {
  const normalized = colorName.trim().toLowerCase();
  if (COLOR_HEX_MAP[normalized]) {
    return COLOR_HEX_MAP[normalized];
  }

  const matchedKey = Object.keys(COLOR_HEX_MAP).find((key) =>
    normalized.includes(key),
  );
  return matchedKey ? COLOR_HEX_MAP[matchedKey] : "#64748B";
};
