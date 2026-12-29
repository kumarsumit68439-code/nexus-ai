// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

const { default: NexusAILogo, NexusAILockup } =
  await import("@/shared/components/NexusAILogo");

afterEach(() => cleanup());

describe("brand wrappers → kit ProductIcon / ProductLockup", () => {
  it("NexusAILogo keeps the size/className API and renders the kit product glyph", () => {
    const { container } = render(<NexusAILogo size={22} className="x" />);
    const svg = container.querySelector("svg")!;
    expect(svg.classList.contains("ci-keak-product-icon")).toBe(true);
    expect(svg.classList.contains("x")).toBe(true);
    expect(svg.getAttribute("width")).toBe("22");
    // The kit rule `.ci-keak-product-icon { width: 2em; height: 2em }` (@layer components) beats
    // SVG presentation attributes in a browser, so the size must also travel as inline style.
    expect(svg.style.width).toBe("22px");
    expect(svg.style.height).toBe("22px");
    expect(svg.getAttribute("aria-hidden")).toBe("true");
    expect(container.querySelector("image, [href^='/brand/']")).toBeNull();
  });

  it("NexusAILockup renders the Keak NexusAI lockup with one accessible name", () => {
    render(<NexusAILockup />);
    expect(screen.getByRole("img", { name: "Keak NexusAI" })).not.toBeNull();
  });

  it("NexusAILockup honours white-label name/logo", () => {
    render(<NexusAILockup name="Acme Router" logoSrc="data:image/png;base64,AAAA" />);
    expect(screen.getByRole("img", { name: "Acme Router" })).not.toBeNull();
    expect(screen.getByText("Acme Router")).not.toBeNull();
  });

  it("NexusAILockup never yields an empty accessible name for an empty white-label name", () => {
    render(<NexusAILockup name="" logoSrc="data:image/png;base64,AAAA" />);
    expect(screen.getByRole("img", { name: "NexusAI" })).not.toBeNull();
  });
});
