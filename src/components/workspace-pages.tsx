import { useContext, useEffect, useState } from "react";

import {
  BrainCircuit,
  Check,
  ChevronRight,
  CircleHelp,
  Cpu,
  Lightbulb,
  LoaderCircle,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import forest from "@/assets/mclaren-forest.png.asset.json";
import ferrari from "@/assets/ferrari-studio.png.asset.json";
import obd from "@/assets/obd-connection.png.asset.json";
import { diagnostics, filterDiagnostics } from "./demo-data";

import { VehicleContext, Intro, Panel, Pill } from "./dashboard";
export function DiagnosticTable({
  compact = false,
  query = "",
  severity = "all",
  date = "all",
}: {
  compact?: boolean;
  query?: string;
  severity?: string;
  date?: string;
}) {
  const [selected, setSelected] = useState<(typeof diagnostics)[number] | null>(null);
  const rows = filterDiagnostics(query, severity, date);
  return (
    <>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>DIAGNOSTIC</th>
              <th>DATE</th>
              {!compact && <th>VEHICLE</th>}
              <th>AI RESULT</th>
              <th>SCORE</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {(compact ? rows.slice(0, 3) : rows).map((d) => (
              <tr key={d.id}>
                <td>
                  <span className="diagnostic-id">
                    <Cpu size={14} />
                    {d.id}
                  </span>
                </td>
                <td>{d.date.replace(", 2026", "")}</td>
                {!compact && <td>{d.vehicle}</td>}
                <td>
                  <Pill warning={d.result === "Anomalous"}>{d.result}</Pill>
                </td>
                <td>{d.score.toFixed(2)}</td>
                <td>
                  <button
                    className="table-detail"
                    aria-label={`View ${d.id}`}
                    onClick={() => setSelected(d)}
                  >
                    <ChevronRight size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="empty-state">No diagnostics match these filters.</p>}
      </div>
      <Dialog open={selected !== null} onOpenChange={(v) => !v && setSelected(null)}>
        <DialogContent>
          <DialogTitle>Diagnostic {selected?.id}</DialogTitle>
          <DialogDescription>
            Recorded sample · {selected?.date} · {selected?.vehicle}
          </DialogDescription>
          <Pill warning={selected?.result === "Anomalous"}>{selected?.result}</Pill>
          <p>Anomaly score: {selected?.score}</p>
          <p>{selected?.observation}</p>
          <small className="text-muted-foreground">
            This sample is not a live AI result or a confirmed failure.
          </small>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function VehiclePage() {
  const { vehicle } = useContext(VehicleContext);
  return (
    <>
      <Intro title="Your vehicle" description="The details behind every journey." />
      <Panel className="vehicle-page-card">
        <img src={vehicle === "McLaren 570S" ? forest.url : ferrari.url} alt={vehicle} />
        <div>
          <div className="eyebrow">DEMONSTRATION VEHICLE</div>
          <h2>{vehicle}</h2>
          <Pill>Simulation mode</Pill>
          <div className="vehicle-details">
            <div>
              <small>Model year</small>
              <strong>2020 · sample</strong>
            </div>
            <div>
              <small>Vehicle identifier</small>
              <strong>DEMO-001</strong>
            </div>
            <div>
              <small>Mileage</small>
              <strong>24,850 km · sample</strong>
            </div>
            <div>
              <small>Last diagnostic</small>
              <strong>Jun 18, 2026 · sample</strong>
            </div>
          </div>
        </div>
      </Panel>
      <Panel className="connection-panel">
        <img src={obd.url} alt="OBD diagnostic connector" loading="lazy" />
        <div>
          <div className="eyebrow">FROM DATA TO UNDERSTANDING</div>
          <h2>Your vehicle. Connected.</h2>
          <p>
            No OBD device is connected. This workspace displays recorded demonstration data. A
            compatible device and a diagnostic API are required for actual monitoring.
          </p>
          <Pill warning>OBD disconnected</Pill>
        </div>
      </Panel>
    </>
  );
}
export function DiagnosticsPage() {
  const [rpm, setRpm] = useState("2400");
  const [temp, setTemp] = useState("92");
  const [voltage, setVoltage] = useState("13.8");
  const [state, setState] = useState("idle");
  useEffect(() => {
    if (state !== "loading") return;
    const timer = setTimeout(() => setState("done"), 1400);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <>
      <Intro
        title="AI Diagnostics"
        description="Turn vehicle data into understandable insights."
        action={false}
      />
      <div className="demo-note">
        <CircleHelp size={16} />
        No AI service is connected. Preview a recorded example; your inputs are not analyzed.
      </div>
      <div className="diagnosis-grid">
        <Panel className="form-panel">
          <div className="panel-heading">
            <div>
              <h3>Vehicle parameters</h3>
              <p>Example inputs for a future diagnostic connection.</p>
            </div>
            <Cpu className="text-primary" size={22} />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setState("loading");
            }}
          >
            <label>
              Engine speed <span>RPM</span>
              <input
                type="number"
                min="0"
                max="15000"
                required
                value={rpm}
                onChange={(e) => setRpm(e.target.value)}
              />
            </label>
            <label>
              Coolant temperature <span>°C</span>
              <input
                type="number"
                min="-40"
                max="180"
                required
                value={temp}
                onChange={(e) => setTemp(e.target.value)}
              />
            </label>
            <label>
              Battery voltage <span>V</span>
              <input
                type="number"
                min="0"
                max="30"
                step="0.1"
                required
                value={voltage}
                onChange={(e) => setVoltage(e.target.value)}
              />
            </label>
            <button className="primary-button" disabled={state === "loading"}>
              {state === "loading" ? (
                <LoaderCircle className="spin" size={17} />
              ) : (
                <Sparkles size={17} />
              )}
              {state === "loading" ? "Loading recorded sample…" : "Preview sample diagnosis"}
            </button>
          </form>
        </Panel>
        <Panel className="result-panel">
          {state === "done" ? (
            <>
              <div className="eyebrow">RECORDED EXAMPLE · NOT AN AI PREDICTION</div>
              <div className="result-icon">
                <ShieldCheck size={38} />
              </div>
              <h2>No unusual pattern</h2>
              <Pill>Normal</Pill>
              <div className="result-score">
                0.12 <small>sample anomaly score</small>
              </div>
              <p>
                The recorded example falls within its baseline across engine speed, coolant
                temperature and battery voltage.
              </p>
              <div className="next-action">
                <Lightbulb size={18} />
                <span>
                  Continue routine maintenance. This example does not assess your actual vehicle or
                  the inputs above.
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="result-icon">
                <BrainCircuit size={42} />
              </div>
              <h2>{state === "loading" ? "Preparing your preview" : "Clarity starts with data"}</h2>
              <p>
                {state === "loading"
                  ? "Loading the fixed diagnostic demonstration."
                  : "Preview an example to explore how diagnostic insights will appear here."}
              </p>
              <small>Real analysis will be available after connecting your AI service.</small>
            </>
          )}
        </Panel>
      </div>
    </>
  );
}
export function HistoryPage({ anomalies = false }: { anomalies?: boolean }) {
  const [query, setQuery] = useState("");
  const [severity, setSeverity] = useState("all");
  const [date, setDate] = useState("all");
  return (
    <>
      <Intro
        title={anomalies ? "Anomaly Detection" : "Diagnostic History"}
        description={
          anomalies
            ? "Understand unusual patterns before taking the next step."
            : "Every analysis. One clear timeline."
        }
      />
      <div className="demo-note">
        <CircleHelp size={16} />
        Recorded demonstration results. An anomaly is not a confirmed mechanical failure.
      </div>
      {anomalies && (
        <div className="anomaly-cards">
          {diagnostics
            .filter((d) => d.result === "Anomalous")
            .map((d) => (
              <Panel key={d.id}>
                <TriangleAlert className="warning-text" size={23} />
                <h3>{d.id === "DG-0247" ? "Coolant temperature" : "Battery voltage"}</h3>
                <Pill warning>{d.severity} severity</Pill>
                <p>{d.observation}</p>
                <div className="stat-foot">
                  <span>Score {d.score}</span>
                  <span>
                    {d.date} · {d.status}
                  </span>
                </div>
              </Panel>
            ))}
        </div>
      )}
      <Panel>
        <div className="filter-row">
          <div className="search-box">
            <Search size={17} />
            <input
              aria-label="Search diagnostics"
              placeholder="Search diagnostics…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Select value={severity} onValueChange={setSeverity}>
            <SelectTrigger aria-label="Filter severity">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All severities</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Select value={date} onValueChange={setDate}>
            <SelectTrigger aria-label="Filter date">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All dates</SelectItem>
              {diagnostics.map((d) => (
                <SelectItem key={d.id} value={d.date}>
                  {d.date}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <DiagnosticTable
          query={query || (anomalies ? "Anomalous" : "")}
          severity={severity}
          date={date}
        />
      </Panel>
    </>
  );
}
export function RecommendationsPage() {
  const [reviewed, setReviewed] = useState<string[]>([]);
  return (
    <>
      <Intro
        title="Recommendations"
        description="Thoughtful next steps, grounded in your diagnostic samples."
      />
      <div className="demo-note">
        <Lightbulb size={16} />
        Suggestions are tied to recorded observations, not confirmed faults.
      </div>
      <div className="recommendation-list">
        {diagnostics
          .filter((d) => d.result === "Anomalous")
          .map((d) => (
            <Panel key={d.id}>
              <div className="recommendation-top">
                <div className="stat-icon orange">
                  <Lightbulb size={22} />
                </div>
                <Pill warning>{d.severity} priority</Pill>
              </div>
              <h2>
                {d.id === "DG-0247" ? "Inspect the cooling system" : "Check battery connections"}
              </h2>
              <p>{d.observation}</p>
              <div className="recommendation-bottom">
                <span>
                  Based on {d.id} · {d.date}
                </span>
                <button
                  className={reviewed.includes(d.id) ? "secondary-button" : "primary-button"}
                  onClick={() =>
                    setReviewed((r) =>
                      r.includes(d.id) ? r.filter((id) => id !== d.id) : [...r, d.id],
                    )
                  }
                >
                  <Check size={15} />
                  {reviewed.includes(d.id) ? "Reviewed · undo" : "Mark as reviewed"}
                </button>
              </div>
            </Panel>
          ))}
      </div>
      <p className="session-note">Review status is kept for this page session only.</p>
    </>
  );
}
export function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [alerts, setAlerts] = useState(true);
  const [summary, setSummary] = useState(false);
  return (
    <>
      <Intro title="Settings" description="Make this workspace feel like yours." action={false} />
      <Panel className="settings-panel">
        <h3>Demo profile</h3>
        <p className="text-muted-foreground">
          These preferences apply to this session only. No account is connected.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
          }}
        >
          <label>
            Display name
            <input defaultValue="Asma Louhmme" required />
          </label>
          <label>
            Vehicle identifier
            <input defaultValue="DEMO-001" required />
          </label>
          <div className="switch-row">
            <div>
              <strong>Vehicle alerts</strong>
              <small>Display important diagnostic observations.</small>
            </div>
            <Switch aria-label="Vehicle alerts" checked={alerts} onCheckedChange={setAlerts} />
          </div>
          <div className="switch-row">
            <div>
              <strong>Diagnostic summaries</strong>
              <small>Enable summary preference for a future connection.</small>
            </div>
            <Switch
              aria-label="Diagnostic summaries"
              checked={summary}
              onCheckedChange={setSummary}
            />
          </div>
          <p className="text-muted-foreground">Interface language</p>
          <p>English · demonstration interface</p>
          <button className="primary-button">
            {saved ? <Check size={16} /> : <Settings size={16} />}
            {saved ? "Session preferences saved" : "Save session preferences"}
          </button>
          {saved && (
            <p role="status" className="text-primary">
              Preferences saved for this page session. Nothing was sent or stored.
            </p>
          )}
        </form>
      </Panel>
    </>
  );
}
