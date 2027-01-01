import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BrainCircuit,
  Car,
  CheckCheck,
  ChevronRight,
  CircleHelp,
  History,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Menu,
  Settings,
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






const nav = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/vehicle", label: "Vehicle", icon: Car },
  { to: "/diagnostics", label: "AI Diagnostics", icon: BrainCircuit },
  { to: "/anomalies", label: "Anomaly Detection", icon: Activity },
  { to: "/history", label: "Diagnostic History", icon: History },
  { to: "/recommendations", label: "Recommendations", icon: Lightbulb },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;
export const VehicleContext = createContext<{
  vehicle: string;
  setVehicle: (vehicle: string) => void;
}>({
  vehicle: "McLaren 570S",
  setVehicle: () => {},
});
function VehiclePicker() {
  const { vehicle, setVehicle } = useContext(VehicleContext);
  return (
    <Select value={vehicle} onValueChange={setVehicle}>
      <SelectTrigger aria-label="Select vehicle" className="vehicle-select">
        <Car size={16} />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="McLaren 570S">McLaren 570S</SelectItem>
        <SelectItem value="Ferrari LaFerrari">Ferrari LaFerrari</SelectItem>
      </SelectContent>
    </Select>
  );
}
export function DashboardShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [vehicle, setVehicle] = useState("McLaren 570S");
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  const [help, setHelp] = useState(false);
  const [ended, setEnded] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const current = nav.find((n) => n.to === path) ?? nav[0];
  return (
    <VehicleContext.Provider value={{ vehicle, setVehicle }}>
      <div className="dashboard-app" data-testid={ready ? "dashboard-ready" : "dashboard-loading"}>
        <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
          <Link to="/" className="brand">
            <div className="brand-mark">
              <Activity size={24} />
            </div>
            <span>
              Auto<span className="text-primary">Seer</span>
              <small>AUTOMOTIVE INTELLIGENCE</small>
            </span>
          </Link>
          <div className="nav-label">WORKSPACE</div>
          <nav aria-label="Main navigation">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`nav-item ${path === n.to ? "active" : ""}`}
                onClick={() => setOpen(false)}
              >
                <n.icon size={19} />
                <span>{n.label}</span>
                {n.to === "/anomalies" && <span className="nav-count">2</span>}
              </Link>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <div className="assistant-card">
              <div className="assistant-icon">
                <Sparkles size={20} />
              </div>
              <h3>Your car. Understood.</h3>
              <p>
                A little intelligence.
                <br />A lot more peace of mind.
              </p>
              <Link to="/diagnostics">
                Explore AI diagnostics <ArrowUpRight size={14} />
              </Link>
            </div>
            <button className="help-button" onClick={() => setHelp(true)}>
              <CircleHelp size={18} /> Help & getting started <ArrowUpRight size={14} />
            </button>
            <div className="profile">
              <div className="avatar">AL</div>
              <div>
                <strong>Asma Louhmme</strong>
                <small>Demo workspace</small>
              </div>
              <button aria-label="End demo session" onClick={() => setEnded(true)}>
                <LogOut size={17} />
              </button>
            </div>
          </div>
        </aside>
        {open && (
          <button
            className="mobile-backdrop"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
          />
        )}
        <div className="main-shell">
          <header className="topbar">
            <div className="breadcrumb">
              <button
                className="mobile-menu"
                aria-label="Open navigation"
                onClick={() => setOpen(!open)}
              >
                <Menu size={22} />
              </button>
              <span>Workspace</span>
              <ChevronRight size={14} />
              <strong>{current.label}</strong>
            </div>
            <div className="topbar-actions">
              <span className="mode-badge">
                <span /> Simulation mode
              </span>
              <span className="top-divider" />
              <button
                className="notification-button"
                aria-label="Notifications"
                onClick={() => setNotice(true)}
              >
                <Bell size={19} />
                <i />
              </button>
              <button
                className="avatar small"
                aria-label="Profile settings"
                onClick={() => setHelp(true)}
              >
                AL
              </button>
            </div>
          </header>
          <main className="page-content">{children}</main>
          <footer className="footer">
            <span>© 2026 AutoSeer. Built for the road ahead.</span>
            <span>
              <span className="status-dot" /> Demonstration environment{" "}
              <span className="footer-divider">|</span> v1.0.0
            </span>
          </footer>
        </div>
        <Dialog open={notice} onOpenChange={setNotice}>
          <DialogContent>
            <DialogTitle>Recent notifications</DialogTitle>
            <DialogDescription>
              Recorded demonstration alerts — not live vehicle readings.
            </DialogDescription>
            <div className="notice-row">
              <TriangleAlert />
              Coolant temperature variation · Jun 17
            </div>
            <div className="notice-row">
              <CheckCheck />
              Latest sample diagnostic completed · Jun 18
            </div>
          </DialogContent>
        </Dialog>
        <Dialog open={help} onOpenChange={setHelp}>
          <DialogContent>
            <DialogTitle>Welcome to AutoSeer</DialogTitle>
            <DialogDescription>
              Explore your demo vehicle, review recorded diagnostic samples and understand unusual
              patterns. No physical OBD device or AI service is connected. Your profile is a
              demonstration profile.
            </DialogDescription>
            <Link className="primary-button" to="/diagnostics" onClick={() => setHelp(false)}>
              Explore diagnostics <ArrowRight size={16} />
            </Link>
          </DialogContent>
        </Dialog>
        <Dialog open={ended} onOpenChange={setEnded}>
          <DialogContent>
            <DialogTitle>Demo session ended</DialogTitle>
            <DialogDescription>
              No account was signed in. You can return to the demonstration whenever you like.
            </DialogDescription>
            <button className="primary-button" onClick={() => setEnded(false)}>
              Return to demo
            </button>
          </DialogContent>
        </Dialog>
      </div>
    </VehicleContext.Provider>
  );
}
export function Intro({
  title,
  description,
  action = true,
}: {
  title: string;
  description: string;
  action?: boolean;
}) {
  return (
    <div className="page-intro">
      <div>
        <div className="eyebrow">YOUR VEHICLE, AT A GLANCE</div>
        <h1>
          {title}
          <span className="title-dot">.</span>
        </h1>
        <p>{description}</p>
      </div>
      <div className="intro-actions">
        <VehiclePicker />
        {action && (
          <Link to="/diagnostics" className="primary-button">
            <Sparkles size={16} /> Run AI Diagnosis
          </Link>
        )}
      </div>
    </div>
  );
}
export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`panel ${className}`}>{children}</section>;
}
export function Pill({ children, warning = false }: { children: ReactNode; warning?: boolean }) {
  return (
    <span className={`pill ${warning ? "warning" : ""}`}>
      <span />
      {children}
    </span>
  );
}
