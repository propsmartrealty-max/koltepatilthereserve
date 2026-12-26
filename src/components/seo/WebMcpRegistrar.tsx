"use client";

import { useEffect } from "react";

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown>;
}

interface ModelContextApi {
  registerTool?: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => void;
}

export default function WebMcpRegistrar() {
  useEffect(() => {
    const nav = navigator as Navigator & { modelContext?: ModelContextApi };
    if (typeof window === "undefined" || !nav?.modelContext?.registerTool) {
      return;
    }

    const controller = new AbortController();
    const tools: WebMcpTool[] = [
      {
        name: "ask_kolte_patil_advisor",
        description: "Ask verified questions about The Reserve by Kolte-Patil (Vyana Phase I, Sinhgad Road, Pune, MahaRERA PM1261012600748).",
        inputSchema: {
          type: "object",
          properties: {
            question: { type: "string", description: "Buyer question about pricing, floor plans, MahaRERA, or commute" },
          },
          required: ["question"],
        },
        execute: async (args) => {
          const res = await fetch("/api/concierge", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question: String(args.question || "") }),
          });
          return res.json();
        },
      },
      {
        name: "navigate_to_section",
        description: "Navigate to a verified project page on koltepatil.digital (price, floor-plans, rera, location, amenities, blog).",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              enum: [
                "/vyana",
                "/kolte-patil-the-reserve-price",
                "/kolte-patil-the-reserve-floor-plans",
                "/kolte-patil-the-reserve-rera",
                "/kolte-patil-the-reserve-location",
                "/kolte-patil-the-reserve-amenities",
                "/blog",
                "/tools/emi-calculator",
              ],
            },
          },
          required: ["path"],
        },
        execute: async (args) => {
          const path = String(args.path || "/");
          window.location.assign(path);
          return { navigated: path };
        },
      },
    ];

    for (const tool of tools) {
      try {
        nav.modelContext.registerTool(tool, { signal: controller.signal });
      } catch {
        // Ignore if browser WebMCP implementation rejects duplicate registration
      }
    }

    return () => controller.abort();
  }, []);

  return null;
}
