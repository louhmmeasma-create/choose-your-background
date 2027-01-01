export const diagnostics = [
  {
    id: "DG-0248",
    date: "Jun 18, 2026",
    vehicle: "McLaren 570S",
    result: "Normal",
    score: 0.12,
    severity: "Low",
    status: "Completed",
    observation: "All observed parameters are within the sample baseline.",
  },
  {
    id: "DG-0247",
    date: "Jun 17, 2026",
    vehicle: "McLaren 570S",
    result: "Anomalous",
    score: 0.68,
    severity: "Medium",
    status: "Review needed",
    observation:
      "Coolant temperature differs from the sample baseline. Inspect the cooling system; this does not confirm a mechanical failure.",
  },
  {
    id: "DG-0246",
    date: "Jun 16, 2026",
    vehicle: "McLaren 570S",
    result: "Normal",
    score: 0.09,
    severity: "Low",
    status: "Completed",
    observation: "No unusual pattern in the recorded sample.",
  },
  {
    id: "DG-0245",
    date: "Jun 15, 2026",
    vehicle: "McLaren 570S",
    result: "Anomalous",
    score: 0.43,
    severity: "Low",
    status: "Reviewed",
    observation:
      "Battery voltage showed a brief variation. Check terminals during routine inspection.",
  },
];
export function filterDiagnostics(query: string, severity: string, date = "all") {
  return diagnostics.filter(
    (d) =>
      `${d.id} ${d.vehicle} ${d.result}`.toLowerCase().includes(query.toLowerCase()) &&
      (severity === "all" || d.severity === severity) &&
      (date === "all" || d.date === date),
  );
}
export const healthData = [
  { day: "Jun 12", health: 86, anomaly: 24 },
  { day: "Jun 13", health: 89, anomaly: 19 },
  { day: "Jun 14", health: 87, anomaly: 26 },
  { day: "Jun 15", health: 92, anomaly: 15 },
  { day: "Jun 16", health: 90, anomaly: 20 },
  { day: "Jun 17", health: 94, anomaly: 12 },
  { day: "Jun 18", health: 96, anomaly: 8 },
];
