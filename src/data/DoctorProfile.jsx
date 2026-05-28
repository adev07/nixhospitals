import { useState } from "react";

/* ── DATA ── */
const DOCTOR = {
  name: "Dr. K. M. Cherian",
  title: "MS, MCh (Cardiothoracic Surgery), FRCS (Edinburgh)",
  designation: "Chairman & Chief Cardiac Surgeon",
  hospital: "Apollo Hospitals, Chennai",
  city: "Chennai, Tamil Nadu",
  specialty: "Cardiothoracic & Vascular Surgery",
  exp: "40+", surgeries: "15,000+", consultFee: "₹2,000", videoFee: "₹1,200",
  waitTime: "2–3 days", response: "< 1 hour", rating: 5.0, reviews: 842,
  languages: ["English", "Tamil", "Hindi", "Malayalam"],
  about: [
    "Dr. K. M. Cherian is widely regarded as the father of cardiac surgery in India. Over a career spanning four decades, he has performed more than 15,000 open-heart surgeries, pioneered minimally invasive cardiac procedures in Asia, and trained over 300 cardiac surgeons who now practise across the globe.",
    "He performed Asia's first successful heart-lung transplant and India's first paediatric heart transplant. His work has earned recognition from the governments of India and the United Kingdom, and numerous international medical bodies.",
    "Dr. Cherian has authored over 200 peer-reviewed publications and serves as a global faculty speaker at cardiothoracic surgery conferences worldwide.",
  ],
  highlights: [
    { icon: "🏆", title: "Asia's 1st Heart-Lung Transplant", sub: "Pioneered 1985" },
    { icon: "👶", title: "India's 1st Paediatric Heart Transplant", sub: "Pioneered 1994" },
    { icon: "🤖", title: "Minimally Invasive CABG in Asia", sub: "First to introduce 1997" },
    { icon: "🎓", title: "300+ Cardiac Surgeons Trained", sub: "Global faculty" },
    { icon: "📰", title: "200+ Publications", sub: "Peer-reviewed journals" },
    { icon: "🌍", title: "80+ Countries", sub: "Patients treated" },
  ],
  awards: [
    { icon: "🏅", name: "Padma Bhushan", body: "Government of India", year: "2004" },
    { icon: "🏅", name: "Dr. B.C. Roy Award", body: "Medical Council of India", year: "1999" },
    { icon: "🏅", name: "Icon of Cardiac Surgery", body: "Indian College of Cardiology", year: "2018" },
    { icon: "🏅", name: "Outstanding Asian Award", body: "Asian Heart Institute", year: "2015" },
    { icon: "🏅", name: "Lifetime Achievement Award", body: "ATCSI", year: "2020" },
  ],
  conditions: ["Coronary Artery Disease","Valvular Heart Disease","Aortic Aneurysm","Congenital Heart Defects","Heart Failure","Arrhythmia","Endocarditis","Cardiac Tumours","Pericardial Disease","Pulmonary Hypertension"],
  experience: [
    { role: "Chairman & Chief Cardiac Surgeon", place: "Apollo Hospitals, Chennai", period: "2005 – Present", current: true },
    { role: "Founder & Chief Surgeon", place: "Frontier Lifeline Hospital, Chennai", period: "1990 – 2005", current: false },
    { role: "Director of Cardiac Surgery", place: "Madras Medical Mission", period: "1985 – 1990", current: false },
    { role: "Senior Registrar – Cardiac Surgery", place: "National Heart Hospital, London, UK", period: "1981 – 1984", current: false },
  ],
  education: [
    { degree: "FRCS – Fellowship", inst: "Royal College of Surgeons, Edinburgh, UK", year: "1980", bg: "#E6F1FB", icon: "🏅" },
    { degree: "MCh – Cardiothoracic Surgery", inst: "Christian Medical College, Vellore", year: "1978", bg: "#EAF3DE", icon: "📚" },
    { degree: "MS – General Surgery", inst: "Madras Medical College", year: "1974", bg: "#EAF3DE", icon: "📚" },
    { degree: "MBBS", inst: "Madras Medical College, University of Madras", year: "1970", bg: "#FAEEDA", icon: "🎓" },
  ],
  memberships: [
    "Association of Thoracic & Cardiovascular Surgeons of India (ATCSI)",
    "Society of Thoracic Surgeons (STS), USA",
    "European Association for Cardio-Thoracic Surgery (EACTS)",
    "Fellow – Royal College of Surgeons, Edinburgh",
    "International Society for Heart & Lung Transplantation (ISHLT)",
    "Indian College of Cardiology",
  ],
  treatments: [
    { name: "Coronary Artery Bypass Graft (CABG)", cost: "₹2.8L – ₹4.5L", success: 98.2, vol: "8,000+", popular: true },
    { name: "Heart Valve Replacement / Repair", cost: "₹3.2L – ₹5.5L", success: 97.8, vol: "3,500+", popular: true },
    { name: "Minimally Invasive Cardiac Surgery", cost: "₹3.5L – ₹6L", success: 97.1, vol: "1,200+", popular: true },
    { name: "Off-pump Beating Heart Surgery", cost: "₹3L – ₹5L", success: 97.9, vol: "2,500+", popular: false },
    { name: "Aortic Aneurysm Repair", cost: "₹4.5L – ₹7L", success: 94.5, vol: "800+", popular: false },
    { name: "Paediatric Cardiac Surgery", cost: "₹2.5L – ₹6L", success: 96.2, vol: "1,800+", popular: false },
    { name: "Heart Transplant", cost: "₹18L – ₹28L", success: 88.0, vol: "150+", popular: false },
    { name: "Re-do Cardiac Surgery", cost: "₹4L – ₹7.5L", success: 92.0, vol: "400+", popular: false },
  ],
  reviews: [
    { initials: "HA", name: "Hamad Al-Rashidi", country: "🇶🇦 Qatar", rating: 5, date: "Mar 2024", treatment: "Triple CABG", helpful: 94, text: "Dr. Cherian is not just a surgeon — he is a miracle worker. I had been told by 3 hospitals in the USA that my case was too complex. He operated without hesitation. I am fully recovered and will forever be grateful." },
    { initials: "ST", name: "Sarah Thompson", country: "🇬🇧 United Kingdom", rating: 5, date: "Jan 2024", treatment: "Valve Replacement", helpful: 67, text: "Flew in from London for a mitral valve repair. His team coordinated everything. The surgery took less than 4 hours and I was walking the next day. His bedside manner is exceptional — warm and reassuring." },
    { initials: "RM", name: "Robert Mensah", country: "🇬🇭 Ghana", rating: 5, date: "Nov 2023", treatment: "CABG + Valve", helpful: 112, text: "The doctors in Accra gave me 6 months. Dr. Cherian gave me 15 more years. Combined bypass and valve surgery at 68. I am back running my business. Nothing less than extraordinary." },
    { initials: "NL", name: "Nguyen Thanh Lam", country: "🇻🇳 Vietnam", rating: 4, date: "Feb 2024", treatment: "Minimally Invasive CABG", helpful: 43, text: "Excellent surgeon and results. Minor wait on pre-op reports but that was hospital admin. Dr. Cherian himself was outstanding. Would recommend without hesitation." },
  ],
  publications: [
    { title: "Coronary Artery Surgery in Patients with Diabetes Mellitus: Long-term Outcomes", journal: "Indian Heart Journal", year: "2019" },
    { title: "Minimally Invasive Cardiac Surgery: Asian Perspective", journal: "JTCVS Open", year: "2021" },
    { title: "Paediatric Cardiac Surgery in Developing Nations", journal: "Annals of Thoracic Surgery", year: "2016" },
    { title: "Beating Heart CABG: Technique and 10-year Outcomes", journal: "European Journal of Cardiothoracic Surgery", year: "2018" },
  ],
  similar: [
    { initials: "DS", name: "Dr. Devi Shetty", spec: "Cardiac Surgery", hospital: "Narayana Health, Bangalore", rating: 5.0, exp: "35 yrs" },
    { initials: "NT", name: "Dr. Naresh Trehan", spec: "Cardiothoracic Surgery", hospital: "Medanta, Gurgaon", rating: 4.9, exp: "45 yrs" },
    { initials: "ZM", name: "Dr. Z. S. Meharwal", spec: "Cardiac Surgery", hospital: "Fortis, Gurgaon", rating: 4.9, exp: "30 yrs" },
  ],
};

const TABS = ["Overview","Experience & Education","Treatments","Reviews","Publications","Book Appointment"];

/* ── TOKENS ── */
const C = {
  orange:"#e87722", blue:"#1565c0", blueLight:"#E6F1FB", blueDark:"#0C447C",
  green:"#27500A", greenLight:"#EAF3DE", greenMid:"#43a047",
  amber:"#FAEEDA", amberDark:"#633806", amberMid:"#EF9F27",
  purple:"#EEEDFE", purpleDark:"#3C3489",
  border:"#e4e4e4", bg:"#f5f5f5", white:"#fff",
  text:"#222", muted:"#666", faint:"#999", red:"#ef5350",
};

/* ── MICRO COMPONENTS ── */
const Chip = ({ children, bg, color }) => (
  <span style={{ background: bg, color, borderRadius: 20, padding: "3px 11px", fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>{children}</span>
);

const Stars = ({ n, size = 13 }) => (
  <span style={{ color: "#f5a623", fontSize: size, letterSpacing: 1 }}>{"★".repeat(n)}{"☆".repeat(5 - n)}</span>
);

const Card = ({ children, style = {} }) => (
  <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 10, padding: 18, ...style }}>{children}</div>
);

const SectionTitle = ({ children, sub }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{children}</div>
    {sub && <div style={{ fontSize: 12, color: C.faint, marginTop: 2 }}>{sub}</div>}
  </div>
);

const YearPill = ({ year }) => (
  <span style={{ background: C.purple, color: C.purpleDark, borderRadius: 20, padding: "3px 11px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap", flexShrink: 0 }}>{year}</span>
);

const Btn = ({ children, onClick, variant = "primary", style = {} }) => {
  const styles = {
    primary: { background: C.orange, color: C.white, border: "none" },
    outline: { background: C.white, color: C.blue, border: `1px solid ${C.blue}` },
    ghost:   { background: "#f5f5f5", color: C.muted, border: `1px solid ${C.border}` },
    green:   { background: C.white, color: C.green, border: `1px solid #97C459` },
  };
  return (
    <button onClick={onClick} style={{ ...styles[variant], borderRadius: 6, padding: "9px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", ...style }}>
      {children}
    </button>
  );
};

/* ── TAB: OVERVIEW ── */
const OverviewTab = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <Card>
      <SectionTitle>About Dr. K. M. Cherian</SectionTitle>
      {DOCTOR.about.map((p, i) => (
        <p key={i} style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, marginBottom: i < DOCTOR.about.length - 1 ? 12 : 0 }}>{p}</p>
      ))}
    </Card>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(175px,1fr))", gap: 10 }}>
      {DOCTOR.highlights.map((h, i) => (
        <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 8, padding: 12, display: "flex", gap: 10 }}>
          <span style={{ fontSize: 20, flexShrink: 0 }}>{h.icon}</span>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.text, lineHeight: 1.4 }}>{h.title}</div>
            <div style={{ fontSize: 11, color: C.faint, marginTop: 2 }}>{h.sub}</div>
          </div>
        </div>
      ))}
    </div>

    <Card>
      <SectionTitle>Awards & Recognitions</SectionTitle>
      {DOCTOR.awards.map((a, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < DOCTOR.awards.length - 1 ? `1px solid ${C.border}` : "none" }}>
          <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.amber, border: `1px solid ${C.amberMid}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{a.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{a.name}</div>
            <div style={{ fontSize: 11, color: C.faint, marginTop: 1 }}>{a.body}</div>
          </div>
          <YearPill year={a.year} />
        </div>
      ))}
    </Card>

    <Card>
      <SectionTitle>Conditions Treated</SectionTitle>
      <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
        {DOCTOR.conditions.map((c, i) => (
          <span key={i} style={{ background: "#f5f5f5", color: C.muted, border: `1px solid ${C.border}`, borderRadius: 20, padding: "5px 12px", fontSize: 12 }}>{c}</span>
        ))}
      </div>
    </Card>
  </div>
);

/* ── TAB: EXPERIENCE ── */
const ExperienceTab = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <Card>
      <SectionTitle sub="Clinical positions over 40 years">Work Experience</SectionTitle>
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", left: 19, top: 20, bottom: 20, width: 2, background: C.blueLight }} />
        {DOCTOR.experience.map((e, i) => (
          <div key={i} style={{ display: "flex", gap: 14, marginBottom: i < DOCTOR.experience.length - 1 ? 20 : 0, position: "relative", zIndex: 1 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: e.current ? C.blue : C.blueLight, border: `${e.current ? 3 : 2}px solid ${e.current ? "#B5D4F4" : "#85B7EB"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>
              {e.current ? "🏥" : "🏢"}
            </div>
            <div style={{ flex: 1, paddingTop: 6 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{e.role}</div>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{e.place}</div>
            </div>
            <span style={{ background: e.current ? C.greenLight : "#f5f5f5", color: e.current ? C.green : C.faint, border: `1px solid ${e.current ? "#97C459" : C.border}`, borderRadius: 20, padding: "3px 11px", fontSize: 11, fontWeight: 600, whiteSpace: "nowrap", alignSelf: "flex-start", marginTop: 6 }}>
              {e.period}
            </span>
          </div>
        ))}
      </div>
    </Card>

    <Card>
      <SectionTitle>Education & Training</SectionTitle>
      {DOCTOR.education.map((ed, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < DOCTOR.education.length - 1 ? `1px solid ${C.border}` : "none" }}>
          <div style={{ width: 42, height: 42, borderRadius: 8, background: ed.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{ed.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{ed.degree}</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{ed.inst}</div>
          </div>
          <YearPill year={ed.year} />
        </div>
      ))}
    </Card>

    <Card>
      <SectionTitle>Professional Memberships</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 8 }}>
        {DOCTOR.memberships.map((m, i) => (
          <div key={i} style={{ background: C.blueLight, border: "1px solid #85B7EB", borderRadius: 8, padding: "10px 12px", display: "flex", gap: 8 }}>
            <span style={{ color: C.blue, fontSize: 12, marginTop: 2, flexShrink: 0 }}>✦</span>
            <span style={{ fontSize: 12, color: C.blueDark, lineHeight: 1.5 }}>{m}</span>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

/* ── TAB: TREATMENTS ── */
const TreatmentsTab = ({ onBook }) => (
  <Card style={{ padding: 0, overflow: "hidden" }}>
    <div style={{ padding: "16px 18px 12px", borderBottom: `1px solid ${C.border}` }}>
      <span style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Treatments & Procedures</span>
      <span style={{ fontSize: 12, fontWeight: 400, color: C.faint, marginLeft: 8 }}>8 procedures · verified success rates</span>
    </div>
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: "#f9f9f9" }}>
            {["Procedure", "Estimated Cost", "Success Rate", "Volume", ""].map((h, i) => (
              <th key={i} style={{ padding: "9px 14px", textAlign: "left", color: C.muted, fontWeight: 600, borderBottom: `2px solid ${C.border}`, whiteSpace: "nowrap", fontSize: 12 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DOCTOR.treatments.map((t, i) => {
            const sc = t.success >= 97 ? C.greenMid : t.success >= 92 ? "#f9a825" : C.red;
            const st = t.success >= 97 ? C.green : t.success >= 92 ? C.amberDark : "#791F1F";
            return (
              <tr key={i} style={{ background: i % 2 === 0 ? C.white : "#fafafa", borderBottom: `1px solid ${C.border}` }}>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontWeight: 600, color: "#1a73e8" }}>{t.name}</span>
                    {t.popular && <span style={{ background: C.amber, color: C.amberDark, borderRadius: 20, padding: "1px 8px", fontSize: 10, fontWeight: 700 }}>🔥 Popular</span>}
                  </div>
                </td>
                <td style={{ padding: "12px 14px", fontWeight: 700, color: C.text, whiteSpace: "nowrap" }}>{t.cost}</td>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 60, height: 5, background: C.border, borderRadius: 3 }}>
                      <div style={{ height: "100%", background: sc, borderRadius: 3, width: `${t.success}%` }} />
                    </div>
                    <span style={{ fontWeight: 700, color: st, fontSize: 12, whiteSpace: "nowrap" }}>{t.success}%</span>
                  </div>
                </td>
                <td style={{ padding: "12px 14px", color: C.muted }}>{t.vol}</td>
                <td style={{ padding: "12px 14px" }}>
                  <button onClick={onBook} style={{ background: C.orange, color: C.white, border: "none", borderRadius: 4, padding: "5px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Get Quote</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </Card>
);

/* ── TAB: REVIEWS ── */
const ReviewsTab = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <Card>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 52, fontWeight: 700, color: C.orange, lineHeight: 1 }}>5.0</div>
          <Stars n={5} size={16} />
          <div style={{ fontSize: 12, color: C.faint, marginTop: 4 }}>842 verified patients</div>
        </div>
        <div style={{ flex: 1, minWidth: 160 }}>
          {[5, 4, 3, 2, 1].map(star => (
            <div key={star} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 11, color: C.muted, width: 8 }}>{star}</span>
              <span style={{ color: "#f5a623", fontSize: 10 }}>★</span>
              <div style={{ flex: 1, height: 6, background: C.border, borderRadius: 3 }}>
                <div style={{ height: "100%", background: "#f5a623", borderRadius: 3, width: `${[93, 5, 1, 0.5, 0.5][5 - star]}%` }} />
              </div>
              <span style={{ fontSize: 11, color: C.faint, width: 30 }}>{["93%", "5%", "1%", "—", "—"][5 - star]}</span>
            </div>
          ))}
        </div>
        <div style={{ minWidth: 160, flex: 1 }}>
          {[["Surgical skill", 99], ["Communication", 97], ["Bedside manner", 98], ["Wait time", 88]].map(([label, pct]) => (
            <div key={label} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.muted, marginBottom: 3 }}>
                <span>{label}</span><span style={{ fontWeight: 700 }}>{pct}%</span>
              </div>
              <div style={{ height: 4, background: C.border, borderRadius: 2 }}>
                <div style={{ height: "100%", background: C.blue, borderRadius: 2, width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>

    {DOCTOR.reviews.map((r, i) => (
      <Card key={i}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
          <div style={{ display: "flex", gap: 11, alignItems: "center" }}>
            <div style={{ width: 42, height: 42, borderRadius: "50%", background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: C.blueDark, flexShrink: 0 }}>{r.initials}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{r.name}</div>
              <div style={{ fontSize: 11, color: C.faint, marginTop: 1 }}>{r.country}</div>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <Stars n={r.rating} />
            <div style={{ fontSize: 11, color: C.faint, marginTop: 2 }}>{r.date}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
          <Chip bg={C.blueLight} color={C.blueDark}>Treatment: {r.treatment}</Chip>
          <Chip bg={C.greenLight} color={C.green}>✓ Verified Patient</Chip>
        </div>
        <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.75, fontStyle: "italic", margin: "0 0 12px" }}>"{r.text}"</p>
        <button style={{ background: "#f5f5f5", border: `1px solid ${C.border}`, borderRadius: 4, padding: "4px 12px", fontSize: 11, color: C.muted, cursor: "pointer" }}>
          👍 Helpful ({r.helpful})
        </button>
      </Card>
    ))}
  </div>
);

/* ── TAB: PUBLICATIONS ── */
const PublicationsTab = () => (
  <Card>
    <SectionTitle sub="Selected peer-reviewed papers — 4 of 200+">Research & Publications</SectionTitle>
    {DOCTOR.publications.map((p, i) => (
      <div key={i} style={{ display: "flex", gap: 12, padding: "13px 0", borderBottom: i < DOCTOR.publications.length - 1 ? `1px solid ${C.border}` : "none" }}>
        <div style={{ width: 38, height: 38, borderRadius: 8, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>📄</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1a73e8", lineHeight: 1.4, marginBottom: 4 }}>{p.title}</div>
          <div style={{ fontSize: 11, color: C.faint }}><em>{p.journal}</em> · {p.year}</div>
        </div>
        <a href="#" style={{ fontSize: 11, color: C.orange, whiteSpace: "nowrap", alignSelf: "center" }}>View →</a>
      </div>
    ))}
    <div style={{ marginTop: 12, background: C.blueLight, border: "1px solid #85B7EB", borderRadius: 8, padding: 11, fontSize: 12, color: C.blueDark }}>
      📚 Showing 4 of 200+ publications. <a href="#" style={{ color: C.orange, fontWeight: 600 }}>View complete list on PubMed →</a>
    </div>
  </Card>
);

/* ── TAB: BOOK APPOINTMENT ── */
const BookTab = () => {
  const [type, setType] = useState("inperson");
  const [form, setForm] = useState({ name: "", phone: "", country: "", date: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  if (submitted) return (
    <Card>
      <div style={{ background: C.greenLight, border: "1px solid #97C459", borderRadius: 10, padding: 28, textAlign: "center" }}>
        <div style={{ fontSize: 42, marginBottom: 10 }}>✅</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: C.green, marginBottom: 6 }}>Appointment Requested!</div>
        <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, marginBottom: 16 }}>Apollo's International Patient Services will confirm your {type === "video" ? "video call" : "in-person"} appointment within 1 hour via WhatsApp.</p>
        <button onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", country: "", date: "", notes: "" }); }}
          style={{ background: "transparent", color: C.orange, border: `1px solid ${C.orange}`, borderRadius: 4, padding: "7px 18px", fontSize: 12, cursor: "pointer" }}>
          Book Another
        </button>
      </div>
    </Card>
  );

  return (
    <Card>
      <SectionTitle sub="Choose type, fill in your details — we'll confirm within 1 hour">Book a Consultation</SectionTitle>
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        {[{ id: "inperson", label: "🏥 In-Person", fee: "₹2,000", sub: "Apollo, Chennai" }, { id: "video", label: "📹 Video Call", fee: "₹1,200", sub: "Online consultation" }].map(opt => (
          <button key={opt.id} onClick={() => setType(opt.id)} style={{ flex: 1, minWidth: 140, borderRadius: 8, padding: 13, cursor: "pointer", textAlign: "left", border: `2px solid ${type === opt.id ? C.blue : C.border}`, background: type === opt.id ? C.blueLight : "#f9f9f9" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: type === opt.id ? C.blueDark : C.text }}>{opt.label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.orange, marginTop: 4 }}>{opt.fee}</div>
            <div style={{ fontSize: 11, color: C.faint, marginTop: 2 }}>{opt.sub}</div>
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {[
          { key: "name",    label: "Patient Name *",         placeholder: "Full name",           type: "text" },
          { key: "phone",   label: "Phone / WhatsApp *",     placeholder: "+1 234 567 8900",     type: "tel"  },
          { key: "country", label: "Country *",              placeholder: "e.g. United Kingdom", type: "text" },
          { key: "date",    label: "Preferred Date *",       placeholder: "",                    type: "date" },
        ].map(f => (
          <div key={f.key}>
            <label style={{ fontSize: 12, fontWeight: 600, color: C.muted, display: "block", marginBottom: 4 }}>{f.label}</label>
            <input type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
              style={{ width: "100%", border: `1px solid ${C.border}`, borderRadius: 6, padding: "8px 10px", fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          </div>
        ))}
        <div style={{ gridColumn: "span 2" }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: C.muted, display: "block", marginBottom: 4 }}>Diagnosis / Reason for Visit</label>
          <textarea rows={3} placeholder="Describe your condition or question for Dr. Cherian..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
            style={{ width: "100%", border: `1px solid ${C.border}`, borderRadius: 6, padding: "8px 10px", fontSize: 13, outline: "none", boxSizing: "border-box", resize: "vertical", fontFamily: "inherit" }} />
        </div>
        <div style={{ gridColumn: "span 2" }}>
          <button onClick={() => { if (!form.name || !form.phone) { alert("Please fill name and phone."); return; } setSubmitted(true); }}
            style={{ background: C.orange, color: C.white, border: "none", borderRadius: 6, padding: "11px 24px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
            Confirm {type === "video" ? "Video Call" : "In-Person"} Appointment →
          </button>
          <p style={{ fontSize: 11, color: C.faint, marginTop: 8 }}>🔒 Your details are private and secure.</p>
        </div>
      </div>
    </Card>
  );
};

/* ── SIDEBAR ── */
const Sidebar = ({ onBook }) => (
  <div style={{ width: 256, minWidth: 256, display: "flex", flexDirection: "column", gap: 12, alignSelf: "flex-start", position: "sticky", top: 16 }}>
    <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden" }}>
      <div style={{ background: C.blue, padding: "13px 15px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.white }}>Dr. K. M. Cherian</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,.65)", marginTop: 2 }}>Cardiothoracic Surgery</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,.15)", borderRadius: 20, padding: "3px 10px" }}>
            <span style={{ width: 8, height: 8, background: "#66bb6a", borderRadius: "50%", display: "inline-block" }} />
            <span style={{ fontSize: 11, color: C.white }}>Available</span>
          </div>
        </div>
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
          {[{ icon: "🏥", fee: "₹2,000", label: "In-Person" }, { icon: "📹", fee: "₹1,200", label: "Video Call" }].map((opt, i) => (
            <div key={i} style={{ background: "#f9f9f9", border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 8px", textAlign: "center" }}>
              <div style={{ fontSize: 16 }}>{opt.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.orange, marginTop: 3 }}>{opt.fee}</div>
              <div style={{ fontSize: 10, color: C.faint }}>{opt.label}</div>
            </div>
          ))}
        </div>
        <button onClick={onBook} style={{ width: "100%", background: C.orange, color: C.white, border: "none", borderRadius: 6, padding: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", marginBottom: 8 }}>Book Appointment</button>
        <button style={{ width: "100%", background: C.white, color: C.green, border: "1px solid #97C459", borderRadius: 6, padding: 9, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>💬 Chat on WhatsApp</button>
        <div style={{ textAlign: "center", fontSize: 11, color: C.faint, marginTop: 7 }}>⚡ Responds in &lt; 1 hour</div>
      </div>
    </div>

    <Card>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.text, textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 10 }}>Quick Facts</div>
      {[["Specialty","Cardiothoracic Surgery"],["Experience","40+ years"],["Surgeries","15,000+"],["Hospital","Apollo, Chennai"],["Rating","5.0 / 5 ★"],["Languages","EN, TA, HI, ML"],["Wait Time","2–3 days"]].map(([l, v]) => (
        <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${C.border}` }}>
          <span style={{ fontSize: 12, color: C.faint }}>{l}</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: l === "Rating" ? C.orange : C.text, textAlign: "right", maxWidth: 130 }}>{v}</span>
        </div>
      ))}
    </Card>

    <Card>
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
        <div style={{ width: 44, height: 44, background: C.blueLight, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🏥</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.blueDark }}>Apollo Hospitals</div>
          <div style={{ fontSize: 11, color: C.faint }}>Chennai, Tamil Nadu</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 5, marginBottom: 10, flexWrap: "wrap" }}>
        <Chip bg={C.amber} color={C.amberDark}>JCI</Chip>
        <Chip bg={C.greenLight} color={C.green}>NABH</Chip>
        <Chip bg={C.blueLight} color={C.blueDark}>NABL</Chip>
      </div>
      <a href="#" style={{ fontSize: 12, color: C.orange, fontWeight: 600 }}>View Hospital Profile →</a>
    </Card>

    <Card style={{ background: C.greenLight, border: "1px solid #97C459" }}>
      <div style={{ fontSize: 22, marginBottom: 6 }}>💬</div>
      <div style={{ fontSize: 13, fontWeight: 700, color: C.green, marginBottom: 5 }}>Need help choosing?</div>
      <p style={{ fontSize: 12, color: "#444", lineHeight: 1.6, marginBottom: 10 }}>Talk to a free coordinator who will match you with the best surgeon for your case.</p>
      <button style={{ width: "100%", background: C.green, color: C.greenLight, border: "none", borderRadius: 6, padding: 9, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Get Free Guidance →</button>
    </Card>
  </div>
);

/* ── ROOT COMPONENT ── */
export default function DoctorProfile() {
  const [activeTab, setActiveTab] = useState("Overview");
  const goBook = () => setActiveTab("Book Appointment");

  const renderTab = () => {
    switch (activeTab) {
      case "Overview":               return <OverviewTab />;
      case "Experience & Education": return <ExperienceTab />;
      case "Treatments":             return <TreatmentsTab onBook={goBook} />;
      case "Reviews":                return <ReviewsTab />;
      case "Publications":           return <PublicationsTab />;
      case "Book Appointment":       return <BookTab />;
      default:                       return null;
    }
  };

  return (
    <div style={{ fontFamily: "-apple-system,'Segoe UI',sans-serif", background: C.bg, minHeight: "100vh", fontSize: 14, color: C.text }}>

      {/* BREADCRUMB */}
      <div style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: "8px 16px", fontSize: 12, color: C.faint }}>
        <a href="#" style={{ color: C.orange }}>Home</a> ›{" "}
        <a href="#" style={{ color: C.orange }}>Doctors</a> ›{" "}
        <a href="#" style={{ color: C.orange }}>Cardiac Surgery</a> ›{" "}
        <a href="#" style={{ color: C.orange }}>Chennai</a> ›{" "}
        <strong style={{ color: C.muted }}>Dr. K. M. Cherian</strong>
      </div>

      {/* HERO */}
      <div style={{ background: C.white, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1060, margin: "0 auto", padding: "22px 16px 0" }}>
          <div style={{ display: "flex", gap: 18, alignItems: "flex-start", flexWrap: "wrap" }}>

            {/* Avatar */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <div style={{ width: 100, height: 100, borderRadius: "50%", background: `linear-gradient(135deg,${C.blue},#0288d1)`, border: `4px solid ${C.blueLight}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 700, color: C.white }}>
                KM
              </div>
              <div style={{ position: "absolute", bottom: 6, right: 6, width: 16, height: 16, background: "#43a047", borderRadius: "50%", border: `3px solid ${C.white}` }} />
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: "0 0 3px" }}>{DOCTOR.name}</h1>
                  <p style={{ fontSize: 12, color: C.faint, fontStyle: "italic", margin: "0 0 5px" }}>{DOCTOR.title}</p>
                  <p style={{ fontSize: 13, fontWeight: 600, color: C.blue, margin: "0 0 6px" }}>{DOCTOR.designation}</p>
                  <div style={{ fontSize: 12, color: C.muted, display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 8 }}>
                    <span>🏥 {DOCTOR.hospital}</span>
                    <span>📍 {DOCTOR.city}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
                    <Chip bg={C.blueLight} color={C.blueDark}>{DOCTOR.specialty}</Chip>
                    <Chip bg={C.greenLight} color={C.green}>✓ Verified</Chip>
                    <Chip bg={C.amber} color={C.amberDark}>🏅 Padma Bhushan</Chip>
                    <Chip bg={C.purple} color={C.purpleDark}>80+ Countries</Chip>
                  </div>
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                    {DOCTOR.languages.map(l => (
                      <span key={l} style={{ background: "#f5f5f5", color: C.muted, border: `1px solid ${C.border}`, borderRadius: 20, padding: "2px 9px", fontSize: 11 }}>{l}</span>
                    ))}
                  </div>
                </div>
                <div style={{ background: "#f9f9f9", border: `1px solid ${C.border}`, borderRadius: 10, padding: "12px 18px", textAlign: "center", flexShrink: 0 }}>
                  <div style={{ fontSize: 36, fontWeight: 700, color: C.orange, lineHeight: 1 }}>5.0</div>
                  <Stars n={5} size={14} />
                  <div style={{ fontSize: 11, color: C.faint, marginTop: 4 }}>842 reviews</div>
                </div>
              </div>

              {/* Stat strip */}
              <div style={{ display: "flex", borderTop: `1px solid ${C.border}`, marginTop: 14, flexWrap: "wrap" }}>
                {[["40+ yrs","Experience"],[DOCTOR.surgeries,"Surgeries"],[DOCTOR.consultFee,"Consult Fee"],[DOCTOR.videoFee,"Video Fee"],[DOCTOR.waitTime,"Wait Time"],[DOCTOR.response,"Response"]].map(([v, l], i) => (
                  <div key={i} style={{ padding: "10px 0", borderRight: `1px solid ${C.border}`, flex: "1 1 80px", textAlign: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.orange }}>{v}</div>
                    <div style={{ fontSize: 10, color: C.faint, marginTop: 1 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tab bar */}
          <div style={{ display: "flex", borderTop: `1px solid ${C.border}`, marginTop: 0, overflowX: "auto" }}>
            {TABS.map(t => (
              <button key={t} onClick={() => setActiveTab(t)} style={{ background: "none", border: "none", borderBottom: activeTab === t ? `3px solid ${C.orange}` : "3px solid transparent", padding: "12px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", color: activeTab === t ? C.orange : C.muted }}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* BODY */}
      <div style={{ maxWidth: 1060, margin: "0 auto", display: "flex", gap: 14, padding: "16px 16px 60px", alignItems: "flex-start" }}>
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          {renderTab()}

          {/* Similar doctors — always visible */}
          <Card>
            <SectionTitle>Similar Cardiac Surgeons</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 10 }}>
              {DOCTOR.similar.map((d, i) => (
                <div key={i} style={{ background: "#f9f9f9", border: `1px solid ${C.border}`, borderRadius: 8, padding: 13, display: "flex", flexDirection: "column", gap: 7 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div style={{ width: 42, height: 42, borderRadius: "50%", background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: C.blueDark, flexShrink: 0 }}>{d.initials}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#1a73e8" }}>{d.name}</div>
                      <div style={{ fontSize: 11, color: C.faint }}>{d.spec}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: C.muted }}>📍 {d.hospital}</div>
                  <div style={{ display: "flex", gap: 5 }}>
                    <Chip bg={C.greenLight} color={C.green}>★ {d.rating}</Chip>
                    <Chip bg="#f5f5f5" color={C.muted}>{d.exp}</Chip>
                  </div>
                  <button style={{ background: C.white, color: C.orange, border: `1px solid ${C.orange}`, borderRadius: 4, padding: 5, fontSize: 11, fontWeight: 600, cursor: "pointer", width: "100%" }}>View Profile</button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Sidebar onBook={goBook} />
      </div>
    </div>
  );
}
