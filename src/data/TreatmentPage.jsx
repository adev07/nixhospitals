import { useState } from "react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const TREATMENT = {
  name: "Coronary Artery Bypass Graft (CABG)",
  category: "Cardiac Surgery",
  shortName: "CABG / Bypass Surgery",
  tagline: "Restoring healthy blood flow to the heart with India's best cardiac surgeons",
  overview: `Coronary Artery Bypass Grafting (CABG) is an open-heart surgery performed when one or more coronary arteries become severely narrowed or blocked. During the procedure, a surgeon takes a healthy blood vessel — usually from the leg, arm, or chest wall — and creates a new route (bypass) around the blocked artery, restoring adequate blood supply to the heart muscle.

India performs over 60,000 CABG surgeries annually, with success rates matching the best centres in the USA and UK — at 60–80% lower cost. Apollo Chennai, Fortis Gurgaon, Narayana Health, and Medanta collectively account for over 15,000 international CABG patients each year.`,
  keyFacts: [
    { icon: "⏱️", label: "Surgery Duration", val: "3–6 hours" },
    { icon: "🏥", label: "Hospital Stay", val: "7–14 days" },
    { icon: "✅", label: "Success Rate", val: "98.2%" },
    { icon: "💊", label: "Anaesthesia", val: "General" },
    { icon: "🔄", label: "Full Recovery", val: "6–8 weeks" },
    { icon: "🩸", label: "Blood Transfusion", val: "May be required" },
  ],
  costComparison: [
    { country: "🇮🇳 India", cost: "₹2.8L – ₹4.5L", usd: "$3,200 – $5,400", savings: "Baseline", highlight: true },
    { country: "🇺🇸 USA", cost: "$70,000 – $120,000", usd: "$70K – $120K", savings: "22× more" },
    { country: "🇬🇧 UK", cost: "£28,000 – £50,000", usd: "$35K – $62K", savings: "11× more" },
    { country: "🇩🇪 Germany", cost: "€22,000 – €38,000", usd: "$24K – $41K", savings: "8× more" },
    { country: "🇸🇬 Singapore", cost: "SGD 40,000 – 65,000", usd: "$29K – $48K", savings: "9× more" },
    { country: "🇹🇭 Thailand", cost: "฿280,000 – 450,000", usd: "$7.5K – $12K", savings: "2.5× more" },
  ],
  procedure: [
    { step: 1, title: "Pre-operative Assessment", icon: "🩺", duration: "Day 1–2", desc: "Complete blood work, ECG, echocardiogram, coronary angiography, chest X-ray, pulmonary function tests. Meeting with cardiac surgeon, anaesthetist, and physiotherapist." },
    { step: 2, title: "Anaesthesia & Preparation", icon: "💉", duration: "Day of Surgery", desc: "General anaesthesia administered. Patient is connected to heart-lung bypass machine (cardiopulmonary bypass) which takes over circulation during surgery." },
    { step: 3, title: "Harvesting the Graft", icon: "🔬", duration: "During Surgery", desc: "Surgeon harvests graft vessel — typically the internal mammary artery (IMA) or saphenous vein from the leg. IMA grafts have superior long-term patency of 95%+ at 10 years." },
    { step: 4, title: "Bypass Surgery", icon: "❤️", duration: "Core Procedure", desc: "The heart is stopped and the bypass machine maintains circulation. Grafts are sewn to the coronary artery beyond the blockage, creating new routes for blood flow. Typically 2–5 grafts are placed." },
    { step: 5, title: "ICU Recovery", icon: "🏥", duration: "Day 1–3 post-op", desc: "Patient wakes in the ICU monitored with continuous ECG, arterial lines, and ventilator support (usually removed within 12–24 hours). Pain management and fluid balance closely monitored." },
    { step: 6, title: "Ward Transfer & Physio", icon: "🚶", duration: "Day 3–7", desc: "Transferred to cardiac step-down ward. Cardiac physiotherapy begins — breathing exercises, gradual mobilisation. Wound care and drain removal. Echo and stress tests performed." },
    { step: 7, title: "Discharge & Home Care", icon: "🏠", duration: "Day 7–14", desc: "Discharge with medications (aspirin, statins, beta-blockers), wound care instructions, and dietary plan. Follow-up scheduled at 2 weeks, 1 month, and 3 months." },
    { step: 8, title: "Full Recovery", icon: "🏃", duration: "6–8 weeks", desc: "Return to light activity at 4 weeks. Full recovery including driving and desk work at 6–8 weeks. Cardiac rehab programme recommended for 3 months post-discharge." },
  ],
  included: [
    "Pre-op diagnostics (Echo, ECG, Angiography, Blood work)",
    "Surgeon & anaesthetist fees",
    "Operating theatre charges",
    "Cardiopulmonary bypass machine",
    "Graft vessel harvesting",
    "ICU stay (3–5 days)",
    "General ward stay (4–9 days)",
    "Cardiac physiotherapy sessions",
    "Post-op medications (1 month supply)",
    "Discharge summary & follow-up plan",
    "Airport pickup & drop",
    "Medical visa invitation letter",
  ],
  notIncluded: [
    "International flights & hotel",
    "Pre-existing condition management",
    "Dental clearance (if required)",
    "Prolonged ICU beyond 5 days",
    "Blood transfusion charges (if required)",
  ],
  risks: [
    { level: "low", label: "Wound infection", pct: "1–2%" },
    { level: "low", label: "Irregular heartbeat (AFib)", pct: "15–40%" },
    { level: "low", label: "Blood clots", pct: "1–3%" },
    { level: "medium", label: "Cognitive changes (pump head)", pct: "5–10%" },
    { level: "low", label: "Stroke", pct: "1–2%" },
    { level: "very-low", label: "Mortality", pct: "< 1%" },
  ],
  faqs: [
    { q: "Am I a candidate for CABG vs. angioplasty?", a: "CABG is preferred when multiple arteries are blocked (multi-vessel disease), when blockages are complex, or in diabetic patients. Angioplasty suits single-vessel or simpler blockages. Your cardiologist will review your angiography and recommend the best option." },
    { q: "How long do bypass grafts last?", a: "Internal mammary artery (IMA) grafts last 15–20+ years with 95% patency at 10 years. Vein grafts (saphenous) have about 60–70% patency at 10 years. Most patients require no re-intervention for 10–15 years." },
    { q: "Can I travel internationally after CABG?", a: "Most surgeons recommend avoiding long-haul flights for 6–8 weeks post-surgery. You'll be medically cleared to fly before discharge and given a fitness-to-fly certificate." },
    { q: "What documents do I need for medical visa to India?", a: "You need: hospital appointment letter, valid passport (6+ months), recent passport photos, travel insurance, bank statement. Apollo's International Patient Services team handles the visa invitation letter and assists with the e-Medical Visa application." },
    { q: "Is there a risk of the blockage coming back?", a: "New blockages can form in ungrafted arteries or, less commonly, in the graft itself. Lifestyle modification (diet, exercise, smoking cessation) and medications (statins, aspirin) dramatically reduce this risk." },
    { q: "What is the difference between on-pump and off-pump CABG?", a: "On-pump CABG uses a heart-lung machine to keep the patient's circulation going while the heart is stopped. Off-pump ('beating heart') CABG avoids the bypass machine, which may reduce certain risks. Apollo and Narayana both offer off-pump CABG for suitable patients." },
  ],
};

const DOCTORS = [
  { name: "Dr. K. M. Cherian", hospital: "Apollo Chennai", spec: "Cardiothoracic Surgery", exp: "40+ yrs", cabg: "15,000+ CABG", rating: 5.0, reviews: 842, initials: "KC", bio: "Pioneer of open-heart surgery in India. Performed Asia's first successful heart transplant." },
  { name: "Dr. Devi Shetty", hospital: "Narayana Health, Bangalore", spec: "Cardiac Surgery", exp: "35+ yrs", cabg: "20,000+ CABG", rating: 5.0, reviews: 1240, initials: "DS", bio: "Founder of Narayana Health. Performed heart surgery on Mother Teresa. Known as 'surgeon of the poor'." },
  { name: "Dr. Naresh Trehan", hospital: "Medanta, Gurgaon", spec: "Cardiothoracic Surgery", exp: "45+ yrs", cabg: "18,000+ CABG", rating: 4.9, reviews: 980, initials: "NT", bio: "Former professor at NYU Medical Centre. Founded Medanta – The Medicity." },
  { name: "Dr. Z. S. Meharwal", hospital: "Fortis, Gurgaon", spec: "Cardiac Surgery", exp: "30+ yrs", cabg: "12,000+ CABG", rating: 4.9, reviews: 720, initials: "ZM", bio: "Padma Shri awardee. Head of cardiac surgery at Fortis Memorial Research Institute." },
];

const HOSPITALS = [
  { name: "Apollo Hospitals", city: "Chennai", rating: 4.9, reviews: 3820, cost: "₹2.8L – ₹4.5L", accr: ["JCI", "NABH"], rank: "#1 South India", turnaround: "< 2 hrs response", color: "#e3f2fd", tc: "#1565c0", abbr: "AH" },
  { name: "Narayana Health City", city: "Bangalore", rating: 4.9, reviews: 3100, cost: "₹1.9L – ₹3.5L", accr: ["JCI", "NABH"], rank: "Most Affordable", turnaround: "< 2 hrs response", color: "#ede7f6", tc: "#4a148c", abbr: "NH" },
  { name: "Medanta – The Medicity", city: "Gurgaon", rating: 4.8, reviews: 2690, cost: "₹3.5L – ₹5.5L", accr: ["JCI", "NABH", "NABL"], rank: "#1 North India", turnaround: "< 3 hrs response", color: "#e0f2f1", tc: "#004d40", abbr: "MD" },
  { name: "Fortis Memorial", city: "Gurgaon", rating: 4.8, reviews: 2140, cost: "₹2.5L – ₹4.2L", accr: ["JCI", "NABH"], rank: "#2 North India", turnaround: "< 2 hrs response", color: "#fff8e1", tc: "#f57f17", abbr: "FH" },
];

const REVIEWS = [
  { name: "Ahmed Al-Farsi", country: "🇴🇲 Oman", rating: 5, hospital: "Apollo Chennai", date: "Mar 2024", text: "Dr. Cherian performed a triple bypass on me. I was terrified but his team made me feel completely safe. The ICU nursing was exceptional — they spoke to my family in Arabic. I am fully recovered and feel 20 years younger.", helpful: 48 },
  { name: "Robert Okafor", country: "🇳🇬 Nigeria", rating: 5, hospital: "Narayana Bangalore", date: "Jan 2024", text: "Got a quote of $115,000 in the US. Narayana Health quoted $3,800 all-inclusive. I was sceptical but the facilities were world class. Double bypass, 10-day stay. Back home running my business six weeks later.", helpful: 73 },
  { name: "Mrs. Lakshmi Patel", country: "🇬🇧 UK", rating: 4, hospital: "Medanta Gurgaon", date: "Feb 2024", text: "Medanta's international desk handled everything — visa, hotel, airport. The surgery went perfectly. My only minus point is the billing department was slightly slow. Would still give 5 stars for clinical quality.", helpful: 31 },
];

const TABS = ["Overview", "Procedure", "Cost & Insurance", "Doctors", "Hospitals", "Reviews", "FAQ"];

/* ─────────────────────────────────────────────
   SMALL COMPONENTS
───────────────────────────────────────────── */
const Tag = ({ children, color = "#f0f4ff", text = "#3949ab" }) => (
  <span style={{ background: color, color: text, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600, display: "inline-block" }}>
    {children}
  </span>
);

const AccrChip = ({ label }) => {
  const m = { JCI: ["#fff3e0", "#e65100", "#ffcc80"], NABH: ["#e8f5e9", "#2e7d32", "#a5d6a7"], NABL: ["#e3f2fd", "#1565c0", "#90caf9"] };
  const [bg, cl, bd] = m[label] || ["#f5f5f5", "#555", "#ddd"];
  return <span style={{ background: bg, color: cl, border: `1px solid ${bd}`, borderRadius: 3, padding: "2px 7px", fontSize: 11, fontWeight: 600 }}>{label}</span>;
};

const Stars = ({ n }) => <span style={{ color: "#f5a623", fontSize: 13 }}>{"★".repeat(n)}{"☆".repeat(5 - n)}</span>;

const SectionHead = ({ children, sub }) => (
  <div style={{ marginBottom: 16 }}>
    <h2 style={{ fontSize: 16, fontWeight: 700, color: "#222", margin: 0 }}>{children}</h2>
    {sub && <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>{sub}</p>}
  </div>
);

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function TreatmentPage() {
  const [tab, setTab] = useState("Overview");
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", country: "", hospital: "" });
  const [submitted, setSubmitted] = useState(false);
  const [compareList, setCompareList] = useState([]);

  const riskColor = { "very-low": "#e8f5e9", low: "#fff8e1", medium: "#fff3e0", high: "#fce4ec" };
  const riskText = { "very-low": "#2e7d32", low: "#f57f17", medium: "#e65100", high: "#c62828" };

  return (
    <div style={{ fontFamily: "-apple-system,'Segoe UI',sans-serif", background: "#f5f5f5", fontSize: 14, color: "#222", minHeight: "100vh" }}>

      {/* BREADCRUMB */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e0e0e0", padding: "8px 16px", fontSize: 12, color: "#777" }}>
        <a href="#" style={{ color: "#e87722" }}>Home</a> ›{" "}
        <a href="#" style={{ color: "#e87722" }}>Treatments</a> ›{" "}
        <a href="#" style={{ color: "#e87722" }}>Cardiac Surgery</a> ›{" "}
        <strong style={{ color: "#333" }}>CABG / Bypass Surgery</strong>
      </div>

      {/* ── HERO ── */}
      <div style={{ background: "linear-gradient(135deg,#1a237e 0%,#1565c0 60%,#0288d1 100%)", padding: "28px 16px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
            <Tag color="rgba(255,255,255,.15)" text="#fff">Cardiac Surgery</Tag>
            <Tag color="rgba(76,175,80,.25)" text="#a5d6a7">98.2% Success Rate</Tag>
            <Tag color="rgba(255,152,0,.25)" text="#ffcc80">🔥 Most Requested</Tag>
          </div>
          <h1 style={{ fontSize: "clamp(20px,3.5vw,28px)", fontWeight: 800, color: "#fff", marginBottom: 8, lineHeight: 1.25 }}>
            Coronary Artery Bypass Graft (CABG)
          </h1>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,.75)", maxWidth: 620, lineHeight: 1.7, marginBottom: 20 }}>
            {TREATMENT.tagline}
          </p>

          {/* KEY FACT PILLS */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 0 }}>
            {TREATMENT.keyFacts.map((f, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 8, padding: "8px 14px", textAlign: "center", minWidth: 100 }}>
                <div style={{ fontSize: 16, marginBottom: 2 }}>{f.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{f.val}</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,.6)" }}>{f.label}</div>
              </div>
            ))}
          </div>

          {/* TABS */}
          <div style={{ display: "flex", marginTop: 20, overflowX: "auto", gap: 0 }}>
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                background: "none", border: "none", padding: "12px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
                color: tab === t ? "#fff" : "rgba(255,255,255,.55)",
                borderBottom: tab === t ? "3px solid #fff" : "3px solid transparent",
              }}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 16, padding: "20px 16px 60px", alignItems: "flex-start" }}>

        {/* MAIN */}
        <div style={{ flex: 1, minWidth: 0 }}>

          {/* ════ OVERVIEW ════ */}
          {tab === "Overview" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* About */}
              <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 20 }}>
                <SectionHead>What is CABG Surgery?</SectionHead>
                {TREATMENT.overview.split("\n\n").map((p, i) => (
                  <p key={i} style={{ fontSize: 13, color: "#444", lineHeight: 1.75, marginBottom: i === 0 ? 12 : 0 }}>{p}</p>
                ))}
              </div>

              {/* Included / Not Included */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div style={{ background: "#fff", border: "1px solid #c8e6c9", borderRadius: 8, padding: 16 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#2e7d32", marginBottom: 10 }}>✅ What's Included</div>
                  {TREATMENT.included.map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: 7, marginBottom: 7, fontSize: 12, color: "#444", alignItems: "flex-start" }}>
                      <span style={{ color: "#43a047", flexShrink: 0, marginTop: 1 }}>✓</span>{item}
                    </div>
                  ))}
                </div>
                <div style={{ background: "#fff", border: "1px solid #ffcdd2", borderRadius: 8, padding: 16 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#c62828", marginBottom: 10 }}>❌ Not Included</div>
                  {TREATMENT.notIncluded.map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: 7, marginBottom: 7, fontSize: 12, color: "#666", alignItems: "flex-start" }}>
                      <span style={{ color: "#e53935", flexShrink: 0, marginTop: 1 }}>✗</span>{item}
                    </div>
                  ))}
                  <div style={{ marginTop: 12, background: "#fff3e0", borderRadius: 6, padding: "8px 10px", fontSize: 11, color: "#e65100", lineHeight: 1.5 }}>
                    💡 All inclusions are confirmed at the time of final quotation from the hospital.
                  </div>
                </div>
              </div>

              {/* Risks */}
              <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 20 }}>
                <SectionHead sub="All surgical procedures carry risks. Your surgeon will discuss these with you in detail.">Risks & Complications</SectionHead>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 8 }}>
                  {TREATMENT.risks.map((r, i) => (
                    <div key={i} style={{ background: riskColor[r.level], borderRadius: 6, padding: "10px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 12, color: riskText[r.level], fontWeight: 500 }}>{r.label}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: riskText[r.level], marginLeft: 8 }}>{r.pct}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick cost teaser */}
              <div style={{ background: "linear-gradient(135deg,#e3f2fd,#e8f5e9)", border: "1px solid #bbdefb", borderRadius: 8, padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>Estimated Cost in India</div>
                    <div style={{ fontSize: 26, fontWeight: 800, color: "#1565c0" }}>₹2.8L – ₹4.5L</div>
                    <div style={{ fontSize: 12, color: "#555" }}>compared to $70,000–$120,000 in the USA</div>
                  </div>
                  <button onClick={() => setTab("Cost & Insurance")} style={{ background: "#e87722", color: "#fff", border: "none", borderRadius: 6, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                    Full Cost Comparison →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ════ PROCEDURE ════ */}
          {tab === "Procedure" && (
            <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 20 }}>
              <SectionHead sub="Step-by-step breakdown from arrival to full recovery">Surgical Procedure & Recovery Timeline</SectionHead>
              <div style={{ position: "relative" }}>
                {/* vertical line */}
                <div style={{ position: "absolute", left: 19, top: 24, bottom: 24, width: 2, background: "#e0e7ff", zIndex: 0 }} />
                {TREATMENT.procedure.map((step, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, marginBottom: 24, position: "relative", zIndex: 1 }}>
                    {/* Circle */}
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#1565c0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 16, boxShadow: "0 0 0 4px #e3f2fd" }}>
                      {step.icon}
                    </div>
                    <div style={{ flex: 1, paddingTop: 4 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 6, marginBottom: 4 }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#222" }}>
                          <span style={{ color: "#1565c0", marginRight: 6 }}>Step {step.step}.</span>{step.title}
                        </div>
                        <span style={{ background: "#e8f5e9", color: "#2e7d32", border: "1px solid #c8e6c9", borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>{step.duration}</span>
                      </div>
                      <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Before / After */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 8 }}>
                {[
                  { title: "Before Surgery", color: "#fff3e0", border: "#ffcc80", tc: "#e65100", items: ["Stop blood thinners 5–7 days prior", "Fasting 8 hours before surgery", "Dental clearance may be needed", "Quit smoking at least 2 weeks before", "Confirm allergies with anaesthetist"] },
                  { title: "After Surgery & Home Care", color: "#e8f5e9", border: "#a5d6a7", tc: "#2e7d32", items: ["No driving for 4–6 weeks", "Sternal precautions — no heavy lifting", "Cardiac rehab programme (3 months)", "Daily wound inspection for signs of infection", "Low-sodium, low-fat cardiac diet"] },
                ].map((s, i) => (
                  <div key={i} style={{ background: s.color, border: `1px solid ${s.border}`, borderRadius: 8, padding: 16 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: s.tc, marginBottom: 10 }}>{s.title}</div>
                    {s.items.map((item, j) => (
                      <div key={j} style={{ display: "flex", gap: 7, marginBottom: 7, fontSize: 12, color: "#444", alignItems: "flex-start" }}>
                        <span style={{ color: s.tc, flexShrink: 0 }}>•</span>{item}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ════ COST & INSURANCE ════ */}
          {tab === "Cost & Insurance" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Country comparison */}
              <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 20 }}>
                <SectionHead sub="Same surgery, drastically different prices — India offers world-class quality at a fraction of Western costs">Cost Comparison by Country</SectionHead>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <thead>
                      <tr style={{ background: "#f5f5f5" }}>
                        {["Country", "Estimated Cost", "Cost in USD", "vs. India"].map(h => (
                          <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#555", fontWeight: 600, borderBottom: "2px solid #e0e0e0", whiteSpace: "nowrap" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {TREATMENT.costComparison.map((row, i) => (
                        <tr key={i} style={{ background: row.highlight ? "#e8f5e9" : i % 2 === 0 ? "#fff" : "#fafafa", borderBottom: "1px solid #f0f0f0" }}>
                          <td style={{ padding: "10px 14px", fontWeight: row.highlight ? 700 : 400 }}>{row.country}</td>
                          <td style={{ padding: "10px 14px", fontWeight: 700, color: row.highlight ? "#2e7d32" : "#222" }}>{row.cost}</td>
                          <td style={{ padding: "10px 14px", color: "#666" }}>{row.usd}</td>
                          <td style={{ padding: "10px 14px" }}>
                            <span style={{ background: row.highlight ? "#c8e6c9" : "#fce4ec", color: row.highlight ? "#2e7d32" : "#c62828", borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700 }}>
                              {row.savings}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Cost breakdown */}
              <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 20 }}>
                <SectionHead sub="Approximate cost split for a CABG at a JCI hospital in India">Cost Breakdown</SectionHead>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 10 }}>
                  {[
                    { label: "Surgery & OT", val: "₹80K – ₹1.2L", pct: 35 },
                    { label: "Hospital Stay (10d)", val: "₹60K – ₹90K", pct: 25 },
                    { label: "ICU Charges", val: "₹40K – ₹70K", pct: 20 },
                    { label: "Implants / Graft", val: "₹20K – ₹40K", pct: 10 },
                    { label: "Diagnostics", val: "₹15K – ₹25K", pct: 6 },
                    { label: "Medications", val: "₹10K – ₹20K", pct: 4 },
                  ].map((item, i) => (
                    <div key={i} style={{ background: "#f9f9f9", border: "1px solid #eee", borderRadius: 6, padding: 12 }}>
                      <div style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>{item.label}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#222" }}>{item.val}</div>
                      <div style={{ marginTop: 6, height: 4, background: "#e0e0e0", borderRadius: 2 }}>
                        <div style={{ height: "100%", background: "#1565c0", borderRadius: 2, width: `${item.pct}%` }} />
                      </div>
                      <div style={{ fontSize: 10, color: "#aaa", marginTop: 2 }}>{item.pct}% of total</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insurance */}
              <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 20 }}>
                <SectionHead sub="Maximising insurance coverage for your treatment abroad">Insurance & Payment Options</SectionHead>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[
                    { title: "International Insurance", icon: "🌐", desc: "Apollo and Medanta have cashless tie-ups with Cigna, Bupa, AXA, and 60+ international insurers. Share your insurance card to check pre-authorisation." },
                    { title: "Medical Loan / EMI", icon: "💳", desc: "0% interest EMI available on HDFC Bank, SBI, and Axis Bank. International patients can also use partner financing companies in UK, USA, and UAE." },
                    { title: "Government Schemes", icon: "🏛️", desc: "Some African and South Asian nations have bilateral health agreements with India. Check with your ministry of health for subsidy eligibility." },
                    { title: "Self-Pay Package", icon: "💰", desc: "All-inclusive fixed-price packages available at most hospitals — no surprise bills. Typically covers surgery, 10-day stay, medications, physio, and airport transfer." },
                  ].map((item, i) => (
                    <div key={i} style={{ background: "#f9fbff", border: "1px solid #e3eeff", borderRadius: 6, padding: 14 }}>
                      <div style={{ fontSize: 20, marginBottom: 6 }}>{item.icon}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#1a237e", marginBottom: 5 }}>{item.title}</div>
                      <p style={{ fontSize: 12, color: "#555", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ════ DOCTORS ════ */}
          {tab === "Doctors" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: "12px 16px" }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Top {DOCTORS.length} CABG Surgeons in India</span>
                <span style={{ fontSize: 12, color: "#888", marginLeft: 8 }}>Verified by patient volume & success rate</span>
              </div>
              {DOCTORS.map((d, i) => (
                <div key={i} style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 16 }}>
                  <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flexWrap: "wrap" }}>
                    <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#e3f2fd", border: "3px solid #90caf9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: "#1565c0", flexShrink: 0 }}>
                      {d.initials}
                    </div>
                    <div style={{ flex: 1, minWidth: 160 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                        <div>
                          <div style={{ fontSize: 15, fontWeight: 700, color: "#1a73e8" }}>{d.name}</div>
                          <div style={{ fontSize: 12, color: "#777", marginTop: 2 }}>{d.spec} · {d.hospital}</div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: 6, padding: "6px 12px", height: "fit-content" }}>
                          <span style={{ color: "#43a047" }}>★</span>
                          <span style={{ fontWeight: 700, color: "#2e7d32", fontSize: 14 }}>{d.rating}</span>
                          <span style={{ fontSize: 11, color: "#777" }}>({d.reviews})</span>
                        </div>
                      </div>
                      <p style={{ fontSize: 13, color: "#555", lineHeight: 1.65, margin: "8px 0" }}>{d.bio}</p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 10 }}>
                        {[{ label: "Experience", val: d.exp }, { label: "CABG Surgeries", val: d.cabg }, { label: "Rating", val: `${d.rating}/5` }].map((s, j) => (
                          <div key={j} style={{ background: "#f9f9f9", border: "1px solid #eee", borderRadius: 6, padding: "8px 10px", textAlign: "center" }}>
                            <div style={{ fontSize: 13, fontWeight: 700, color: "#e87722" }}>{s.val}</div>
                            <div style={{ fontSize: 10, color: "#aaa" }}>{s.label}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <button style={{ background: "#e87722", color: "#fff", border: "none", borderRadius: 4, padding: "7px 16px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Book Consultation</button>
                        <button style={{ background: "#fff", color: "#1a73e8", border: "1px solid #1a73e8", borderRadius: 4, padding: "6px 14px", fontSize: 12, cursor: "pointer" }}>View Full Profile →</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ════ HOSPITALS ════ */}
          {tab === "Hospitals" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Best Hospitals for CABG in India</span>
                <span style={{ fontSize: 11, color: "#aaa" }}>Compare up to 3</span>
              </div>
              {HOSPITALS.map((h, i) => (
                <div key={i} style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                      <div style={{ width: 60, height: 60, background: h.color, borderRadius: 8, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 10, fontWeight: 800, color: h.tc }}>
                        <span style={{ fontSize: 20 }}>🏥</span>
                        <span style={{ fontSize: 8, marginTop: 2 }}>{h.abbr}</span>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                          <div>
                            <div style={{ fontSize: 15, fontWeight: 700, color: "#1a73e8" }}>{h.name}</div>
                            <div style={{ fontSize: 12, color: "#777", marginTop: 2 }}>📍 {h.city}</div>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 4, background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: 6, padding: "4px 10px", height: "fit-content" }}>
                            <span style={{ color: "#43a047" }}>★</span>
                            <span style={{ fontWeight: 700, color: "#2e7d32" }}>{h.rating}</span>
                            <span style={{ fontSize: 11, color: "#777" }}>({h.reviews.toLocaleString()})</span>
                          </div>
                        </div>
                        <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                          {h.accr.map(a => <AccrChip key={a} label={a} />)}
                          <span style={{ background: "#f3e5f5", color: "#6a1b9a", border: "1px solid #ce93d8", borderRadius: 3, padding: "2px 7px", fontSize: 11, fontWeight: 600 }}>{h.rank}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: "1px solid #f0f0f0" }}>
                    {[{ label: "CABG Cost", val: h.cost }, { label: "Response Time", val: h.turnaround }, { label: "Rating", val: `${h.rating}/5 ★` }].map((s, j) => (
                      <div key={j} style={{ padding: "10px 12px", textAlign: "center", borderRight: j < 2 ? "1px solid #f0f0f0" : "none" }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#222" }}>{s.val}</div>
                        <div style={{ fontSize: 10, color: "#aaa" }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 8, padding: "10px 16px", flexWrap: "wrap", borderTop: "1px solid #f0f0f0" }}>
                    <button style={{ background: "#e87722", color: "#fff", border: "none", borderRadius: 4, padding: "7px 16px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Get Quote from This Hospital</button>
                    <button onClick={() => {
                      if (compareList.includes(h.name)) setCompareList(compareList.filter(x => x !== h.name));
                      else if (compareList.length < 3) setCompareList([...compareList, h.name]);
                    }} style={{ background: compareList.includes(h.name) ? "#e3f2fd" : "#fff", color: compareList.includes(h.name) ? "#1565c0" : "#555", border: `1px solid ${compareList.includes(h.name) ? "#1565c0" : "#ccc"}`, borderRadius: 4, padding: "6px 14px", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
                      <input type="checkbox" checked={compareList.includes(h.name)} readOnly style={{ accentColor: "#e87722", pointerEvents: "none" }} />
                      Compare
                    </button>
                    <a href="#" style={{ fontSize: 12, color: "#e87722", display: "flex", alignItems: "center", marginLeft: "auto" }}>View All Treatments at {h.name.split(" ")[0]} ›</a>
                  </div>
                </div>
              ))}
              {compareList.length >= 2 && (
                <div style={{ background: "#1a237e", borderRadius: 8, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                  <span style={{ color: "#fff", fontSize: 13 }}>Comparing: <strong>{compareList.join(" vs. ")}</strong></span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button style={{ background: "#e87722", color: "#fff", border: "none", borderRadius: 4, padding: "7px 16px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Compare Now →</button>
                    <button onClick={() => setCompareList([])} style={{ background: "rgba(255,255,255,.1)", color: "#fff", border: "1px solid rgba(255,255,255,.2)", borderRadius: 4, padding: "6px 12px", fontSize: 12, cursor: "pointer" }}>Clear</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ════ REVIEWS ════ */}
          {tab === "Reviews" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 20, display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 52, fontWeight: 800, color: "#e87722", lineHeight: 1 }}>4.9</div>
                  <div style={{ color: "#f5a623", fontSize: 20 }}>★★★★★</div>
                  <div style={{ fontSize: 12, color: "#777" }}>7,660 verified patients</div>
                </div>
                <div style={{ flex: 1, minWidth: 180 }}>
                  {[5, 4, 3, 2, 1].map(star => (
                    <div key={star} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                      <span style={{ fontSize: 11, color: "#555", width: 8 }}>{star}</span>
                      <span style={{ color: "#f5a623", fontSize: 10 }}>★</span>
                      <div style={{ flex: 1, height: 6, background: "#f0f0f0", borderRadius: 3 }}>
                        <div style={{ height: "100%", background: "#f5a623", borderRadius: 3, width: `${[87, 9, 2, 1, 1][5 - star]}%` }} />
                      </div>
                      <span style={{ fontSize: 11, color: "#aaa", width: 28 }}>{[87, 9, 2, 1, 1][5 - star]}%</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 160 }}>
                  {[
                    { label: "Surgeon Quality", pct: 98 },
                    { label: "Nursing Care", pct: 96 },
                    { label: "Communication", pct: 94 },
                    { label: "Value for Money", pct: 99 },
                  ].map((item, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#555", marginBottom: 2 }}>
                        <span>{item.label}</span><span style={{ fontWeight: 700 }}>{item.pct}%</span>
                      </div>
                      <div style={{ height: 4, background: "#f0f0f0", borderRadius: 2 }}>
                        <div style={{ height: "100%", background: "#43a047", borderRadius: 2, width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {REVIEWS.map((r, i) => (
                <div key={i} style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#1565c0", flexShrink: 0 }}>
                        {r.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{r.name}</div>
                        <div style={{ fontSize: 11, color: "#777" }}>{r.country} · {r.hospital}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <Stars n={r.rating} />
                      <div style={{ fontSize: 11, color: "#aaa", marginTop: 2 }}>{r.date}</div>
                    </div>
                  </div>
                  <div style={{ marginBottom: 10 }}>
                    <Tag>Treatment: CABG</Tag>
                    <span style={{ marginLeft: 6 }}><Tag color="#e8f5e9" text="#2e7d32">✓ Verified Patient</Tag></span>
                  </div>
                  <p style={{ fontSize: 13, color: "#444", lineHeight: 1.7, margin: "0 0 10px" }}>"{r.text}"</p>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <button style={{ background: "#f5f5f5", border: "1px solid #ddd", borderRadius: 4, padding: "4px 12px", fontSize: 11, cursor: "pointer", color: "#555" }}>👍 Helpful ({r.helpful})</button>
                    <span style={{ fontSize: 11, color: "#aaa" }}>Report</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ════ FAQ ════ */}
          {tab === "FAQ" && (
            <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid #f0f0f0" }}>
                <SectionHead sub="Answers to the most common questions from international CABG patients">Frequently Asked Questions</SectionHead>
              </div>
              {TREATMENT.faqs.map((faq, i) => (
                <div key={i} style={{ borderBottom: i < TREATMENT.faqs.length - 1 ? "1px solid #f0f0f0" : "none" }}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{ width: "100%", background: openFaq === i ? "#f9fbff" : "transparent", border: "none", padding: "14px 20px", textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#222", lineHeight: 1.5 }}>{faq.q}</span>
                    <span style={{ fontSize: 18, color: "#1565c0", flexShrink: 0, lineHeight: 1, marginTop: 2 }}>{openFaq === i ? "−" : "+"}</span>
                  </button>
                  {openFaq === i && (
                    <div style={{ padding: "0 20px 14px 20px", background: "#f9fbff" }}>
                      <p style={{ fontSize: 13, color: "#555", lineHeight: 1.75, margin: 0 }}>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
              <div style={{ padding: 16, background: "#f9f9f9", borderTop: "1px solid #f0f0f0" }}>
                <div style={{ fontSize: 13, color: "#555" }}>Still have questions? <a href="#" style={{ color: "#e87722", fontWeight: 600 }}>Chat with a Patient Coordinator →</a></div>
              </div>
            </div>
          )}
        </div>

        {/* ── STICKY SIDEBAR ── */}
        <aside style={{ width: 268, minWidth: 268, alignSelf: "flex-start", position: "sticky", top: 16, display: "flex", flexDirection: "column", gap: 12 }}>

          {/* QUOTE FORM */}
          {!submitted ? (
            <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, overflow: "hidden" }}>
              <div style={{ background: "#1565c0", padding: "12px 16px" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>Free Cost Estimate</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,.7)", marginTop: 2 }}>For CABG at any partner hospital</div>
              </div>
              <div style={{ padding: "14px 16px" }}>
                {[
                  { key: "name", label: "Your Name", placeholder: "Full name", type: "text" },
                  { key: "phone", label: "Phone / WhatsApp", placeholder: "+1 234 567 8900", type: "tel" },
                  { key: "country", label: "Your Country", placeholder: "e.g. Nigeria", type: "text" },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: 10 }}>
                    <label style={{ fontSize: 11, color: "#555", display: "block", marginBottom: 3, fontWeight: 600 }}>{f.label} *</label>
                    <input type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      style={{ width: "100%", border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 13, outline: "none", boxSizing: "border-box" }} />
                  </div>
                ))}
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 11, color: "#555", display: "block", marginBottom: 3, fontWeight: 600 }}>Preferred Hospital</label>
                  <select value={form.hospital} onChange={e => setForm({ ...form, hospital: e.target.value })}
                    style={{ width: "100%", border: "1px solid #ccc", borderRadius: 4, padding: "8px 10px", fontSize: 13, background: "#fff", color: form.hospital ? "#222" : "#aaa", boxSizing: "border-box" }}>
                    <option value="">Any hospital (best match)</option>
                    {HOSPITALS.map(h => <option key={h.name} value={h.name}>{h.name}, {h.city}</option>)}
                  </select>
                </div>
                <button onClick={() => { if (form.name && form.phone) setSubmitted(true); }}
                  style={{ width: "100%", background: "#e87722", color: "#fff", border: "none", borderRadius: 4, padding: "10px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                  Get Free Quote →
                </button>
                <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 8, fontSize: 10, color: "#aaa" }}>
                  <span>🔒 Secure</span><span>·</span><span>⚡ Reply in 2 hrs</span><span>·</span><span>🆓 No obligation</span>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ background: "#fff", border: "1px solid #a5d6a7", borderRadius: 8, padding: 20, textAlign: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>✅</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#2e7d32", marginBottom: 6 }}>Request Sent!</div>
              <p style={{ fontSize: 12, color: "#555", lineHeight: 1.6, marginBottom: 14 }}>Our patient coordinator will contact you within 2 hours with a detailed cost plan.</p>
              <button onClick={() => setSubmitted(false)} style={{ background: "transparent", color: "#e87722", border: "1px solid #e87722", borderRadius: 4, padding: "6px 14px", fontSize: 12, cursor: "pointer" }}>
                Submit another
              </button>
            </div>
          )}

          {/* QUICK FACTS */}
          <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#333", marginBottom: 10, textTransform: "uppercase", letterSpacing: ".05em" }}>
              Treatment Summary
            </div>
            {[
              { label: "Procedure Type", val: "Open-heart surgery" },
              { label: "Anaesthesia", val: "General" },
              { label: "Duration", val: "3–6 hours" },
              { label: "Hospital Stay", val: "7–14 days" },
              { label: "Recovery", val: "6–8 weeks" },
              { label: "Success Rate", val: "98.2%" },
              { label: "Starting Cost", val: "₹2.8 Lakhs" },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: i < 6 ? "1px solid #f5f5f5" : "none" }}>
                <span style={{ fontSize: 12, color: "#888" }}>{s.label}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#222", textAlign: "right", maxWidth: 120 }}>{s.val}</span>
              </div>
            ))}
          </div>

          {/* RELATED TREATMENTS */}
          <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#333", marginBottom: 10, textTransform: "uppercase", letterSpacing: ".05em" }}>Related Treatments</div>
            {["Angioplasty & Stenting", "Heart Valve Replacement", "Pacemaker Implantation", "Aortic Aneurysm Repair"].map((t, i) => (
              <div key={i} style={{ padding: "7px 0", borderBottom: i < 3 ? "1px solid #f5f5f5" : "none" }}>
                <a href="#" style={{ fontSize: 12, color: "#e87722", display: "flex", justifyContent: "space-between" }}>
                  {t} <span>›</span>
                </a>
              </div>
            ))}
          </div>

          {/* CHAT CTA */}
          <div style={{ background: "#e8f5e9", border: "1px solid #c8e6c9", borderRadius: 8, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>💬</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1b5e20", marginBottom: 5 }}>Chat with a Specialist</div>
            <p style={{ fontSize: 12, color: "#555", lineHeight: 1.5, marginBottom: 10 }}>Talk to a cardiac care coordinator right now — free, no commitment.</p>
            <button style={{ width: "100%", background: "#2e7d32", color: "#fff", border: "none", borderRadius: 4, padding: "8px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
              Start WhatsApp Chat →
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
