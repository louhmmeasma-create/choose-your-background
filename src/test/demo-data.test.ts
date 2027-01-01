import { describe, expect, it } from "vitest";
import { diagnostics, filterDiagnostics } from "../components/demo-data";
describe("Recorded diagnostic samples", () => {
  it("filters by severity without turning anomalies into confirmed failures", () => {
    const matches = filterDiagnostics("", "Medium");
    expect(matches.map((d) => d.id)).toEqual(["DG-0247"]);
    expect(matches[0]?.observation).toContain("does not confirm a mechanical failure");
  });
  it("searches diagnostics and respects selected dates", () => {
    expect(filterDiagnostics("DG-0248", "all", "Jun 18, 2026")).toHaveLength(1);
    expect(filterDiagnostics("DG-0248", "all", "Jun 17, 2026")).toHaveLength(0);
  });
  it("grounds suggested inspection in recorded anomalous observations", () => {
    expect(diagnostics.filter((d) => d.result === "Anomalous").map((d) => d.id)).toEqual([
      "DG-0247",
      "DG-0245",
    ]);
  });
});
