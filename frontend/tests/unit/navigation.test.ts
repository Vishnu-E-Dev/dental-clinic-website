import { describe, expect, it } from "vitest";
import { isGroupActive, isRouteActive } from "@/lib/navigation";

describe("navigation helpers", () => {
  it("marks home only for exact match", () => {
    expect(isRouteActive("/", "/")).toBe(true);
    expect(isRouteActive("/about-us", "/")).toBe(false);
  });

  it("supports nested active routes", () => {
    expect(
      isRouteActive(
        "/dental-services/dental-implants",
        "/dental-services",
      ),
    ).toBe(true);
  });

  it("detects active groups", () => {
    expect(
      isGroupActive("/smile-gallery", ["/about-us", "/smile-gallery"]),
    ).toBe(true);
  });
});
