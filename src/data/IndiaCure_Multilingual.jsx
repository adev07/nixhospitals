import { useState, useEffect, useCallback, useRef } from "react";

/* ─── DESIGN TOKENS ─── */
const C = {
  saffron: "#E87722", saffronLight: "#FFF3E8", saffronDark: "#B85A10",
  teal: "#0A7C6A", tealLight: "#E0F2EE", tealDark: "#054D41",
  navy: "#0C3547", navyMid: "#1A5C7A",
  jade: "#27500A", jadeLight: "#EAF3DE",
  gold: "#BA7517", goldLight: "#FAEEDA",
  border: "#E8E2D9", muted: "#6B7280", text: "#1A1A1A",
  white: "#FFFFFF", bg: "#F7F4EF",
};

/* ─── LANGUAGES ─── */
const LANGUAGES = [
  { code: "en",    label: "English",    flag: "🇬🇧", dir: "ltr" },
  { code: "ar",    label: "العربية",    flag: "🇸🇦", dir: "rtl" },
  { code: "ru",    label: "Русский",    flag: "🇷🇺", dir: "ltr" },
  { code: "fr",    label: "Français",   flag: "🇫🇷", dir: "ltr" },
  { code: "de",    label: "Deutsch",    flag: "🇩🇪", dir: "ltr" },
  { code: "zh",    label: "中文",        flag: "🇨🇳", dir: "ltr" },
  { code: "es",    label: "Español",    flag: "🇪🇸", dir: "ltr" },
  { code: "hi",    label: "हिन्दी",      flag: "🇮🇳", dir: "ltr" },
  { code: "pt",    label: "Português",  flag: "🇧🇷", dir: "ltr" },
  { code: "sw",    label: "Kiswahili",  flag: "🇰🇪", dir: "ltr" },
];

/* ─── SOURCE CONTENT (English) ─── */
const SOURCE = {
  topbar_phone: "+91-11-4040-3333",
  topbar_email: "care@indiacure.com",
  topbar_support: "24/7 Support Available",
  nav_links: ["Treatments", "Hospitals", "Doctors", "Ayurveda", "Teleconsult", "About"],
  nav_cta: "Free Consultation →",
  hero_badge: "INDIA'S #1 MEDICAL TOURISM PLATFORM",
  hero_h1_1: "World-Class Healthcare.",
  hero_h1_2: "A Fraction of Western Costs.",
  hero_sub: "Connect with India's top JCI-accredited hospitals and award-winning surgeons. From cardiac surgery to ancient Ayurvedic healing — your journey to wellness starts here.",
  hero_search_placeholder: "Search treatment, hospital or city…",
  hero_search_btn: "Search",
  hero_chips: ["Heart Surgery", "Knee Replacement", "Panchakarma", "IVF", "Hair Transplant", "Brain Surgery"],
  stats: [
    { val: "80,000+", label: "Patients Treated Annually" },
    { val: "140+",    label: "Countries Represented" },
    { val: "Save 80%", label: "vs. Western Costs" },
    { val: "500+",    label: "Partner Specialists" },
  ],
  trust_items: [
    "JCI & NABH Accredited Hospitals",
    "Medical Visa Assistance",
    "Airport–Hospital Transfers",
    "Dedicated Care Manager",
    "24/7 Multilingual Support",
    "Transparent Pricing, No Hidden Fees",
  ],
  treatments_eyebrow: "What We Treat",
  treatments_title: "Surgeries, Therapies & Wellness Programmes",
  treatments_sub: "From complex cardiac procedures to holistic Ayurvedic rehabilitation — India offers the world's most complete spectrum of healthcare at transformative cost savings.",
  treatments_explore: "Explore Treatment →",
  treatments: [
    { name: "Cardiac Surgery",    desc: "Bypass, valve replacement, minimally invasive",    cost: "From ₹2.8L", saving: "Save 80%", tag: "Most Sought" },
    { name: "Orthopaedics",       desc: "Knee & hip replacement, spine surgery, arthroscopy", cost: "From ₹1.6L", saving: "Save 75%", tag: "Top Pick" },
    { name: "Neurosurgery",       desc: "Brain tumour, epilepsy, deep brain stimulation",    cost: "From ₹2.1L", saving: "Save 72%", tag: "" },
    { name: "Oncology",           desc: "Cancer surgery, chemotherapy, proton therapy",      cost: "From ₹2.5L", saving: "Save 70%", tag: "" },
    { name: "Ayurveda & Wellness",desc: "Panchakarma, Shirodhara, Rasayana therapy",         cost: "From ₹45K",  saving: "Save 85%", tag: "Exclusive" },
    { name: "Ophthalmology",      desc: "LASIK, cataract removal, retinal detachment",       cost: "From ₹35K",  saving: "Save 65%", tag: "" },
    { name: "Dental Care",        desc: "Implants, veneers, full-mouth rehabilitation",      cost: "From ₹25K",  saving: "Save 60%", tag: "" },
    { name: "Fertility / IVF",    desc: "IVF, IUI, genetic testing, surrogacy support",      cost: "From ₹1.2L", saving: "Save 68%", tag: "" },
    { name: "Hair Transplant",    desc: "FUE, FUT, PRP therapy, beard restoration",          cost: "From ₹40K",  saving: "Save 78%", tag: "" },
    { name: "Cosmetic Surgery",   desc: "Rhinoplasty, liposuction, facelifts, tummy tuck",  cost: "From ₹80K",  saving: "Save 65%", tag: "" },
    { name: "Organ Transplant",   desc: "Kidney, liver, bone marrow, heart transplant",      cost: "From ₹8L",   saving: "Save 82%", tag: "" },
    { name: "Robotic Surgery",    desc: "Prostatectomy, bariatric, gynaecological robotic",  cost: "From ₹3.5L", saving: "Save 74%", tag: "" },
  ],
  hospitals_eyebrow: "Partner Hospitals",
  hospitals_title: "JCI-Accredited Hospitals Trusted by 80,000+ International Patients",
  hospitals_sub: "Every partner hospital is independently accredited, vetted for surgical outcomes, and staffed by internationally trained specialists.",
  hospitals_view_btn: "View →",
  hospitals_all_btn: "View All 120+ Partner Hospitals →",
  doctors_eyebrow: "Top Specialists",
  doctors_title: "Award-Winning Surgeons & Physicians",
  doctors_sub: "Our network includes Padma Bhushan awardees, FRCS fellows, and globally trained specialists with decades of experience treating international patients.",
  doctors_browse_btn: "Browse 500+ Specialists →",
  doctors_book_btn: "Book →",
  ayurveda_eyebrow: "Ayurvedic Healing",
  ayurveda_title: "Ancient Wisdom. Modern Wellness.",
  ayurveda_sub: "Kerala's world-renowned Ayurvedic centres offer therapeutic programmes certified by the Government of India, combining 5,000-year-old healing traditions with clinical rigour.",
  ayurveda_enquire_btn: "Enquire",
  ayurveda_items: [
    { name: "Panchakarma Detox",  duration: "7–21 days",  desc: "Deep cellular purification using five classical detox therapies — Vamana, Virechana, Basti, Nasya, Raktamokshana.", price: "From ₹55,000" },
    { name: "Shirodhara",         duration: "14–21 days", desc: "Continuous warm medicated oil stream on the forehead, reversing stress-induced neurological imbalance.", price: "From ₹28,000" },
    { name: "Rasayana Therapy",   duration: "21–30 days", desc: "Anti-ageing rejuvenation using rare Himalayan herbs, revitalising immunity and cognitive function.", price: "From ₹72,000" },
    { name: "Kizhi & Pizhichil",  duration: "10–14 days", desc: "Bolus massage and oil bath therapy for chronic joint disorders and paralysis recovery.", price: "From ₹42,000" },
  ],
  teleconsult_eyebrow: "Teleconsultation",
  teleconsult_title: "Consult India's Best Doctors. From Your Home.",
  teleconsult_sub: "Get second opinions, initial assessments, and post-treatment follow-ups via secure HD video call — available in 15+ languages, 7 days a week.",
  teleconsult_features: [
    { title: "HD Video Consultations",     desc: "End-to-end encrypted, HIPAA-compliant calls with your specialist" },
    { title: "Digital Report Sharing",     desc: "Upload scans, MRI reports, blood work securely before your session" },
    { title: "E-Prescription & Follow-up", desc: "Receive digitally signed prescriptions within 1 hour of consultation" },
    { title: "Slot Booking & Reminders",   desc: "Calendar integration with SMS & WhatsApp reminders for every appointment" },
  ],
  booking_title: "Book an Appointment",
  booking_fields: ["Treatment / Specialty", "Preferred Doctor", "Preferred Date"],
  booking_placeholders: ["e.g. Cardiac Surgery", "Any specialist", "Select date"],
  booking_type_label: "Consultation Type",
  booking_types: ["Video Call", "In-Person", "Phone"],
  booking_btn: "Confirm Booking →",
  booking_note: "Free for first consultation · No credit card required",
  teleconsult_btns: ["Book a Free Teleconsult →", "See Available Slots"],
  steps_eyebrow: "Your Journey",
  steps_title: "From Diagnosis to Recovery — We're With You",
  steps_sub: "A seamless, white-glove experience from your first enquiry to post-treatment follow-up at home.",
  steps_cta: "Start Your Journey — It's Free →",
  steps: [
    { n: "01", title: "Free Consultation",       desc: "Share your medical reports. Our care coordinators review and match you with the right specialist — within 24 hours." },
    { n: "02", title: "Treatment Plan & Quote",   desc: "Receive a detailed treatment plan with transparent cost breakdown, hospital options, and timeline." },
    { n: "03", title: "Visa & Travel Assistance", desc: "We handle your medical visa invitation letter, airport transfers, accommodation near the hospital." },
    { n: "04", title: "Treatment & Recovery",     desc: "Your assigned care manager is with you at every step — pre-op, surgery, recovery, and discharge." },
    { n: "05", title: "Follow-up from Home",      desc: "Post-treatment teleconsults with your surgeon from wherever you are in the world." },
  ],
  testimonials_eyebrow: "Patient Stories",
  testimonials_title: "Thousands Healed. Millions Saved.",
  testimonials_sub: "Real experiences from real patients across 140 countries who chose India for their medical journey.",
  testimonials: [
    { initials:"HA", name:"Hamad Al-Rashidi", country:"Qatar 🇶🇦",    treatment:"Triple CABG – Apollo Chennai",     text:"Three hospitals in the USA told me my case was too complex. Apollo's cardiac team operated within 72 hours of my arrival. I flew back fully recovered." },
    { initials:"ST", name:"Sarah Thompson",   country:"UK 🇬🇧",         treatment:"Knee Replacement – Fortis Gurgaon",text:"The procedure cost me one-fifth of the NHS estimate. The physiotherapy and aftercare were world-class. I was walking on Day 3." },
    { initials:"RM", name:"Robert Mensah",    country:"Ghana 🇬🇭",       treatment:"Liver Transplant – Narayana",      text:"Narayana Health gave me a second life. The entire coordination — visa, airport pickup, insurance — was handled seamlessly." },
    { initials:"YK", name:"Yuki Kawamoto",    country:"Japan 🇯🇵",       treatment:"Panchakarma – Kerala Ayurveda",    text:"14 days of Panchakarma in Kerala healed what three years of Western medicine could not. I sleep, breathe, and feel 20 years younger." },
  ],
  faq_eyebrow: "Frequently Asked",
  faq_title: "Everything You Need to Know About Medical Tourism in India",
  faq: [
    { q: "How much can I save on surgery compared to the USA or UK?",   a: "Patients typically save 60–85% compared to equivalent procedures in the USA, UK, or Australia. A heart bypass surgery costing $100,000 in the US can be done for ₹2.8–4.5 Lakhs at a JCI-accredited Indian hospital." },
    { q: "Are Indian hospitals internationally accredited?",             a: "Yes. Our partner hospitals hold JCI and NABH accreditations — the gold standards of global hospital quality. Many also hold ISO 9001, NABL, and CAP laboratory certifications." },
    { q: "What is a medical visa and how do I apply?",                   a: "India offers a specific 'Medical Visa' (M-Visa) for patients travelling for treatment. It is valid for one year with multiple entries. We provide a free hospital invitation letter." },
    { q: "Is Ayurveda scientifically validated?",                        a: "Yes. India's Ministry of AYUSH regulates Ayurvedic practice rigorously. Panchakarma and other therapies have peer-reviewed clinical evidence for chronic conditions and rehabilitation." },
    { q: "What happens if complications arise after I return home?",     a: "All our partner specialists offer secure teleconsultation follow-ups. In the rare case of complications, our 24/7 medical coordinator team connects you back with your treating doctor immediately." },
    { q: "Can I combine treatment with tourism and wellness stays?",     a: "Absolutely. Many patients choose recovery programmes in Kerala Ayurveda resorts, Himachal wellness retreats, or Rajasthan heritage hotels. We coordinate complete travel itineraries alongside your medical journey." },
  ],
  cta_title: "Ready to Begin Your Medical Journey to India?",
  cta_sub: "Free consultation. Transparent pricing. Zero commitment. Our care coordinator will reach out within 24 hours.",
  cta_btn1: "Get a Free Treatment Quote →",
  cta_btn2: "Book a Video Consultation",
  footer_desc: "India's leading medical tourism platform — connecting international patients with world-class healthcare since 2014.",
  footer_cols: [
    { title: "Treatments", links: ["Cardiac Surgery","Knee Replacement","Oncology","Ayurveda","IVF & Fertility","Hair Transplant"] },
    { title: "Hospitals",  links: ["Apollo Chennai","Narayana Bangalore","Medanta Gurgaon","Fortis","Kokilaben Mumbai","AIIMS Delhi"] },
    { title: "Company",    links: ["About Us","How It Works","Partner with Us","Media & Press","Privacy Policy","Terms of Service"] },
  ],
  footer_copy: "© 2025 IndiaCure Medical Tourism Pvt. Ltd. · Registered with Ministry of Tourism, Government of India",
  footer_badges: ["JCI Certified","NABH Partner","ISO 27001 Secure"],
};

/* ─── TRANSLATION CACHE ─── */
const cache = {};

async function translateContent(content, targetLang) {
  if (targetLang === "en") return content;
  const key = `${targetLang}__${JSON.stringify(content).slice(0,80)}`;
  if (cache[key]) return cache[key];

  const prompt = `You are a professional medical translation engine. Translate the following JSON object from English to ${targetLang} language.
RULES:
- Return ONLY valid JSON, nothing else — no markdown, no code fences, no preamble.
- Preserve all JSON keys exactly as-is.
- Preserve all emojis, ₹ signs, numbers, brand names (Apollo, Narayana, Medanta, Fortis, IndiaCure), medical abbreviations (JCI, NABH, NABH, IVF, LASIK, CABG) without translating them.
- Translate all English text values naturally and fluently into ${targetLang}.
- For Arabic, use right-to-left natural phrasing.
- Preserve array structures exactly.

JSON to translate:
${JSON.stringify(content)}`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 8000,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await response.json();
  const raw = data.content?.find(b => b.type === "text")?.text || "";
  const clean = raw.replace(/```json|```/g, "").trim();
  try {
    const parsed = JSON.parse(clean);
    cache[key] = parsed;
    return parsed;
  } catch {
    return content;
  }
}

/* ─── TRANSLATION CONTEXT ─── */
const TransCtx = ({ children, t, loading }) => children({ t, loading });

/* ─── MICRO COMPONENTS ─── */
function Stars({ n = 5 }) {
  return <span style={{ color: C.gold, fontSize: 13, letterSpacing: 1 }}>{"★".repeat(n)}{"☆".repeat(5 - n)}</span>;
}
function Badge({ children, bg, color }) {
  return <span style={{ background: bg, color, fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 20, whiteSpace: "nowrap", letterSpacing: 0.3 }}>{children}</span>;
}

/* ─── LANGUAGE SELECTOR ─── */
function LangSelector({ current, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const lang = LANGUAGES.find(l => l.code === current);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, padding: "6px 12px", color: C.white, fontSize: 13, fontFamily: "sans-serif", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}
      >
        <span>{lang?.flag}</span>
        <span>{lang?.label}</span>
        <span style={{ fontSize: 10, opacity: 0.7 }}>▼</span>
      </button>
      {open && (
        <div style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, background: C.navy, border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, overflow: "hidden", zIndex: 999, minWidth: 160, boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}>
          {LANGUAGES.map(l => (
            <button key={l.code} onClick={() => { onChange(l.code); setOpen(false); }} style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 14px",
              background: l.code === current ? "rgba(232,119,34,0.2)" : "transparent",
              border: "none", color: l.code === current ? C.saffron : "#CBD8E0",
              fontSize: 13, fontFamily: "sans-serif", cursor: "pointer", textAlign: "left",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
            }}>
              <span style={{ fontSize: 18 }}>{l.flag}</span>
              <span>{l.label}</span>
              {l.code === current && <span style={{ marginLeft: "auto", fontSize: 11, color: C.saffron }}>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── TRANSLATION SKELETON ─── */
function Skeleton({ w = "80%", h = 16, style = {} }) {
  return (
    <span style={{
      display: "inline-block", width: w, height: h, borderRadius: 4,
      background: "linear-gradient(90deg, rgba(255,255,255,0.08) 25%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0.08) 75%)",
      backgroundSize: "200% 100%",
      animation: "shimmer 1.4s infinite",
      verticalAlign: "middle",
      ...style,
    }} />
  );
}

/* ─── TRANSLATED TEXT ─── */
function T({ val, loading, tag: Tag = "span", style = {}, className = "" }) {
  if (loading && val !== undefined) {
    return <Skeleton w={typeof val === "string" ? `${Math.min(Math.max(val.length * 8, 60), 300)}px` : "120px"} h={14} />;
  }
  return <Tag style={style} className={className}>{val}</Tag>;
}

/* ─── HOSPITALS DATA (static, names not translated) ─── */
const HOSPITALS = [
  { abbr:"AH", name:"Apollo Hospitals",          city:"Chennai",   rating:4.9, reviews:3820, accr:["JCI","NABH","NABL"], specialties:"Cardiac · Oncology · Robotic", color:"#E6F1FB", textColor:"#0C447C" },
  { abbr:"NH", name:"Narayana Health City",       city:"Bangalore", rating:4.9, reviews:3100, accr:["JCI","NABH"],        specialties:"Cardiac · Oncology · IVF",     color:"#EAF3DE", textColor:"#27500A" },
  { abbr:"MD", name:"Medanta – The Medicity",     city:"Gurgaon",   rating:4.8, reviews:2690, accr:["JCI","NABH","NABL"], specialties:"Cardiac · Neuro · Robotic",    color:"#E0F2EE", textColor:"#0F6E56" },
  { abbr:"FH", name:"Fortis Memorial Research",   city:"Gurgaon",   rating:4.8, reviews:2140, accr:["JCI","NABH"],        specialties:"Ortho · Neuro · Spine",        color:"#FAEEDA", textColor:"#633806" },
  { abbr:"KH", name:"Kokilaben Ambani Hospital",  city:"Mumbai",    rating:4.8, reviews:1980, accr:["JCI","NABH"],        specialties:"Oncology · Cardiac · IVF",     color:"#FBEAF0", textColor:"#72243E" },
  { abbr:"MX", name:"Max Super Speciality",       city:"New Delhi", rating:4.7, reviews:2870, accr:["NABH","NABL"],       specialties:"Ortho · Oncology · Dental",    color:"#F1EFE8", textColor:"#444441" },
];
const DOCTORS = [
  { initials:"KM", name:"Dr. K. M. Cherian", spec:"Cardiothoracic Surgery", hospital:"Apollo, Chennai",    exp:"40 yrs", rating:5.0, award:"Padma Bhushan",   color:"#E6F1FB", tc:"#0C447C" },
  { initials:"DS", name:"Dr. Devi Shetty",   spec:"Cardiac Surgery",        hospital:"Narayana, Bangalore",exp:"35 yrs", rating:5.0, award:"Padma Bhushan",   color:"#EAF3DE", tc:"#27500A" },
  { initials:"NT", name:"Dr. Naresh Trehan", spec:"Cardiothoracic Surgery", hospital:"Medanta, Gurgaon",   exp:"45 yrs", rating:4.9, award:"Padma Vibhushan", color:"#FAEEDA", tc:"#633806" },
  { initials:"SN", name:"Dr. Sudha Narasimhan",spec:"Fertility & IVF",     hospital:"Manipal, Mumbai",    exp:"28 yrs", rating:4.9, award:"FISAR Fellow",     color:"#FBEAF0", tc:"#72243E" },
];
const TREATMENT_ICONS = ["❤️","🦴","🧠","🎗️","🌿","👁️","🦷","🧬","💆","✨","🫀","🔬"];
const AYURVEDA_ICONS  = ["🌿","🧘","💫","🏺"];
const TRUST_ICONS     = ["🏅","✈️","🏠","👨‍⚕️","💬","💳"];
const TELECONSULT_ICONS = ["🎥","📋","💊","🔔"];

/* ─── MAIN COMPONENT ─── */
export default function IndiaCureMultilingual() {
  const [lang, setLang]       = useState("en");
  const [t, setT]             = useState(SOURCE);
  const [loading, setLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const prevLang = useRef("en");

  /* scroll listener */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* RTL support */
  const dir = LANGUAGES.find(l => l.code === lang)?.dir || "ltr";

  /* translate on lang change */
  const switchLang = useCallback(async (code) => {
    if (code === prevLang.current) return;
    prevLang.current = code;
    setLang(code);
    if (code === "en") { setT(SOURCE); return; }
    setLoading(true);
    try {
      const translated = await translateContent(SOURCE, LANGUAGES.find(l => l.code === code)?.label || code);
      setT(translated);
    } catch {
      setT(SOURCE);
    } finally {
      setLoading(false);
    }
  }, []);

  /* shimmer keyframe injected once */
  useEffect(() => {
    const id = "ic-shimmer-style";
    if (!document.getElementById(id)) {
      const s = document.createElement("style");
      s.id = id;
      s.textContent = `@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }`;
      document.head.appendChild(s);
    }
  }, []);

  const isRTL = dir === "rtl";

  return (
    <div dir={dir} style={{ fontFamily: "'Georgia','Times New Roman',serif", background: C.bg, color: C.text, overflowX: "hidden" }}>

      {/* ── TOPBAR ── */}
      <div style={{ background: C.navy, padding: "6px 20px", fontSize: 12, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", gap: 20, color: "#A8C4D4", flexWrap: "wrap" }}>
          <span>📞 {t.topbar_phone}</span>
          <span>📧 {t.topbar_email}</span>
          <span style={{ color: "#7FD4B8" }}>● <T val={t.topbar_support} loading={loading} /></span>
        </div>
        <LangSelector current={lang} onChange={switchLang} />
      </div>

      {/* ── NAVBAR ── */}
      <nav style={{ background: scrolled ? "rgba(12,53,71,0.97)" : C.white, borderBottom: scrolled ? "none" : `1px solid ${C.border}`, position: "sticky", top: 0, zIndex: 100, padding: "0 20px", backdropFilter: "blur(10px)", transition: "background 0.3s" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 62, gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg,${C.saffron},${C.teal})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚕</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: scrolled ? C.white : C.navy, letterSpacing: -0.5, lineHeight: 1 }}>IndiaCure</div>
              <div style={{ fontSize: 9, color: scrolled ? "#7FD4B8" : C.teal, letterSpacing: 2, fontFamily: "sans-serif", fontWeight: 600 }}>MEDICAL TOURISM</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap" }}>
            {(t.nav_links || SOURCE.nav_links).map((l, i) => (
              <a key={i} href="#" style={{ color: scrolled ? "#CBD8E0" : C.muted, fontSize: 13, fontWeight: 600, fontFamily: "sans-serif", padding: "8px 10px", textDecoration: "none" }}>
                {loading ? <Skeleton w="60px" style={{ background: "rgba(100,100,100,0.15)" }} /> : l}
              </a>
            ))}
            <a href="#book" style={{ background: C.saffron, color: C.white, fontSize: 13, fontWeight: 700, fontFamily: "sans-serif", padding: "9px 16px", borderRadius: 6, textDecoration: "none", marginLeft: 6, whiteSpace: "nowrap" }}>
              {loading ? <Skeleton w="120px" style={{ background: "rgba(255,255,255,0.3)" }} /> : (t.nav_cta || SOURCE.nav_cta)}
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div style={{ background: `linear-gradient(135deg,${C.navy} 0%,#1A5C7A 45%,#0A7C6A 100%)`, padding: "80px 20px 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position:"absolute", top:-80, right:-80, width:400, height:400, borderRadius:"50%", background:"rgba(232,119,34,0.08)" }}/>
        <div style={{ maxWidth:1120, margin:"0 auto", display:"flex", gap:40, alignItems:"center", flexWrap:"wrap", position:"relative", zIndex:1 }}>
          <div style={{ flex:"1 1 460px" }}>
            <div style={{ display:"inline-block", background:"rgba(232,119,34,0.18)", color:"#FFD080", fontSize:12, fontWeight:700, fontFamily:"sans-serif", padding:"5px 14px", borderRadius:20, marginBottom:18, letterSpacing:1 }}>
              🇮🇳 {loading ? <Skeleton w="240px" style={{ background:"rgba(255,255,255,0.2)" }} /> : (t.hero_badge || SOURCE.hero_badge)}
            </div>
            <h1 style={{ fontSize:42, fontWeight:900, color:C.white, lineHeight:1.1, margin:"0 0 16px" }}>
              {loading ? <><Skeleton w="340px" h={42} style={{ display:"block", marginBottom:8 }}/><Skeleton w="280px" h={42} style={{ display:"block", background:"rgba(255,208,128,0.25)" }}/></> : (
                <>{t.hero_h1_1 || SOURCE.hero_h1_1}<br/><span style={{ color:"#FFD080" }}>{t.hero_h1_2 || SOURCE.hero_h1_2}</span></>
              )}
            </h1>
            <p style={{ fontSize:16, color:"#A8C4D4", lineHeight:1.7, margin:"0 0 28px", fontFamily:"sans-serif" }}>
              {loading ? <><Skeleton w="100%" h={14} style={{ display:"block", marginBottom:6 }}/><Skeleton w="80%" h={14} style={{ display:"block" }}/></> : (t.hero_sub || SOURCE.hero_sub)}
            </p>
            <div style={{ background:C.white, borderRadius:10, padding:"6px 6px 6px 16px", display:"flex", alignItems:"center", gap:10, maxWidth:540, boxShadow:"0 8px 32px rgba(0,0,0,0.25)", marginBottom:24 }}>
              <span style={{ fontSize:18 }}>🔍</span>
              <input placeholder={loading ? "…" : (t.hero_search_placeholder || SOURCE.hero_search_placeholder)} style={{ flex:1, border:"none", outline:"none", fontSize:15, fontFamily:"sans-serif", color:C.text, background:"transparent", padding:"8px 0" }} />
              <button style={{ background:C.saffron, color:C.white, border:"none", borderRadius:8, padding:"10px 20px", fontSize:14, fontWeight:700, fontFamily:"sans-serif", cursor:"pointer" }}>
                {loading ? "…" : (t.hero_search_btn || SOURCE.hero_search_btn)}
              </button>
            </div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {(t.hero_chips || SOURCE.hero_chips).map((chip, i) => (
                <span key={i} style={{ background:"rgba(255,255,255,0.1)", color:"#CBD8E0", fontSize:12, padding:"5px 12px", borderRadius:20, cursor:"pointer", fontFamily:"sans-serif", border:"1px solid rgba(255,255,255,0.15)" }}>
                  {loading ? <Skeleton w="80px" style={{ background:"rgba(255,255,255,0.15)" }}/> : chip}
                </span>
              ))}
            </div>
          </div>
          {/* Stat cards */}
          <div style={{ flex:"0 0 270px", display:"flex", flexDirection:"column", gap:12 }}>
            {(t.stats || SOURCE.stats).map((s, i) => (
              <div key={i} style={{ background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:10, padding:"14px 18px", display:"flex", alignItems:"center", gap:14 }}>
                <span style={{ fontSize:26 }}>{["👤","🌍","💰","🏥"][i]}</span>
                <div>
                  <div style={{ fontSize:20, fontWeight:900, color:"#FFD080", lineHeight:1, fontFamily:"sans-serif" }}>{s.val}</div>
                  <div style={{ fontSize:12, color:"#A8C4D4", marginTop:2, fontFamily:"sans-serif" }}>
                    {loading ? <Skeleton w="100px" style={{ background:"rgba(255,255,255,0.12)" }}/> : s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TRUST STRIP ── */}
      <div style={{ background:C.white, borderBottom:`1px solid ${C.border}`, padding:"12px 20px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto", display:"flex", alignItems:"center", gap:20, flexWrap:"wrap", justifyContent:"center" }}>
          {(t.trust_items || SOURCE.trust_items).map((item, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, color:C.muted, fontFamily:"sans-serif", whiteSpace:"nowrap" }}>
              <span style={{ fontSize:15 }}>{TRUST_ICONS[i]}</span>
              {loading ? <Skeleton w="130px" style={{ background:"rgba(0,0,0,0.06)" }}/> : <span>{item}</span>}
            </div>
          ))}
        </div>
      </div>

      {/* ── TREATMENTS ── */}
      <section style={{ background:C.bg, padding:"64px 20px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <div style={{ marginBottom:40, textAlign:"center" }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.saffron, letterSpacing:2, fontFamily:"sans-serif", marginBottom:10, textTransform:"uppercase" }}>
              {loading ? <Skeleton w="120px" style={{ background:"rgba(232,119,34,0.15)" }}/> : (t.treatments_eyebrow||SOURCE.treatments_eyebrow)}
            </div>
            <h2 style={{ fontSize:26, fontWeight:900, color:C.navy, margin:"0 0 10px" }}>
              {loading ? <Skeleton w="400px" h={28} style={{ display:"inline-block" }}/> : (t.treatments_title||SOURCE.treatments_title)}
            </h2>
            <p style={{ fontSize:14, color:C.muted, maxWidth:560, margin:"0 auto", lineHeight:1.7, fontFamily:"sans-serif" }}>
              {loading ? <><Skeleton w="100%" h={13} style={{ display:"block", marginBottom:5 }}/><Skeleton w="70%" h={13} style={{ display:"block", margin:"0 auto" }}/></> : (t.treatments_sub||SOURCE.treatments_sub)}
            </p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))", gap:14 }}>
            {(t.treatments||SOURCE.treatments).map((tr, i) => (
              <div key={i} style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:18, cursor:"pointer", position:"relative", transition:"transform 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,0.09)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}
              >
                {tr.tag && <div style={{ position:"absolute", top:10, right:10 }}><Badge bg={C.saffronLight} color={C.saffronDark}>{loading ? "…" : tr.tag}</Badge></div>}
                <div style={{ fontSize:28, marginBottom:8 }}>{TREATMENT_ICONS[i]}</div>
                <div style={{ fontSize:14, fontWeight:800, color:C.navy, marginBottom:3 }}>
                  {loading ? <Skeleton w="140px" style={{ background:"rgba(0,0,0,0.06)" }}/> : tr.name}
                </div>
                <div style={{ fontSize:12, color:C.muted, lineHeight:1.5, marginBottom:10, fontFamily:"sans-serif" }}>
                  {loading ? <Skeleton w="160px" h={12} style={{ background:"rgba(0,0,0,0.05)" }}/> : tr.desc}
                </div>
                <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
                  <span style={{ fontSize:13, fontWeight:700, color:C.saffron }}>{tr.cost}</span>
                  <Badge bg={C.jadeLight} color={C.jade}>{tr.saving}</Badge>
                </div>
                <button style={{ marginTop:12, width:"100%", background:"transparent", border:`1px solid ${C.border}`, borderRadius:6, padding:"7px 0", fontSize:11, fontWeight:700, color:C.navyMid, cursor:"pointer", fontFamily:"sans-serif" }}>
                  {loading ? "…" : (t.treatments_explore||SOURCE.treatments_explore)}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNER HOSPITALS ── */}
      <section style={{ background:C.white, padding:"64px 20px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <div style={{ marginBottom:40, textAlign:"center" }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.saffron, letterSpacing:2, fontFamily:"sans-serif", marginBottom:10 }}>
              {loading ? <Skeleton w="120px" style={{ background:"rgba(232,119,34,0.15)" }}/> : (t.hospitals_eyebrow||SOURCE.hospitals_eyebrow)}
            </div>
            <h2 style={{ fontSize:26, fontWeight:900, color:C.navy, margin:"0 0 10px" }}>
              {loading ? <Skeleton w="460px" h={28} style={{ display:"inline-block" }}/> : (t.hospitals_title||SOURCE.hospitals_title)}
            </h2>
            <p style={{ fontSize:14, color:C.muted, maxWidth:560, margin:"0 auto", fontFamily:"sans-serif" }}>
              {loading ? <Skeleton w="380px" h={13} style={{ display:"inline-block" }}/> : (t.hospitals_sub||SOURCE.hospitals_sub)}
            </p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))", gap:16 }}>
            {HOSPITALS.map((h, i) => (
              <div key={i} style={{ border:`1px solid ${C.border}`, borderRadius:14, overflow:"hidden", background:C.white }}>
                <div style={{ background:h.color, padding:"18px 20px", display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:48, height:48, borderRadius:10, background:h.textColor, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:900, color:C.white, flexShrink:0 }}>{h.abbr}</div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:800, color:h.textColor }}>{h.name}</div>
                    <div style={{ fontSize:12, color:h.textColor, opacity:0.75, fontFamily:"sans-serif" }}>📍 {h.city}</div>
                  </div>
                </div>
                <div style={{ padding:"14px 20px" }}>
                  <div style={{ display:"flex", gap:6, marginBottom:8, flexWrap:"wrap" }}>
                    {h.accr.map(a => <Badge key={a} bg={C.goldLight} color={C.gold}>{a}</Badge>)}
                  </div>
                  <div style={{ fontSize:12, color:C.muted, fontFamily:"sans-serif", marginBottom:10 }}>{h.specialties}</div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                      <Stars n={5}/>
                      <span style={{ fontSize:12, color:C.muted, fontFamily:"sans-serif" }}>{h.rating} ({h.reviews.toLocaleString()})</span>
                    </div>
                    <button style={{ background:C.saffron, color:C.white, border:"none", borderRadius:6, padding:"6px 14px", fontSize:12, fontWeight:700, cursor:"pointer", fontFamily:"sans-serif" }}>
                      {loading ? "…" : (t.hospitals_view_btn||SOURCE.hospitals_view_btn)}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:28 }}>
            <a href="#" style={{ display:"inline-block", border:`2px solid ${C.saffron}`, color:C.saffron, padding:"12px 28px", borderRadius:8, fontWeight:700, fontFamily:"sans-serif", fontSize:14, textDecoration:"none" }}>
              {loading ? <Skeleton w="220px" style={{ background:"rgba(232,119,34,0.15)" }}/> : (t.hospitals_all_btn||SOURCE.hospitals_all_btn)}
            </a>
          </div>
        </div>
      </section>

      {/* ── DOCTORS ── */}
      <section style={{ background:C.bg, padding:"64px 20px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <div style={{ marginBottom:40, textAlign:"center" }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.saffron, letterSpacing:2, fontFamily:"sans-serif", marginBottom:10 }}>
              {loading ? <Skeleton w="100px" style={{ background:"rgba(232,119,34,0.15)" }}/> : (t.doctors_eyebrow||SOURCE.doctors_eyebrow)}
            </div>
            <h2 style={{ fontSize:26, fontWeight:900, color:C.navy, margin:"0 0 10px" }}>
              {loading ? <Skeleton w="380px" h={28} style={{ display:"inline-block" }}/> : (t.doctors_title||SOURCE.doctors_title)}
            </h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))", gap:16 }}>
            {DOCTORS.map((d, i) => (
              <div key={i} style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:14, overflow:"hidden" }}>
                <div style={{ background:d.color, padding:"22px 18px 18px", textAlign:"center" }}>
                  <div style={{ width:56, height:56, borderRadius:"50%", background:d.tc, margin:"0 auto 8px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:900, color:C.white }}>{d.initials}</div>
                  <div style={{ fontSize:14, fontWeight:800, color:d.tc }}>{d.name}</div>
                  <div style={{ fontSize:11, color:d.tc, opacity:0.8, fontFamily:"sans-serif", marginTop:2 }}>{d.spec}</div>
                </div>
                <div style={{ padding:"12px 16px" }}>
                  <div style={{ fontSize:12, color:C.muted, fontFamily:"sans-serif", marginBottom:8 }}>🏥 {d.hospital}</div>
                  <div style={{ display:"flex", gap:6, marginBottom:10, flexWrap:"wrap" }}>
                    <Badge bg={C.jadeLight} color={C.jade}>{d.exp}</Badge>
                    <Badge bg={C.goldLight} color={C.gold}>🏅 {d.award}</Badge>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                      <Stars n={5}/><span style={{ fontSize:12, color:C.muted, fontFamily:"sans-serif" }}>{d.rating}</span>
                    </div>
                    <button style={{ background:"transparent", border:`1px solid ${C.saffron}`, color:C.saffron, borderRadius:6, padding:"5px 12px", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"sans-serif" }}>
                      {loading ? "…" : (t.doctors_book_btn||SOURCE.doctors_book_btn)}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:28 }}>
            <a href="#" style={{ display:"inline-block", background:C.navy, color:C.white, padding:"12px 28px", borderRadius:8, fontWeight:700, fontFamily:"sans-serif", fontSize:14, textDecoration:"none" }}>
              {loading ? <Skeleton w="200px" style={{ background:"rgba(255,255,255,0.2)" }}/> : (t.doctors_browse_btn||SOURCE.doctors_browse_btn)}
            </a>
          </div>
        </div>
      </section>

      {/* ── AYURVEDA ── */}
      <section style={{ background:C.tealDark, padding:"64px 20px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-80, right:-80, width:360, height:360, borderRadius:"50%", background:"rgba(10,124,106,0.25)" }}/>
        <div style={{ maxWidth:1120, margin:"0 auto", position:"relative", zIndex:1 }}>
          <div style={{ marginBottom:40, textAlign:"center" }}>
            <div style={{ fontSize:11, fontWeight:700, color:"#7FD4B8", letterSpacing:2, fontFamily:"sans-serif", marginBottom:10 }}>
              {loading ? <Skeleton w="120px" style={{ background:"rgba(127,212,184,0.2)" }}/> : (t.ayurveda_eyebrow||SOURCE.ayurveda_eyebrow)}
            </div>
            <h2 style={{ fontSize:26, fontWeight:900, color:C.white, margin:"0 0 10px" }}>
              {loading ? <Skeleton w="320px" h={28} style={{ display:"inline-block", background:"rgba(255,255,255,0.15)" }}/> : (t.ayurveda_title||SOURCE.ayurveda_title)}
            </h2>
            <p style={{ fontSize:14, color:"#A8C4D4", maxWidth:520, margin:"0 auto", fontFamily:"sans-serif", lineHeight:1.7 }}>
              {loading ? <><Skeleton w="100%" h={13} style={{ display:"block", background:"rgba(255,255,255,0.1)", marginBottom:5 }}/><Skeleton w="70%" h={13} style={{ display:"block", background:"rgba(255,255,255,0.1)", margin:"0 auto" }}/></> : (t.ayurveda_sub||SOURCE.ayurveda_sub)}
            </p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
            {(t.ayurveda_items||SOURCE.ayurveda_items).map((a, i) => (
              <div key={i} style={{ background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.13)", borderRadius:14, padding:"22px 18px", backdropFilter:"blur(4px)" }}>
                <div style={{ fontSize:32, marginBottom:10 }}>{AYURVEDA_ICONS[i]}</div>
                <div style={{ fontSize:14, fontWeight:800, color:C.white, marginBottom:3 }}>
                  {loading ? <Skeleton w="160px" style={{ background:"rgba(255,255,255,0.15)" }}/> : a.name}
                </div>
                <div style={{ fontSize:12, color:"#7FD4B8", fontFamily:"sans-serif", marginBottom:8 }}>⏱ {a.duration}</div>
                <div style={{ fontSize:12, color:"#A8C4D4", lineHeight:1.6, fontFamily:"sans-serif", marginBottom:14 }}>
                  {loading ? <><Skeleton w="100%" h={11} style={{ display:"block", background:"rgba(255,255,255,0.1)", marginBottom:4 }}/><Skeleton w="80%" h={11} style={{ display:"block", background:"rgba(255,255,255,0.1)" }}/></> : a.desc}
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:13, fontWeight:800, color:"#FFD080" }}>{a.price}</span>
                  <button style={{ background:C.saffron, color:C.white, border:"none", borderRadius:6, padding:"6px 14px", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"sans-serif" }}>
                    {loading ? "…" : (t.ayurveda_enquire_btn||SOURCE.ayurveda_enquire_btn)}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TELECONSULT ── */}
      <section style={{ background:C.white, padding:"64px 20px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto", display:"flex", gap:48, alignItems:"flex-start", flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 380px" }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.saffron, letterSpacing:2, fontFamily:"sans-serif", marginBottom:12 }}>
              {loading ? <Skeleton w="110px" style={{ background:"rgba(232,119,34,0.15)" }}/> : (t.teleconsult_eyebrow||SOURCE.teleconsult_eyebrow)}
            </div>
            <h2 style={{ fontSize:26, fontWeight:900, color:C.navy, margin:"0 0 14px" }}>
              {loading ? <Skeleton w="340px" h={28} style={{ display:"inline-block" }}/> : (t.teleconsult_title||SOURCE.teleconsult_title)}
            </h2>
            <p style={{ fontSize:14, color:C.muted, lineHeight:1.7, fontFamily:"sans-serif", marginBottom:22 }}>
              {loading ? <><Skeleton w="100%" h={12} style={{ display:"block", marginBottom:5 }}/><Skeleton w="75%" h={12} style={{ display:"block" }}/></> : (t.teleconsult_sub||SOURCE.teleconsult_sub)}
            </p>
            {(t.teleconsult_features||SOURCE.teleconsult_features).map((f, i) => (
              <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start", marginBottom:14 }}>
                <span style={{ fontSize:20, flexShrink:0, marginTop:2 }}>{TELECONSULT_ICONS[i]}</span>
                <div>
                  <div style={{ fontSize:13, fontWeight:700, color:C.navy, marginBottom:2 }}>
                    {loading ? <Skeleton w="160px" style={{ background:"rgba(0,0,0,0.06)" }}/> : f.title}
                  </div>
                  <div style={{ fontSize:12, color:C.muted, fontFamily:"sans-serif", lineHeight:1.5 }}>
                    {loading ? <Skeleton w="200px" h={11} style={{ background:"rgba(0,0,0,0.04)" }}/> : f.desc}
                  </div>
                </div>
              </div>
            ))}
            <div style={{ display:"flex", gap:10, flexWrap:"wrap", marginTop:20 }}>
              {(t.teleconsult_btns||SOURCE.teleconsult_btns).map((btn, i) => (
                <button key={i} style={{ background: i===0 ? C.saffron : "transparent", color: i===0 ? C.white : C.navyMid, border:`1px solid ${i===0 ? C.saffron : C.border}`, borderRadius:8, padding:"11px 20px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"sans-serif" }}>
                  {loading ? <Skeleton w="160px" style={{ background:"rgba(255,255,255,0.3)" }}/> : btn}
                </button>
              ))}
            </div>
          </div>

          {/* Booking card */}
          <div style={{ flex:"0 1 320px", background:C.bg, border:`1px solid ${C.border}`, borderRadius:16, padding:22 }}>
            <div style={{ fontSize:13, fontWeight:700, color:C.navy, marginBottom:14, fontFamily:"sans-serif" }}>
              📅 {loading ? <Skeleton w="160px" style={{ background:"rgba(0,0,0,0.06)" }}/> : (t.booking_title||SOURCE.booking_title)}
            </div>
            {(t.booking_fields||SOURCE.booking_fields).map((field, i) => (
              <div key={i} style={{ marginBottom:12 }}>
                <div style={{ fontSize:10, color:C.muted, fontWeight:700, marginBottom:4, fontFamily:"sans-serif", letterSpacing:0.5 }}>
                  {loading ? <Skeleton w="120px" h={10} style={{ background:"rgba(0,0,0,0.05)" }}/> : field.toUpperCase()}
                </div>
                <input placeholder={loading ? "…" : (t.booking_placeholders||SOURCE.booking_placeholders)[i]} style={{ width:"100%", boxSizing:"border-box", border:`1px solid ${C.border}`, borderRadius:8, padding:"9px 11px", fontSize:13, fontFamily:"sans-serif", color:C.text, background:C.white, outline:"none" }}/>
              </div>
            ))}
            <div style={{ marginBottom:16 }}>
              <div style={{ fontSize:10, color:C.muted, fontWeight:700, marginBottom:8, fontFamily:"sans-serif", letterSpacing:0.5 }}>
                {loading ? <Skeleton w="120px" h={10} style={{ background:"rgba(0,0,0,0.05)" }}/> : (t.booking_type_label||SOURCE.booking_type_label).toUpperCase()}
              </div>
              <div style={{ display:"flex", gap:6 }}>
                {(t.booking_types||SOURCE.booking_types).map((type, i) => (
                  <button key={i} style={{ flex:1, border:`1px solid ${i===0 ? C.saffron : C.border}`, background: i===0 ? C.saffronLight : C.white, color: i===0 ? C.saffronDark : C.muted, borderRadius:8, padding:"7px 0", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"sans-serif" }}>
                    {loading ? "…" : type}
                  </button>
                ))}
              </div>
            </div>
            <button style={{ width:"100%", background:C.saffron, color:C.white, border:"none", borderRadius:8, padding:"11px 0", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"sans-serif" }}>
              {loading ? <Skeleton w="160px" style={{ background:"rgba(255,255,255,0.3)" }}/> : (t.booking_btn||SOURCE.booking_btn)}
            </button>
            <div style={{ marginTop:10, fontSize:11, color:C.muted, textAlign:"center", fontFamily:"sans-serif" }}>
              {loading ? <Skeleton w="220px" h={11} style={{ background:"rgba(0,0,0,0.04)" }}/> : (t.booking_note||SOURCE.booking_note)}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ background:C.bg, padding:"64px 20px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <div style={{ marginBottom:44, textAlign:"center" }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.saffron, letterSpacing:2, fontFamily:"sans-serif", marginBottom:10 }}>
              {loading ? <Skeleton w="100px" style={{ background:"rgba(232,119,34,0.15)" }}/> : (t.steps_eyebrow||SOURCE.steps_eyebrow)}
            </div>
            <h2 style={{ fontSize:26, fontWeight:900, color:C.navy, margin:"0 0 10px" }}>
              {loading ? <Skeleton w="400px" h={28} style={{ display:"inline-block" }}/> : (t.steps_title||SOURCE.steps_title)}
            </h2>
          </div>
          <div style={{ display:"flex", gap:0, position:"relative", overflowX:"auto", paddingBottom:8 }}>
            <div style={{ position:"absolute", top:27, left:"8%", right:"8%", height:2, background:`linear-gradient(to right,${C.saffron},${C.teal})`, zIndex:0 }}/>
            {(t.steps||SOURCE.steps).map((s, i) => (
              <div key={i} style={{ flex:1, minWidth:120, padding:"0 8px", textAlign:"center", position:"relative", zIndex:1, cursor:"pointer" }} onClick={() => setActiveStep(i)}>
                <div style={{ width:54, height:54, borderRadius:"50%", margin:"0 auto 14px", background: activeStep===i ? C.saffron : C.white, border:`2px solid ${activeStep===i ? C.saffron : C.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:900, color: activeStep===i ? C.white : C.muted, fontFamily:"sans-serif", transition:"all 0.3s", boxShadow: activeStep===i ? "0 4px 16px rgba(232,119,34,0.4)" : "none" }}>
                  {s.n}
                </div>
                <div style={{ fontSize:12, fontWeight:700, color: activeStep===i ? C.saffron : C.navy, marginBottom:6, lineHeight:1.3 }}>
                  {loading ? <Skeleton w="80px" h={11} style={{ display:"inline-block" }}/> : s.title}
                </div>
                {activeStep===i && (
                  <div style={{ fontSize:11, color:C.muted, lineHeight:1.6, fontFamily:"sans-serif" }}>
                    {loading ? <><Skeleton w="100%" h={10} style={{ display:"block", marginBottom:4 }}/><Skeleton w="80%" h={10} style={{ display:"block", margin:"0 auto" }}/></> : s.desc}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:36 }}>
            <button style={{ background:C.teal, color:C.white, border:"none", borderRadius:8, padding:"13px 32px", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"sans-serif" }}>
              {loading ? <Skeleton w="220px" style={{ background:"rgba(255,255,255,0.3)" }}/> : (t.steps_cta||SOURCE.steps_cta)}
            </button>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background:C.navy, padding:"64px 20px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <div style={{ marginBottom:40, textAlign:"center" }}>
            <div style={{ fontSize:11, fontWeight:700, color:"#7FD4B8", letterSpacing:2, fontFamily:"sans-serif", marginBottom:10 }}>
              {loading ? <Skeleton w="120px" style={{ background:"rgba(127,212,184,0.2)" }}/> : (t.testimonials_eyebrow||SOURCE.testimonials_eyebrow)}
            </div>
            <h2 style={{ fontSize:26, fontWeight:900, color:C.white, margin:"0 0 10px" }}>
              {loading ? <Skeleton w="320px" h={28} style={{ display:"inline-block", background:"rgba(255,255,255,0.15)" }}/> : (t.testimonials_title||SOURCE.testimonials_title)}
            </h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:16 }}>
            {(t.testimonials||SOURCE.testimonials).map((tm, i) => (
              <div key={i} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:14, padding:22 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                  <div style={{ width:42, height:42, borderRadius:"50%", background:C.saffron, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:900, color:C.white, flexShrink:0 }}>{tm.initials}</div>
                  <div>
                    <div style={{ fontSize:13, fontWeight:700, color:C.white }}>{tm.name}</div>
                    <div style={{ fontSize:11, color:"#7FD4B8", fontFamily:"sans-serif" }}>{tm.country}</div>
                  </div>
                </div>
                <div style={{ marginBottom:8 }}>
                  <Badge bg="rgba(10,124,106,0.3)" color="#7FD4B8">{tm.treatment}</Badge>
                </div>
                <p style={{ fontSize:12, color:"#CBD8E0", lineHeight:1.7, fontFamily:"sans-serif", margin:"0 0 12px", fontStyle:"italic" }}>
                  {loading ? <><Skeleton w="100%" h={11} style={{ display:"block", background:"rgba(255,255,255,0.1)", marginBottom:5 }}/><Skeleton w="85%" h={11} style={{ display:"block", background:"rgba(255,255,255,0.1)" }}/></> : `"${tm.text}"`}
                </p>
                <Stars n={5}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ background:C.white, padding:"64px 20px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <div style={{ marginBottom:40, textAlign:"center" }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.saffron, letterSpacing:2, fontFamily:"sans-serif", marginBottom:10 }}>
              {loading ? <Skeleton w="110px" style={{ background:"rgba(232,119,34,0.15)" }}/> : (t.faq_eyebrow||SOURCE.faq_eyebrow)}
            </div>
            <h2 style={{ fontSize:26, fontWeight:900, color:C.navy, margin:0 }}>
              {loading ? <Skeleton w="440px" h={28} style={{ display:"inline-block" }}/> : (t.faq_title||SOURCE.faq_title)}
            </h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(440px,1fr))", gap:18 }}>
            {(t.faq||SOURCE.faq).map((f, i) => (
              <div key={i} style={{ border:`1px solid ${C.border}`, borderRadius:12, padding:20 }}>
                <div style={{ fontSize:13, fontWeight:800, color:C.navy, marginBottom:8, lineHeight:1.4 }}>
                  {loading ? <Skeleton w="90%" h={13} style={{ display:"block" }}/> : `Q: ${f.q}`}
                </div>
                <div style={{ fontSize:12, color:C.muted, lineHeight:1.7, fontFamily:"sans-serif" }}>
                  {loading ? <><Skeleton w="100%" h={11} style={{ display:"block", marginBottom:4 }}/><Skeleton w="75%" h={11} style={{ display:"block" }}/></> : f.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="book" style={{ background:`linear-gradient(135deg,${C.saffron} 0%,#C0551A 100%)`, padding:"64px 20px" }}>
        <div style={{ maxWidth:640, margin:"0 auto", textAlign:"center" }}>
          <div style={{ fontSize:36, marginBottom:14 }}>🇮🇳</div>
          <h2 style={{ fontSize:30, fontWeight:900, color:C.white, margin:"0 0 12px", lineHeight:1.2 }}>
            {loading ? <Skeleton w="400px" h={30} style={{ display:"inline-block", background:"rgba(255,255,255,0.25)" }}/> : (t.cta_title||SOURCE.cta_title)}
          </h2>
          <p style={{ fontSize:15, color:"rgba(255,255,255,0.85)", lineHeight:1.7, fontFamily:"sans-serif", marginBottom:26 }}>
            {loading ? <><Skeleton w="100%" h={13} style={{ display:"block", background:"rgba(255,255,255,0.2)", marginBottom:5 }}/><Skeleton w="70%" h={13} style={{ display:"block", background:"rgba(255,255,255,0.2)", margin:"0 auto" }}/></> : (t.cta_sub||SOURCE.cta_sub)}
          </p>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <button style={{ background:C.white, color:C.saffronDark, border:"none", borderRadius:10, padding:"13px 28px", fontSize:14, fontWeight:800, cursor:"pointer", fontFamily:"sans-serif", boxShadow:"0 4px 20px rgba(0,0,0,0.2)" }}>
              {loading ? <Skeleton w="200px" style={{ background:"rgba(200,100,0,0.15)" }}/> : (t.cta_btn1||SOURCE.cta_btn1)}
            </button>
            <button style={{ background:"transparent", color:C.white, border:"2px solid rgba(255,255,255,0.5)", borderRadius:10, padding:"13px 28px", fontSize:14, fontWeight:800, cursor:"pointer", fontFamily:"sans-serif" }}>
              🎥 {loading ? <Skeleton w="160px" style={{ background:"rgba(255,255,255,0.2)" }}/> : (t.cta_btn2||SOURCE.cta_btn2)}
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background:"#0A1C26", padding:"44px 20px 22px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))", gap:28, marginBottom:36 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
                <div style={{ width:30, height:30, borderRadius:"50%", background:`linear-gradient(135deg,${C.saffron},${C.teal})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15 }}>⚕</div>
                <div style={{ fontSize:17, fontWeight:900, color:C.white, letterSpacing:-0.5 }}>IndiaCure</div>
              </div>
              <p style={{ fontSize:12, color:"#7B9BAE", lineHeight:1.7, fontFamily:"sans-serif" }}>
                {loading ? <><Skeleton w="100%" h={11} style={{ display:"block", background:"rgba(255,255,255,0.07)", marginBottom:4 }}/><Skeleton w="80%" h={11} style={{ display:"block", background:"rgba(255,255,255,0.07)" }}/></> : (t.footer_desc||SOURCE.footer_desc)}
              </p>
            </div>
            {(t.footer_cols||SOURCE.footer_cols).map((col, i) => (
              <div key={i}>
                <div style={{ fontSize:11, fontWeight:700, color:"#7FD4B8", letterSpacing:1.5, marginBottom:12, fontFamily:"sans-serif" }}>
                  {loading ? <Skeleton w="80px" h={10} style={{ background:"rgba(127,212,184,0.2)" }}/> : col.title.toUpperCase()}
                </div>
                {col.links.map((l, j) => (
                  <div key={j} style={{ marginBottom:7 }}>
                    <a href="#" style={{ fontSize:12, color:"#7B9BAE", textDecoration:"none", fontFamily:"sans-serif" }}>
                      {loading ? <Skeleton w={`${60+j*10}px`} h={11} style={{ background:"rgba(255,255,255,0.06)" }}/> : l}
                    </a>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:18, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
            <div style={{ fontSize:11, color:"#4A7080", fontFamily:"sans-serif" }}>
              {loading ? <Skeleton w="380px" h={10} style={{ background:"rgba(255,255,255,0.06)" }}/> : (t.footer_copy||SOURCE.footer_copy)}
            </div>
            <div style={{ display:"flex", gap:8 }}>
              {(t.footer_badges||SOURCE.footer_badges).map((b, i) => (
                <span key={i} style={{ background:"rgba(127,212,184,0.1)", color:"#7FD4B8", fontSize:10, padding:"3px 10px", borderRadius:20, fontFamily:"sans-serif", fontWeight:700, border:"1px solid rgba(127,212,184,0.2)" }}>
                  {loading ? "…" : b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
