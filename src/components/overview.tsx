import { useContext, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  CircleHelp,
  Cpu,
  PlugZap,
  ShieldCheck,
  TriangleAlert,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import forest from "@/assets/mclaren-forest.png.asset.json";
import ferrari from "@/assets/ferrari-studio.png.asset.json";

import { healthData } from "./demo-data";

import { VehicleContext, Intro, Panel } from "./dashboard";
import { DiagnosticTable } from "./workspace-pages";
export function Overview() {
  const { vehicle } = useContext(VehicleContext);
  const reduced = useReducedMotion();
  const [range, setRange] = useState("7");
  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Intro title="Overview" description="A smarter perspective on your vehicle's health." />
      <section className="vehicle-hero">
        <img
          className="hero-photo"
          src={vehicle === "McLaren 570S" ? forest.url : ferrari.url}
          alt={
            vehicle === "McLaren 570S"
              ? "Red McLaren 570S on a road beneath crimson trees"
              : "Red Ferrari LaFerrari in a dark studio"
          }
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-kicker">
            <span /> INTELLIGENCE IN MOTION
          </span>
          <h2>
            Every detail.
            <br />A clearer picture.
          </h2>
          <p>
            Know your vehicle. Anticipate the unexpected.
            <br />
            Drive with confidence.
          </p>
          <Link to="/vehicle" className="hero-link">
            Explore your vehicle <ArrowRight size={17} />
          </Link>
        </div>
        <div className="hero-vehicle">
          <span>YOUR SELECTED VEHICLE</span>
          <strong>{vehicle}</strong>
          <small>
            2020 <span>•</span>{" "}
            {vehicle === "McLaren 570S" ? "3.8L V8 Twin-Turbo" : "6.3L V12 Hybrid"}
          </small>
        </div>
        <div className="hero-tag">
          <ShieldCheck size={14} /> A smarter journey starts here
        </div>
      </section>
      <div className="section-caption">
        <span>
          <span className="status-dot" /> VEHICLE HEALTH SNAPSHOT
        </span>
        <small>
          Sample data · June 18, 2026 <CircleHelp size={13} />
        </small>
      </div>
      <div className="stats-grid">
        <Panel>
          <div className="stat-heading">
            <span>Vehicle Health Score</span>
            <div className="stat-icon">
              <ShieldCheck size={19} />
            </div>
          </div>
          <div className="stat-value">
            96<span>/100</span>
            <svg className="mini-line" viewBox="0 0 100 35">
              <path d="M0 30 L15 23 L28 26 L40 14 L52 18 L65 9 L78 12 L100 2" />
            </svg>
          </div>
          <div className="stat-foot">
            <span className="text-primary">
              <ArrowUpRight size={13} /> +4 points
            </span>
            <span>vs. previous sample</span>
          </div>
        </Panel>
        <Panel>
          <div className="stat-heading">
            <span>AI Anomaly Status</span>
            <div className="stat-icon">
              <BrainCircuit size={19} />
            </div>
          </div>
          <div className="stat-value status-value">
            Normal{" "}
            <span className="normal-check">
              <Check size={17} />
            </span>
          </div>
          <div className="stat-foot">
            <span className="text-primary status-dot" />
            <span>No unusual patterns in latest sample</span>
          </div>
        </Panel>
        <Panel>
          <div className="stat-heading">
            <span>Total Diagnostics</span>
            <div className="stat-icon blue">
              <Cpu size={19} />
            </div>
          </div>
          <div className="stat-value">
            248<span className="stat-label">recorded samples</span>
          </div>
          <div className="stat-foot">
            <span className="text-primary">
              <ArrowUpRight size={13} /> 12 this month
            </span>
            <span>Demo total</span>
          </div>
        </Panel>
        <Panel>
          <div className="stat-heading">
            <span>Detected Anomalies</span>
            <div className="stat-icon orange">
              <TriangleAlert size={19} />
            </div>
          </div>
          <div className="stat-value">
            02<span className="stat-label warning-text">Require your attention</span>
          </div>
          <div className="stat-foot">
            <Link to="/anomalies">
              Review anomalies <ArrowRight size={13} />
            </Link>
            <span>Sample alerts</span>
          </div>
        </Panel>
      </div>
      <div className="charts-grid">
        <Panel className="health-panel">
          <div className="panel-heading">
            <div>
              <h3>Vehicle health evolution</h3>
              <p>Your vehicle's health, over time.</p>
            </div>
            <Select value={range} onValueChange={setRange}>
              <SelectTrigger aria-label="Health chart period" className="period-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="3">Last 3 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="chart-legend">
            <span>
              <i /> Health score
            </span>
            <small>Sample trend</small>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={range === "7" ? healthData : healthData.slice(-3)}
                margin={{ left: -25, right: 10, top: 8, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="healthFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.23} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" vertical={false} strokeDasharray="3 5" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  dy={12}
                />
                <YAxis
                  domain={[60, 100]}
                  ticks={[60, 70, 80, 90, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="health"
                  stroke="var(--primary)"
                  strokeWidth={2.5}
                  fill="url(#healthFill)"
                  isAnimationActive={!reduced}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-insight">
            <ArrowUpRight size={15} />
            <span>A steady improvement in your sample health score.</span>
          </div>
        </Panel>
        <Panel>
          <div className="panel-heading">
            <div>
              <h3>Anomaly trend</h3>
              <p>Unusual patterns. Made visible.</p>
            </div>
            <Activity size={18} className="text-muted-foreground" />
          </div>
          <div className="anomaly-summary">
            <strong>0.12</strong>
            <span>
              <ArrowDownRight size={14} /> Low anomaly score
            </span>
          </div>
          <div className="bar-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={range === "7" ? healthData : healthData.slice(-3)}
                margin={{ left: -25, top: 5, right: 0 }}
              >
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 5" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{ background: "var(--card)", border: "1px solid var(--border)" }}
                />
                <Bar
                  dataKey="anomaly"
                  fill="var(--primary)"
                  fillOpacity={0.65}
                  radius={[4, 4, 0, 0]}
                  barSize={21}
                  isAnimationActive={!reduced}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-insight muted-insight">
            <span className="status-dot" />
            Lower scores indicate fewer unusual patterns.
          </div>
        </Panel>
      </div>
      <div className="bottom-grid">
        <Panel>
          <div className="panel-heading">
            <div>
              <h3>Latest diagnostics</h3>
              <p>A closer look at your recent analyses.</p>
            </div>
            <Link to="/history" className="text-link">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <DiagnosticTable compact />
        </Panel>
        <Panel>
          <div className="panel-heading">
            <div>
              <h3>Recent alerts</h3>
              <p>What deserves a little attention.</p>
            </div>
            <span className="alert-count">2</span>
          </div>
          <div className="alert-item">
            <div className="stat-icon orange">
              <TriangleAlert size={17} />
            </div>
            <div>
              <h4>Coolant temperature variation</h4>
              <p>Outside the sample baseline. Inspection suggested.</p>
              <small>
                Jun 17, 2026 <span>•</span> Medium priority
              </small>
            </div>
          </div>
          <div className="alert-item">
            <div className="stat-icon blue">
              <Zap size={17} />
            </div>
            <div>
              <h4>Battery voltage fluctuation</h4>
              <p>A brief variation in the recorded sample.</p>
              <small>
                Jun 15, 2026 <span>•</span> Low priority
              </small>
            </div>
          </div>
          <Link to="/recommendations" className="recommend-link">
            View recommendations <ArrowRight size={15} />
          </Link>
        </Panel>
      </div>
      <div className="demo-note">
        <PlugZap size={15} />
        <span>
          You're viewing simulation data. Connect a compatible OBD device and diagnostic service to
          see real vehicle insights.
        </span>
        <Link to="/vehicle">
          Learn more <ArrowUpRight size={13} />
        </Link>
      </div>
    </motion.div>
  );
}
