import { mapColorNameToHex } from "./variantUtils";

describe("mapColorNameToHex", () => {
  it("returns the correct hex code for known color names", () => {
    expect(mapColorNameToHex("black")).toBe("#18181B");
    expect(mapColorNameToHex("white")).toBe("#FFFFFF");
    expect(mapColorNameToHex("olive")).toBe("#4D5D53");
    expect(mapColorNameToHex("green")).toBe("#2E5A44");
    expect(mapColorNameToHex("forest")).toBe("#1E3F20");
    expect(mapColorNameToHex("sand")).toBe("#D6C7B2");
    expect(mapColorNameToHex("beige")).toBe("#E5D9C5");
    expect(mapColorNameToHex("grey")).toBe("#9CA3AF");
    expect(mapColorNameToHex("gray")).toBe("#9CA3AF");
    expect(mapColorNameToHex("charcoal")).toBe("#374151");
    expect(mapColorNameToHex("navy")).toBe("#1E293B");
    expect(mapColorNameToHex("blue")).toBe("#2563EB");
    expect(mapColorNameToHex("brown")).toBe("#6B4423");
    expect(mapColorNameToHex("red")).toBe("#B91C1C");
  });

  it("returns the correct hex code for color names with extra spaces or different casing", () => {
    expect(mapColorNameToHex("  Black  ")).toBe("#18181B");
    expect(mapColorNameToHex("WHITE")).toBe("#FFFFFF");
    expect(mapColorNameToHex("OlIvE")).toBe("#4D5D53");
  });

  it("returns the correct hex code for color names that contain known colors", () => {
    expect(mapColorNameToHex("light grey")).toBe("#9CA3AF");
    expect(mapColorNameToHex("dark blue")).toBe("#2563EB");
  });

  it("returns the default hex code for unknown color names", () => {
    expect(mapColorNameToHex("unknownColor")).toBe("#64748B");
    expect(mapColorNameToHex("")).toBe("#64748B");
  });
});
