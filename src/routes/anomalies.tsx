import { createFileRoute } from "@tanstack/react-router";
import { HistoryPage } from "@/components/workspace-pages";
export const Route = createFileRoute("/anomalies")({
  head: () => ({
    meta: [
      { title: "Anomaly Detection | AutoSeer" },
      {
        name: "description",
        content:
          "Premium automotive intelligence. Explore vehicle health and clearly labelled diagnostic demonstrations.",
      },
      { property: "og:title", content: "Anomaly Detection | AutoSeer" },
      {
        property: "og:description",
        content: "Your vehicle. Understood. Intelligent automotive diagnostic insights.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AnomalyView,
});
function AnomalyView() {
  return <HistoryPage anomalies />;
}
