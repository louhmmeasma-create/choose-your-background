import { createFileRoute } from "@tanstack/react-router";
import { DiagnosticsPage } from "@/components/workspace-pages";
export const Route = createFileRoute("/diagnostics")({
  head: () => ({
    meta: [
      { title: "AI Diagnostics | AutoSeer" },
      {
        name: "description",
        content:
          "Premium automotive intelligence. Explore vehicle health and clearly labelled diagnostic demonstrations.",
      },
      { property: "og:title", content: "AI Diagnostics | AutoSeer" },
      {
        property: "og:description",
        content: "Your vehicle. Understood. Intelligent automotive diagnostic insights.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DiagnosticsPage,
});
