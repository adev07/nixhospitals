import { useState, useMemo } from "react";

/* ── MOCK DATA ── */
const STATS = {
  hospitals: 6, doctors: 4, treatments: 7,
  leads: 142, leadsToday: 18,
  appointments: 89, appointmentsToday: 7,
  revenue: "₹24.8L", revenueGrowth: "+14%",
  conversionRate: "34%",
};

const LEADS = [
  { id: "lead-001", name: "Hamad Al-Rashidi", phone: "+974501234", country: "Qatar", treatment: "CABG Surgery", hospital: "Apollo Chennai", status: "new", source: "website", createdAt: "2024-04-10T09:12:00Z" },
  { id: "lead-002", name: "Sarah Thompson", phone: "+447712345678", country: "UK", treatment: "Valve Replacement", hospital: "Narayana Bangalore", status: "contacted", source: "website", createdAt: "2024-04-10T07:45:00Z" },
  { id: "lead-003", name: "Robert Mensah", phone: "+233244123456", country: "Ghana", treatment: "CABG + Valve", hospital: "Medanta Gurgaon", status: "converted", source: "whatsapp", createdAt: "2024-04-09T14:22:00Z" },
  { id: "lead-004", name: "Ahmed Al-Farsi", phone: "+96897654321", country: "Oman", treatment: "Knee Replacement", hospital: "Fortis Gurgaon", status: "new", source: "referral", createdAt: "2024-04-10T11:05:00Z" },
  { id: "lead-005", name: "Nguyen Thanh", phone: "+84912345678", country: "Vietnam", treatment: "IVF", hospital: "Apollo Chennai", status: "closed", source: "website", createdAt: "2024-04-08T08:30:00Z" },
  { id: "lead-006", name: "Fatima Al-Zaabi", phone: "+97150123456", country: "UAE", treatment: "BMT", hospital: "Apollo Chennai", status: "contacted", source: "website", createdAt: "2024-04-10T06:18:00Z" },
  { id: "lead-007", name: "James Okafor", phone: "+2348012345678", country: "Nigeria", treatment: "Heart Bypass", hospital: "Narayana Bangalore", status: "new", source: "website", createdAt: "2024-04-10T12:40:00Z" },
];

const APPOINTMENTS = [
  { id: "appt-001", name: "Hamad Al-Rashidi", country: "Qatar", doctor: "Dr. K. M. Cherian", hospital: "Apollo Chennai", type: "in-person", treatment: "CABG", date: "2024-04-18", fee: 2000, status: "confirmed", confirmCode: "APT17001" },
  { id: "appt-002", name: "Sarah Thompson", country: "UK", doctor: "Dr. Devi Shetty", hospital: "Narayana Health", type: "video", treatment: "Valve Replacement", date: "2024-04-15", fee: 1200, status: "pending", confirmCode: "APT17002" },
  { id: "appt-003", name: "Ahmed Al-Farsi", country: "Oman", doctor: "Dr. K. M. Cherian", hospital: "Apollo Chennai", type: "in-person", treatment: "Cardiac Consult", date: "2024-04-20", fee: 2000, status: "confirmed", confirmCode: "APT17003" },
  { id: "appt-004", name: "Fatima Al-Zaabi", country: "UAE", doctor: "Dr. Anita Krishnan", hospital: "Apollo Chennai", type: "video", treatment: "BMT Consult", date: "2024-04-14", fee: 1500, status: "completed", confirmCode: "APT17004" },
  { id: "appt-005", name: "James Okafor", country: "Nigeria", doctor: "Dr. Naresh Trehan", hospital: "Medanta Gurgaon", type: "in-person", treatment: "CABG", date: "2024-04-22", fee: 3000, status: "cancelled", confirmCode: "APT17005" },
];

const HOSPITALS = [
  { id: "hosp-001", name: "Apollo Hospitals", city: "Chennai", beds: 700, rating: 4.9, accreditation: ["JCI","NABH","NABL"], featured: true, status: "active", leads: 48 },
  { id: "hosp-002", name: "Fortis Memorial", city: "Gurgaon", beds: 1000, rating: 4.8, accreditation: ["JCI","NABH"], featured: false, status: "active", leads: 29 },
  { id: "hosp-003", name: "Kokilaben Hospital", city: "Mumbai", beds: 750, rating: 4.8, accreditation: ["JCI","NABH","ISO 9001"], featured: false, status: "active", leads: 22 },
  { id: "hosp-004", name: "Max Hospital", city: "Delhi", beds: 500, rating: 4.7, accreditation: ["NABH","NABL"], featured: false, status: "active", leads: 18 },
  { id: "hosp-005", name: "Narayana Health", city: "Bangalore", beds: 1400, rating: 4.9, accreditation: ["JCI","NABH"], featured: true, status: "active", leads: 35 },
  { id: "hosp-006", name: "Medanta Medicity", city: "Gurgaon", beds: 1250, rating: 4.8, accreditation: ["JCI","NABH","NABL"], featured: false, status: "active", leads: 31 },
];

const DOCTORS = [
  { id: "doc-001", name: "Dr. K. M. Cherian", specialty: "Cardiothoracic Surgery", hospital: "Apollo Chennai", experience: 40, rating: 5.0, reviews: 842, status: "active", consultFee: 2000 },
  { id: "doc-002", name: "Dr. Devi Shetty", specialty: "Cardiac Surgery", hospital: "Narayana Health", experience: 35, rating: 5.0, reviews: 1240, status: "active", consultFee: 1800 },
  { id: "doc-003", name: "Dr. Naresh Trehan", specialty: "Cardiothoracic Surgery", hospital: "Medanta Gurgaon", experience: 45, rating: 4.9, reviews: 980, status: "active", consultFee: 3000 },
  { id: "doc-004", name: "Dr. Anita Krishnan", specialty: "Oncology / BMT", hospital: "Apollo Chennai", experience: 22, rating: 4.9, reviews: 620, status: "active", consultFee: 2500 },
];

const TREATMENTS = [
  { id: "treat-001", name: "Coronary Artery Bypass Graft", category: "Cardiac Surgery", costMin: 280000, successRate: 98.2, hospitals: 4, popular: true, status: "active" },
  { id: "treat-002", name: "Heart Valve Replacement", category: "Cardiac Surgery", costMin: 320000, successRate: 97.8, hospitals: 3, popular: true, status: "active" },
  { id: "treat-003", name: "Total Knee Replacement", category: "Orthopedics", costMin: 250000, successRate: 96.8, hospitals: 3, popular: true, status: "active" },
  { id: "treat-004", name: "Bone Marrow Transplant", category: "Oncology", costMin: 1200000, successRate: 78.4, hospitals: 2, popular: false, status: "active" },
  { id: "treat-005", name: "IVF Treatment", category: "Fertility", costMin: 110000, successRate: 62.5, hospitals: 3, popular: true, status: "active" },
  { id: "treat-006", name: "Lung Cancer Surgery", category: "Oncology", costMin: 500000, successRate: 91.5, hospitals: 2, popular: false, status: "active" },
  { id: "treat-007", name: "Robotic Prostatectomy", category: "Robotic Surgery", costMin: 450000, successRate: 94.7, hospitals: 3, popular: false, status: "active" },
];

const REVIEWS_DATA = [
  { id: "rev-001", patient: "Hamad Al-Rashidi", country: "Qatar", rating: 5, doctor: "Dr. K. M. Cherian", hospital: "Apollo Chennai", treatment: "CABG", date: "2024-03-10", status: "approved", helpful: 94 },
  { id: "rev-002", patient: "Sarah Thompson", country: "UK", rating: 5, doctor: "Dr. Devi Shetty", hospital: "Narayana Health", treatment: "Valve Replacement", date: "2024-01-18", status: "approved", helpful: 67 },
  { id: "rev-003", patient: "Robert Mensah", country: "Ghana", rating: 5, doctor: "Dr. K. M. Cherian", hospital: "Apollo Chennai", treatment: "CABG + Valve", date: "2023-11-22", status: "approved", helpful: 112 },
  { id: "rev-004", patient: "Anon User", country: "India", rating: 2, doctor: "Dr. Naresh Trehan", hospital: "Medanta Gurgaon", treatment: "Cardiac Consult", date: "2024-04-01", status: "pending", helpful: 3 },
  { id: "rev-005", patient: "Nguyen Thanh", country: "Vietnam", rating: 4, doctor: "Dr. K. M. Cherian", hospital: "Apollo Chennai", treatment: "Knee Replacement", date: "2024-02-14", status: "approved", helpful: 43 },
];

/* ── TOKENS ── */
const C = {
  sidebar: "#0f172a", sidebarText: "#94a3b8", sidebarActive: "#1e293b",
  orange: "#f97316", orangeLight: "#fff7ed",
  blue: "#3b82f6", blueLight: "#eff6ff",
  green: "#22c55e", greenLight: "#f0fdf4",
  red: "#ef4444", redLight: "#fef2f2",
  amber: "#f59e0b", amberLight: "#fffbeb",
  purple: "#8b5cf6", purpleLight: "#f5f3ff",
  border: "#e2e8f0", bg: "#f8fafc", white: "#fff",
  text: "#0f172a", muted: "#64748b", faint: "#94a3b8",
};

/* ── STATUS CONFIGS ── */
const LEAD_STATUS = {
  new:       { label: "New",       bg: C.blueLight,   color: C.blue,   dot: C.blue },
  contacted: { label: "Contacted", bg: C.amberLight,  color: C.amber,  dot: C.amber },
  converted: { label: "Converted", bg: C.greenLight,  color: "#16a34a", dot: C.green },
  closed:    { label: "Closed",    bg: "#f1f5f9",     color: C.muted,  dot: C.faint },
};
const APPT_STATUS = {
  pending:   { label: "Pending",   bg: C.amberLight,  color: C.amber },
  confirmed: { label: "Confirmed", bg: C.greenLight,  color: "#16a34a" },
  completed: { label: "Completed", bg: C.blueLight,   color: C.blue },
  cancelled: { label: "Cancelled", bg: C.redLight,    color: C.red },
};
const REV_STATUS = {
  approved: { label: "Approved", bg: C.greenLight, color: "#16a34a" },
  pending:  { label: "Pending",  bg: C.amberLight, color: C.amber },
  rejected: { label: "Rejected", bg: C.redLight,   color: C.red },
};

/* ── MICRO COMPONENTS ── */
const Badge = ({ label, bg, color }) => (
  <span style={{ background: bg, color, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>{label}</span>
);

const Dot = ({ color }) => (
  <span style={{ width: 7, height: 7, borderRadius: "50%", background: color, display: "inline-block", marginRight: 5, flexShrink: 0 }} />
);

const Card = ({ children, style = {} }) => (
  <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 10, padding: 18, ...style }}>{children}</div>
);

const IconBtn = ({ children, onClick, title, variant = "ghost" }) => {
  const styles = {
    ghost:   { background: "transparent", color: C.muted,  border: "none" },
    danger:  { background: "transparent", color: C.red,    border: "none" },
    success: { background: "transparent", color: C.green,  border: "none" },
    primary: { background: C.orange,      color: C.white,  border: "none" },
  };
  return (
    <button title={title} onClick={onClick} style={{ ...styles[variant], borderRadius: 6, padding: "5px 8px", fontSize: 13, cursor: "pointer", lineHeight: 1 }}>
      {children}
    </button>
  );
};

const TH = ({ children, w }) => (
  <th style={{ padding: "9px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: ".06em", whiteSpace: "nowrap", borderBottom: `2px solid ${C.border}`, background: "#f8fafc", width: w }}>{children}</th>
);
const TD = ({ children, style = {} }) => (
  <td style={{ padding: "11px 14px", fontSize: 13, color: C.text, borderBottom: `1px solid ${C.border}`, verticalAlign: "middle", ...style }}>{children}</td>
);

const Input = ({ value, onChange, placeholder, style = {} }) => (
  <input value={value} onChange={onChange} placeholder={placeholder}
    style={{ border: `1px solid ${C.border}`, borderRadius: 6, padding: "7px 11px", fontSize: 13, color: C.text, background: C.white, outline: "none", ...style }} />
);

const Select = ({ value, onChange, children, style = {} }) => (
  <select value={value} onChange={onChange}
    style={{ border: `1px solid ${C.border}`, borderRadius: 6, padding: "7px 11px", fontSize: 13, color: C.text, background: C.white, outline: "none", cursor: "pointer", ...style }}>
    {children}
  </select>
);

/* ── NAV ITEMS ── */
const NAV = [
  { key: "dashboard",    label: "Dashboard",    icon: "⊞" },
  { key: "leads",        label: "Leads",        icon: "◎", badge: STATS.leadsToday },
  { key: "appointments", label: "Appointments", icon: "📅", badge: STATS.appointmentsToday },
  { key: "hospitals",    label: "Hospitals",    icon: "🏥" },
  { key: "doctors",      label: "Doctors",      icon: "👨‍⚕️" },
  { key: "treatments",   label: "Treatments",   icon: "💊" },
  { key: "reviews",      label: "Reviews",      icon: "★", badge: REVIEWS_DATA.filter(r => r.status === "pending").length },
  { key: "settings",     label: "Settings",     icon: "⚙" },
];

/* ── DASHBOARD ── */
const Dashboard = () => {
  const recentLeads = [...LEADS].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* KPI row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 14 }}>
        {[
          { label: "Leads Today", val: STATS.leadsToday, sub: `${STATS.leads} total`, icon: "◎", color: C.blue, bg: C.blueLight },
          { label: "Appointments", val: STATS.appointmentsToday, sub: `${STATS.appointments} total`, icon: "📅", color: C.orange, bg: C.orangeLight },
          { label: "Conversion Rate", val: STATS.conversionRate, sub: "leads → booked", icon: "📈", color: C.green, bg: C.greenLight },
          { label: "Revenue (MTD)", val: STATS.revenue, sub: STATS.revenueGrowth + " vs last month", icon: "₹", color: C.purple, bg: C.purpleLight },
          { label: "Hospitals", val: STATS.hospitals, sub: "2 featured", icon: "🏥", color: C.muted, bg: "#f1f5f9" },
          { label: "Doctors", val: STATS.doctors, sub: "all active", icon: "👨‍⚕️", color: C.muted, bg: "#f1f5f9" },
        ].map((kpi, i) => (
          <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 10, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: ".05em" }}>{kpi.label}</span>
              <span style={{ background: kpi.bg, color: kpi.color, borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{kpi.icon}</span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: C.text, lineHeight: 1 }}>{kpi.val}</div>
            <div style={{ fontSize: 11, color: C.faint, marginTop: 4 }}>{kpi.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {/* Lead pipeline */}
        <Card>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 14 }}>Lead Pipeline</div>
          {Object.entries(LEAD_STATUS).map(([key, cfg]) => {
            const count = LEADS.filter(l => l.status === key).length;
            const pct = Math.round((count / LEADS.length) * 100);
            return (
              <div key={key} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                  <span style={{ display: "flex", alignItems: "center" }}><Dot color={cfg.dot} />{cfg.label}</span>
                  <span style={{ fontWeight: 700, color: C.text }}>{count} <span style={{ color: C.faint, fontWeight: 400 }}>({pct}%)</span></span>
                </div>
                <div style={{ height: 6, background: C.border, borderRadius: 3 }}>
                  <div style={{ height: "100%", background: cfg.dot, borderRadius: 3, width: `${pct}%`, transition: "width .4s" }} />
                </div>
              </div>
            );
          })}
        </Card>

        {/* Appointment status */}
        <Card>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 14 }}>Appointments by Status</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {Object.entries(APPT_STATUS).map(([key, cfg]) => {
              const count = APPOINTMENTS.filter(a => a.status === key).length;
              return (
                <div key={key} style={{ background: cfg.bg, borderRadius: 8, padding: "12px 14px" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: cfg.color }}>{count}</div>
                  <div style={{ fontSize: 11, color: cfg.color, marginTop: 2, fontWeight: 600 }}>{cfg.label}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Recent leads */}
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "14px 18px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>Recent Leads</span>
          <span style={{ fontSize: 12, color: C.blue, cursor: "pointer" }}>View all →</span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><TH>Patient</TH><TH>Country</TH><TH>Treatment</TH><TH>Source</TH><TH>Status</TH><TH>Time</TH></tr></thead>
          <tbody>
            {recentLeads.map(l => {
              const st = LEAD_STATUS[l.status];
              const mins = Math.round((Date.now() - new Date(l.createdAt)) / 60000);
              const timeAgo = mins < 60 ? `${mins}m ago` : mins < 1440 ? `${Math.round(mins/60)}h ago` : `${Math.round(mins/1440)}d ago`;
              return (
                <tr key={l.id}>
                  <TD><div style={{ fontWeight: 600 }}>{l.name}</div><div style={{ fontSize: 11, color: C.faint }}>{l.phone}</div></TD>
                  <TD>{l.country}</TD>
                  <TD style={{ maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.treatment}</TD>
                  <TD><span style={{ background: "#f1f5f9", color: C.muted, borderRadius: 20, padding: "2px 9px", fontSize: 11 }}>{l.source}</span></TD>
                  <TD><Badge {...st} /></TD>
                  <TD style={{ color: C.faint, fontSize: 12 }}>{timeAgo}</TD>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      {/* Top hospitals by leads */}
      <Card>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 14 }}>Hospitals by Lead Volume</div>
        {[...HOSPITALS].sort((a, b) => b.leads - a.leads).map((h, i) => {
          const max = Math.max(...HOSPITALS.map(x => x.leads));
          return (
            <div key={h.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: C.faint, width: 14, textAlign: "right", flexShrink: 0 }}>{i + 1}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.text, width: 180, flexShrink: 0 }}>{h.name}</span>
              <div style={{ flex: 1, height: 8, background: C.border, borderRadius: 4 }}>
                <div style={{ height: "100%", background: C.orange, borderRadius: 4, width: `${(h.leads / max) * 100}%` }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: C.text, width: 28, flexShrink: 0, textAlign: "right" }}>{h.leads}</span>
            </div>
          );
        })}
      </Card>
    </div>
  );
};

/* ── LEADS TABLE ── */
const LeadsPage = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [leads, setLeads] = useState(LEADS);

  const filtered = useMemo(() =>
    leads.filter(l =>
      (statusFilter === "all" || l.status === statusFilter) &&
      (l.name.toLowerCase().includes(search.toLowerCase()) || l.country.toLowerCase().includes(search.toLowerCase()) || l.treatment.toLowerCase().includes(search.toLowerCase()))
    ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [leads, search, statusFilter]
  );

  const updateStatus = (id, status) => setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, country, treatment…" style={{ flex: 1, minWidth: 200 }} />
        <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          {Object.entries(LEAD_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </Select>
        <div style={{ display: "flex", gap: 8 }}>
          {Object.entries(LEAD_STATUS).map(([k, v]) => (
            <span key={k} style={{ background: v.bg, color: v.color, borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer", border: statusFilter === k ? `2px solid ${v.color}` : "2px solid transparent" }} onClick={() => setStatusFilter(statusFilter === k ? "all" : k)}>
              <Dot color={v.dot} />{v.label} {leads.filter(l => l.status === k).length}
            </span>
          ))}
        </div>
      </div>
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{filtered.length} leads</span>
          <button style={{ background: C.orange, color: C.white, border: "none", borderRadius: 6, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>+ Add Lead</button>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr><TH>Patient</TH><TH>Country</TH><TH>Treatment</TH><TH>Hospital</TH><TH>Source</TH><TH>Status</TH><TH>Date</TH><TH>Actions</TH></tr></thead>
            <tbody>
              {filtered.map(l => {
                const st = LEAD_STATUS[l.status];
                return (
                  <tr key={l.id} style={{ transition: "background .1s" }}>
                    <TD><div style={{ fontWeight: 600 }}>{l.name}</div><div style={{ fontSize: 11, color: C.faint }}>{l.phone}</div></TD>
                    <TD>{l.country}</TD>
                    <TD style={{ maxWidth: 150, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.treatment}</TD>
                    <TD style={{ fontSize: 12 }}>{l.hospital}</TD>
                    <TD><span style={{ background: "#f1f5f9", color: C.muted, borderRadius: 20, padding: "2px 9px", fontSize: 11 }}>{l.source}</span></TD>
                    <TD>
                      <Select value={l.status} onChange={e => updateStatus(l.id, e.target.value)} style={{ padding: "3px 8px", fontSize: 11, background: st.bg, color: st.color, border: "none", fontWeight: 600 }}>
                        {Object.entries(LEAD_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                      </Select>
                    </TD>
                    <TD style={{ fontSize: 12, color: C.faint }}>{new Date(l.createdAt).toLocaleDateString()}</TD>
                    <TD>
                      <div style={{ display: "flex", gap: 2 }}>
                        <IconBtn title="Call">📞</IconBtn>
                        <IconBtn title="WhatsApp">💬</IconBtn>
                        <IconBtn title="Edit">✏️</IconBtn>
                        <IconBtn title="Delete" variant="danger">🗑</IconBtn>
                      </div>
                    </TD>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

/* ── APPOINTMENTS TABLE ── */
const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState(APPOINTMENTS);
  const [filter, setFilter] = useState("all");

  const filtered = appointments.filter(a => filter === "all" || a.status === filter);
  const updateStatus = (id, status) => setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {["all", ...Object.keys(APPT_STATUS)].map(k => {
          const cfg = k === "all" ? { label: "All", bg: "#f1f5f9", color: C.muted } : APPT_STATUS[k];
          const count = k === "all" ? appointments.length : appointments.filter(a => a.status === k).length;
          return (
            <button key={k} onClick={() => setFilter(k)} style={{ background: filter === k ? (k === "all" ? C.text : cfg.color) : cfg.bg, color: filter === k ? C.white : cfg.color, border: "none", borderRadius: 20, padding: "5px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              {cfg.label} ({count})
            </button>
          );
        })}
      </div>
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr><TH>Code</TH><TH>Patient</TH><TH>Doctor</TH><TH>Type</TH><TH>Date</TH><TH>Fee</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
            <tbody>
              {filtered.map(a => {
                const st = APPT_STATUS[a.status];
                return (
                  <tr key={a.id}>
                    <TD><span style={{ fontFamily: "monospace", fontSize: 12, background: "#f1f5f9", padding: "2px 7px", borderRadius: 4 }}>{a.confirmCode}</span></TD>
                    <TD><div style={{ fontWeight: 600 }}>{a.name}</div><div style={{ fontSize: 11, color: C.faint }}>{a.country}</div></TD>
                    <TD><div style={{ fontSize: 12 }}>{a.doctor}</div><div style={{ fontSize: 11, color: C.faint }}>{a.hospital}</div></TD>
                    <TD>
                      <span style={{ background: a.type === "video" ? C.purpleLight : C.blueLight, color: a.type === "video" ? C.purple : C.blue, borderRadius: 20, padding: "2px 9px", fontSize: 11, fontWeight: 600 }}>
                        {a.type === "video" ? "📹 Video" : "🏥 In-Person"}
                      </span>
                    </TD>
                    <TD style={{ fontSize: 12 }}>{new Date(a.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</TD>
                    <TD><span style={{ fontWeight: 700 }}>₹{a.fee.toLocaleString()}</span></TD>
                    <TD><Badge bg={st.bg} color={st.color} label={st.label} /></TD>
                    <TD>
                      <div style={{ display: "flex", gap: 2 }}>
                        {a.status === "pending" && <><IconBtn onClick={() => updateStatus(a.id, "confirmed")} variant="success" title="Confirm">✓</IconBtn><IconBtn onClick={() => updateStatus(a.id, "cancelled")} variant="danger" title="Cancel">✗</IconBtn></>}
                        {a.status === "confirmed" && <IconBtn onClick={() => updateStatus(a.id, "completed")} variant="success" title="Mark Complete">✅</IconBtn>}
                        <IconBtn title="View">👁</IconBtn>
                      </div>
                    </TD>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

/* ── GENERIC ENTITY TABLE ── */
const HospitalsPage = () => {
  const [hospitals, setHospitals] = useState(HOSPITALS);
  const toggleFeatured = id => setHospitals(prev => prev.map(h => h.id === id ? { ...h, featured: !h.featured } : h));

  return (
    <Card style={{ padding: 0, overflow: "hidden" }}>
      <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, fontWeight: 600 }}>{hospitals.length} partner hospitals</span>
        <button style={{ background: C.orange, color: C.white, border: "none", borderRadius: 6, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>+ Add Hospital</button>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><TH>Hospital</TH><TH>City</TH><TH>Beds</TH><TH>Rating</TH><TH>Accreditation</TH><TH>Leads</TH><TH>Featured</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
          <tbody>
            {hospitals.map(h => (
              <tr key={h.id}>
                <TD><div style={{ fontWeight: 600 }}>{h.name}</div><div style={{ fontSize: 11, color: C.faint }}>{h.id}</div></TD>
                <TD>{h.city}</TD>
                <TD>{h.beds.toLocaleString()}</TD>
                <TD><span style={{ color: "#f59e0b" }}>★</span> <strong>{h.rating}</strong></TD>
                <TD><div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{h.accreditation.map(a => <span key={a} style={{ background: C.blueLight, color: C.blue, borderRadius: 4, padding: "1px 6px", fontSize: 10, fontWeight: 600 }}>{a}</span>)}</div></TD>
                <TD><strong>{h.leads}</strong></TD>
                <TD>
                  <button onClick={() => toggleFeatured(h.id)} style={{ background: h.featured ? C.amber : C.border, color: h.featured ? C.white : C.muted, border: "none", borderRadius: 20, padding: "3px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                    {h.featured ? "⭐ Featured" : "Set Featured"}
                  </button>
                </TD>
                <TD><Badge bg={C.greenLight} color="#16a34a" label="Active" /></TD>
                <TD><div style={{ display: "flex", gap: 2 }}><IconBtn>✏️</IconBtn><IconBtn>👁</IconBtn><IconBtn variant="danger">🗑</IconBtn></div></TD>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

const DoctorsPage = () => (
  <Card style={{ padding: 0, overflow: "hidden" }}>
    <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between" }}>
      <span style={{ fontSize: 13, fontWeight: 600 }}>{DOCTORS.length} doctors</span>
      <button style={{ background: C.orange, color: C.white, border: "none", borderRadius: 6, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>+ Add Doctor</button>
    </div>
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead><tr><TH>Doctor</TH><TH>Specialty</TH><TH>Hospital</TH><TH>Experience</TH><TH>Rating</TH><TH>Reviews</TH><TH>Consult Fee</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
      <tbody>
        {DOCTORS.map(d => (
          <tr key={d.id}>
            <TD><div style={{ fontWeight: 600 }}>{d.name}</div><div style={{ fontSize: 11, color: C.faint }}>{d.id}</div></TD>
            <TD style={{ fontSize: 12 }}>{d.specialty}</TD>
            <TD style={{ fontSize: 12 }}>{d.hospital}</TD>
            <TD>{d.experience} yrs</TD>
            <TD><span style={{ color: "#f59e0b" }}>★</span> <strong>{d.rating}</strong></TD>
            <TD>{d.reviews.toLocaleString()}</TD>
            <TD>₹{d.consultFee.toLocaleString()}</TD>
            <TD><Badge bg={C.greenLight} color="#16a34a" label="Active" /></TD>
            <TD><div style={{ display: "flex", gap: 2 }}><IconBtn>✏️</IconBtn><IconBtn>👁</IconBtn><IconBtn variant="danger">🗑</IconBtn></div></TD>
          </tr>
        ))}
      </tbody>
    </table>
  </Card>
);

const TreatmentsPage = () => (
  <Card style={{ padding: 0, overflow: "hidden" }}>
    <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between" }}>
      <span style={{ fontSize: 13, fontWeight: 600 }}>{TREATMENTS.length} treatments</span>
      <button style={{ background: C.orange, color: C.white, border: "none", borderRadius: 6, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>+ Add Treatment</button>
    </div>
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead><tr><TH>Treatment</TH><TH>Category</TH><TH>Min Cost</TH><TH>Success Rate</TH><TH>Hospitals</TH><TH>Popular</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
      <tbody>
        {TREATMENTS.map(t => (
          <tr key={t.id}>
            <TD><div style={{ fontWeight: 600 }}>{t.name}</div><div style={{ fontSize: 11, color: C.faint }}>{t.id}</div></TD>
            <TD><span style={{ background: C.blueLight, color: C.blue, borderRadius: 20, padding: "2px 9px", fontSize: 11, fontWeight: 600 }}>{t.category}</span></TD>
            <TD>₹{(t.costMin / 100000).toFixed(1)}L</TD>
            <TD>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 50, height: 5, background: C.border, borderRadius: 3 }}>
                  <div style={{ height: "100%", background: t.successRate >= 95 ? C.green : t.successRate >= 85 ? C.amber : C.red, borderRadius: 3, width: `${t.successRate}%` }} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 700 }}>{t.successRate}%</span>
              </div>
            </TD>
            <TD>{t.hospitals}</TD>
            <TD>{t.popular ? <Badge bg={C.amberLight} color={C.amber} label="🔥 Popular" /> : <span style={{ color: C.faint, fontSize: 12 }}>—</span>}</TD>
            <TD><Badge bg={C.greenLight} color="#16a34a" label="Active" /></TD>
            <TD><div style={{ display: "flex", gap: 2 }}><IconBtn>✏️</IconBtn><IconBtn>👁</IconBtn><IconBtn variant="danger">🗑</IconBtn></div></TD>
          </tr>
        ))}
      </tbody>
    </table>
  </Card>
);

/* ── REVIEWS MODERATION ── */
const ReviewsPage = () => {
  const [reviews, setReviews] = useState(REVIEWS_DATA);
  const [filter, setFilter] = useState("all");
  const updateRev = (id, status) => setReviews(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  const filtered = reviews.filter(r => filter === "all" || r.status === filter);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", gap: 8 }}>
        {["all", ...Object.keys(REV_STATUS)].map(k => {
          const cfg = k === "all" ? { label: "All", bg: "#f1f5f9", color: C.muted } : REV_STATUS[k];
          const count = k === "all" ? reviews.length : reviews.filter(r => r.status === k).length;
          return (
            <button key={k} onClick={() => setFilter(k)} style={{ background: filter === k ? (k === "all" ? C.text : cfg.color) : cfg.bg, color: filter === k ? C.white : cfg.color, border: "none", borderRadius: 20, padding: "5px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              {cfg.label} ({count})
            </button>
          );
        })}
      </div>
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><TH>Patient</TH><TH>Rating</TH><TH>Doctor</TH><TH>Treatment</TH><TH>Date</TH><TH>Helpful</TH><TH>Status</TH><TH>Actions</TH></tr></thead>
          <tbody>
            {filtered.map(r => {
              const st = REV_STATUS[r.status];
              return (
                <tr key={r.id}>
                  <TD><div style={{ fontWeight: 600 }}>{r.patient}</div><div style={{ fontSize: 11, color: C.faint }}>{r.country}</div></TD>
                  <TD><span style={{ color: "#f59e0b" }}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span></TD>
                  <TD style={{ fontSize: 12 }}>{r.doctor}</TD>
                  <TD style={{ fontSize: 12 }}>{r.treatment}</TD>
                  <TD style={{ fontSize: 12, color: C.faint }}>{new Date(r.date).toLocaleDateString()}</TD>
                  <TD style={{ fontSize: 12 }}>{r.helpful}</TD>
                  <TD><Badge bg={st.bg} color={st.color} label={st.label} /></TD>
                  <TD>
                    <div style={{ display: "flex", gap: 2 }}>
                      {r.status !== "approved"  && <IconBtn onClick={() => updateRev(r.id, "approved")} variant="success" title="Approve">✓</IconBtn>}
                      {r.status !== "rejected"  && <IconBtn onClick={() => updateRev(r.id, "rejected")} variant="danger" title="Reject">✗</IconBtn>}
                      <IconBtn title="View">👁</IconBtn>
                    </div>
                  </TD>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

/* ── SETTINGS ── */
const SettingsPage = () => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
    {[
      { title: "Site Information", fields: [["Site Name","MediTour India"],["Tagline","World-class care, Indian prices"],["Support Email","support@meditour.com"],["WhatsApp","+"]] },
      { title: "Lead Settings", fields: [["Auto-reply delay","2 hours"],["CRM Webhook URL",""],["Email Notifications","enabled"],["WhatsApp Notifications","enabled"]] },
      { title: "SEO & Analytics", fields: [["Google Analytics ID","G-XXXXXXX"],["Facebook Pixel","XXXXXXXXX"],["Meta Title Suffix","| MediTour India"],["Sitemap URL","meditour.com/sitemap.xml"]] },
      { title: "Payment Settings", fields: [["Currency","INR (₹)"],["Razorpay Key","rzp_live_XXXXXX"],["EMI Enabled","Yes"],["Invoice Prefix","MT-"]] },
    ].map((section, i) => (
      <Card key={i}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginBottom: 14 }}>{section.title}</div>
        {section.fields.map(([label, val]) => (
          <div key={label} style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: C.muted, display: "block", marginBottom: 4 }}>{label}</label>
            <Input value={val} onChange={() => {}} style={{ width: "100%", boxSizing: "border-box" }} />
          </div>
        ))}
        <button style={{ background: C.orange, color: C.white, border: "none", borderRadius: 6, padding: "8px 18px", fontSize: 12, fontWeight: 600, cursor: "pointer", marginTop: 4 }}>Save Changes</button>
      </Card>
    ))}
  </div>
);

/* ── ROOT ── */
export default function BackOffice() {
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  const PAGE_MAP = {
    dashboard:    <Dashboard />,
    leads:        <LeadsPage />,
    appointments: <AppointmentsPage />,
    hospitals:    <HospitalsPage />,
    doctors:      <DoctorsPage />,
    treatments:   <TreatmentsPage />,
    reviews:      <ReviewsPage />,
    settings:     <SettingsPage />,
  };

  const PAGE_TITLES = {
    dashboard: "Dashboard", leads: "Leads", appointments: "Appointments",
    hospitals: "Hospitals", doctors: "Doctors", treatments: "Treatments",
    reviews: "Reviews Moderation", settings: "Settings",
  };

  const pendingReviews = REVIEWS_DATA.filter(r => r.status === "pending").length;

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "-apple-system,'Segoe UI',sans-serif", background: C.bg, fontSize: 14, color: C.text, overflow: "hidden" }}>

      {/* ── SIDEBAR ── */}
      <div style={{ width: collapsed ? 60 : 220, background: C.sidebar, display: "flex", flexDirection: "column", flexShrink: 0, transition: "width .2s", overflow: "hidden" }}>
        {/* Logo */}
        <div style={{ padding: collapsed ? "20px 0" : "20px 20px", borderBottom: "1px solid #1e293b", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setCollapsed(c => !c)}>
          <span style={{ fontSize: 22, flexShrink: 0 }}>🏥</span>
          {!collapsed && <span style={{ fontSize: 15, fontWeight: 800, color: C.white, whiteSpace: "nowrap" }}>MediTour <span style={{ color: C.orange }}>Admin</span></span>}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "10px 0", overflowY: "auto" }}>
          {NAV.map(item => {
            const active = page === item.key;
            return (
              <div key={item.key} onClick={() => setPage(item.key)}
                style={{ display: "flex", alignItems: "center", gap: 12, padding: collapsed ? "11px 0" : "11px 20px", justifyContent: collapsed ? "center" : "flex-start", cursor: "pointer", background: active ? C.sidebarActive : "transparent", borderLeft: active ? `3px solid ${C.orange}` : "3px solid transparent", transition: "background .15s", position: "relative" }}>
                <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
                {!collapsed && (
                  <>
                    <span style={{ fontSize: 13, fontWeight: active ? 600 : 400, color: active ? C.white : C.sidebarText, whiteSpace: "nowrap" }}>{item.label}</span>
                    {item.badge > 0 && <span style={{ marginLeft: "auto", background: C.orange, color: C.white, borderRadius: 20, padding: "1px 7px", fontSize: 11, fontWeight: 700 }}>{item.badge}</span>}
                  </>
                )}
                {collapsed && item.badge > 0 && (
                  <span style={{ position: "absolute", top: 6, right: 8, background: C.orange, color: C.white, borderRadius: "50%", width: 16, height: 16, fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{item.badge}</span>
                )}
              </div>
            );
          })}
        </nav>

        {/* User */}
        <div style={{ padding: collapsed ? "14px 0" : "14px 20px", borderTop: "1px solid #1e293b", display: "flex", alignItems: "center", gap: 10, justifyContent: collapsed ? "center" : "flex-start" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: C.orange, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: C.white, flexShrink: 0 }}>A</div>
          {!collapsed && <div><div style={{ fontSize: 12, fontWeight: 600, color: C.white }}>Admin</div><div style={{ fontSize: 10, color: C.sidebarText }}>Super Admin</div></div>}
        </div>
      </div>

      {/* ── MAIN ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: "0 20px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <h1 style={{ fontSize: 16, fontWeight: 700, color: C.text }}>{PAGE_TITLES[page]}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative" }}>
              <input placeholder="Quick search…" style={{ border: `1px solid ${C.border}`, borderRadius: 20, padding: "6px 14px 6px 32px", fontSize: 12, background: C.bg, color: C.text, outline: "none", width: 180 }} />
              <span style={{ position: "absolute", left: 11, top: 7, fontSize: 13, color: C.faint }}>🔍</span>
            </div>
            {pendingReviews > 0 && (
              <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setPage("reviews")}>
                <span style={{ fontSize: 20 }}>🔔</span>
                <span style={{ position: "absolute", top: -2, right: -4, background: C.red, color: C.white, borderRadius: "50%", width: 16, height: 16, fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{pendingReviews}</span>
              </div>
            )}
            <button style={{ background: C.orange, color: C.white, border: "none", borderRadius: 6, padding: "7px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>+ New Lead</button>
          </div>
        </div>

        {/* Page content */}
        <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
          {PAGE_MAP[page]}
        </div>
      </div>
    </div>
  );
}
