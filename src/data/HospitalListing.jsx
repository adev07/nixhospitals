import { useState } from "react";

const HOSPITALS = [
  {
    id: 1,
    name: "Apollo Hospitals",
    city: "Chennai",
    location: "Greams Road, Chennai, Tamil Nadu",
    est: 1984,
    beds: 700,
    rating: 4.9,
    reviews: 3820,
    featured: true,
    accreditation: ["JCI", "NABH", "NABL"],
    rank: "#1 in South India",
    specialties: ["Cardiac Surgery", "Oncology", "Bone Marrow Transplant", "Robotic Surgery"],
    stat1: { val: "₹2.8L", label: "Heart Surgery" },
    stat2: { val: "52", label: "Specialties" },
    stat3: { val: "140+", label: "Countries Served" },
    stat4: { val: "Save 80%", label: "vs. UK Costs" },
    color: "#e3f2fd",
    textColor: "#1565c0",
    abbr: "AH",
  },
  {
    id: 2,
    name: "Fortis Memorial Research Institute",
    city: "Gurgaon",
    location: "Sector 44, Gurugram, Haryana",
    est: 2001,
    beds: 1000,
    rating: 4.8,
    reviews: 2140,
    featured: false,
    accreditation: ["JCI", "NABH"],
    rank: "#2 in North India",
    specialties: ["Orthopedics", "Neurosurgery", "Cardiac Surgery", "Spine Surgery"],
    stat1: { val: "₹3.5L", label: "Knee Replacement" },
    stat2: { val: "45", label: "Specialties" },
    stat3: { val: "100+", label: "Countries Served" },
    stat4: { val: "Save 75%", label: "vs. USA Costs" },
    color: "#fff8e1",
    textColor: "#f57f17",
    abbr: "FH",
  },
  {
    id: 3,
    name: "Kokilaben Dhirubhai Ambani Hospital",
    city: "Mumbai",
    location: "Andheri West, Mumbai, Maharashtra",
    est: 2009,
    beds: 750,
    rating: 4.8,
    reviews: 1980,
    featured: false,
    accreditation: ["JCI", "NABH", "ISO 9001"],
    rank: "#1 in Mumbai",
    specialties: ["Oncology", "Cardiac Surgery", "Fertility / IVF", "Neurosurgery"],
    stat1: { val: "₹4.2L", label: "Cardiac Bypass" },
    stat2: { val: "38", label: "Specialties" },
    stat3: { val: "90+", label: "Countries Served" },
    stat4: { val: "Save 70%", label: "vs. USA Costs" },
    color: "#fce4ec",
    textColor: "#880e4f",
    abbr: "KH",
  },
  {
    id: 4,
    name: "Max Super Speciality Hospital",
    city: "Delhi",
    location: "Saket, New Delhi",
    est: 2000,
    beds: 500,
    rating: 4.7,
    reviews: 2870,
    featured: false,
    accreditation: ["NABH", "NABL"],
    rank: "#3 in Delhi NCR",
    specialties: ["Orthopedics", "Oncology", "Dental", "Cosmetic Surgery"],
    stat1: { val: "₹2.2L", label: "Hip Replacement" },
    stat2: { val: "30", label: "Specialties" },
    stat3: { val: "80+", label: "Countries Served" },
    stat4: { val: "Save 72%", label: "vs. Europe" },
    color: "#e8f5e9",
    textColor: "#2e7d32",
    abbr: "MX",
  },
  {
    id: 5,
    name: "Narayana Health City",
    city: "Bangalore",
    location: "Bommasandra, Bengaluru, Karnataka",
    est: 2001,
    beds: 1400,
    rating: 4.9,
    reviews: 3100,
    featured: true,
    accreditation: ["JCI", "NABH"],
    rank: "#1 in Bangalore",
    specialties: ["Cardiac Surgery", "Oncology", "Fertility / IVF", "Neurosurgery"],
    stat1: { val: "₹1.9L", label: "Heart Surgery" },
    stat2: { val: "30+", label: "Specialties" },
    stat3: { val: "120+", label: "Countries Served" },
    stat4: { val: "Save 85%", label: "vs. USA Costs" },
    color: "#ede7f6",
    textColor: "#4a148c",
    abbr: "NH",
  },
  {
    id: 6,
    name: "KIMS Hospital",
    city: "Hyderabad",
    location: "Minister Road, Secunderabad, Telangana",
    est: 2004,
    beds: 1000,
    rating: 4.7,
    reviews: 1540,
    featured: false,
    accreditation: ["NABH", "ISO 9001"],
    rank: "#1 in Hyderabad",
    specialties: ["Orthopedics", "Neurosurgery", "Cardiac Surgery", "Dental"],
    stat1: { val: "₹1.8L", label: "Spine Surgery" },
    stat2: { val: "40", label: "Specialties" },
    stat3: { val: "60+", label: "Countries Served" },
    stat4: { val: "Save 68%", label: "vs. UK Costs" },
    color: "#fff3e0",
    textColor: "#e65100",
    abbr: "KM",
  },
  {
    id: 7,
    name: "Medanta – The Medicity",
    city: "Gurgaon",
    location: "Sector 38, Gurugram, Haryana",
    est: 2009,
    beds: 1250,
    rating: 4.8,
    reviews: 2690,
    featured: false,
    accreditation: ["JCI", "NABH", "NABL"],
    rank: "#1 in Gurgaon",
    specialties: ["Cardiac Surgery", "Oncology", "Neurosurgery", "Robotic Surgery"],
    stat1: { val: "₹3.8L", label: "Bypass Surgery" },
    stat2: { val: "45", label: "Specialties" },
    stat3: { val: "130+", label: "Countries Served" },
    stat4: { val: "Save 78%", label: "vs. USA Costs" },
    color: "#e0f2f1",
    textColor: "#004d40",
    abbr: "MD",
  },
  {
    id: 8,
    name: "Wockhardt Hospital",
    city: "Mumbai",
    location: "South Mumbai, Maharashtra",
    est: 1989,
    beds: 350,
    rating: 4.6,
    reviews: 980,
    featured: false,
    accreditation: ["JCI", "NABH"],
    rank: "#2 in Mumbai",
    specialties: ["Cardiac Surgery", "Orthopedics", "Cosmetic Surgery"],
    stat1: { val: "₹3.1L", label: "Angioplasty" },
    stat2: { val: "25", label: "Specialties" },
    stat3: { val: "70+", label: "Countries Served" },
    stat4: { val: "Save 65%", label: "vs. USA Costs" },
    color: "#f3e5f5",
    textColor: "#6a1b9a",
    abbr: "WK",
  },
];

const CITIES = ["Chennai", "Delhi", "Gurgaon", "Mumbai", "Bangalore", "Hyderabad", "Pune", "Kolkata", "Ahmedabad", "Jaipur"];
const SPECIALTIES = ["Cardiac Surgery", "Oncology", "Orthopedics", "Fertility / IVF", "Neurosurgery", "Cosmetic Surgery", "Dental", "Robotic Surgery", "Spine Surgery", "Bone Marrow Transplant"];
const ACCREDITATIONS = ["JCI", "NABH", "NABL", "ISO 9001"];
const COST_RANGES = ["Under ₹1L", "₹1L – ₹3L", "₹3L – ₹8L", "Above ₹8L"];
const RATINGS = ["4.5 & above", "4.0 & above", "3.5 & above"];

const cityCount = { Chennai: 8, Delhi: 14, Gurgaon: 9, Mumbai: 11, Bangalore: 12, Hyderabad: 7, Pune: 5, Kolkata: 4, Ahmedabad: 3, Jaipur: 3 };
const specCount = { "Cardiac Surgery": 42, Oncology: 35, Orthopedics: 50, "Fertility / IVF": 28, Neurosurgery: 22, "Cosmetic Surgery": 31, Dental: 19, "Robotic Surgery": 18, "Spine Surgery": 24, "Bone Marrow Transplant": 12 };

const AccrBadge = ({ label }) => {
  const map = {
    JCI: { bg: "#fff3e0", color: "#e65100", border: "#ffcc80" },
    NABH: { bg: "#e8f5e9", color: "#2e7d32", border: "#a5d6a7" },
    NABL: { bg: "#e3f2fd", color: "#1565c0", border: "#90caf9" },
    "ISO 9001": { bg: "#f3e5f5", color: "#6a1b9a", border: "#ce93d8" },
  };
  const s = map[label] || { bg: "#f5f5f5", color: "#555", border: "#ddd" };
  return (
    <span style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, borderRadius: 3, padding: "2px 7px", fontSize: 11, fontWeight: 600 }}>
      {label}
    </span>
  );
};

const RankBadge = ({ label }) => (
  <span style={{ background: "#f3e5f5", color: "#6a1b9a", border: "1px solid #ce93d8", borderRadius: 3, padding: "2px 7px", fontSize: 11, fontWeight: 600 }}>
    {label}
  </span>
);

const FeaturedBadge = () => (
  <span style={{ background: "#fff3e0", color: "#bf360c", border: "1px solid #ffab40", borderRadius: 3, padding: "2px 7px", fontSize: 10, fontWeight: 600 }}>
    ⭐ Featured
  </span>
);

const FilterGroup = ({ title, items, countMap, selected, onToggle, showSeeMore = true }) => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, 5);
  return (
    <div style={{ borderBottom: "1px solid #f0f0f0", padding: "10px 14px" }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#444", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
        {title} <span style={{ fontWeight: 400, fontSize: 11, color: "#999", textTransform: "none", letterSpacing: 0 }}>▾</span>
      </div>
      {visible.map(item => (
        <div key={item} style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6, cursor: "pointer" }} onClick={() => onToggle(item)}>
          <input type="checkbox" checked={selected.includes(item)} onChange={() => {}} style={{ accentColor: "#e87722", width: 13, height: 13, cursor: "pointer", flexShrink: 0 }} />
          <label style={{ fontSize: 13, color: "#444", cursor: "pointer", flex: 1 }}>{item}</label>
          {countMap && <span style={{ fontSize: 11, color: "#aaa" }}>{countMap[item] || ""}</span>}
        </div>
      ))}
      {showSeeMore && items.length > 5 && (
        <div style={{ fontSize: 12, color: "#e87722", cursor: "pointer", marginTop: 2 }} onClick={() => setExpanded(e => !e)}>
          {expanded ? "- See less" : `+ ${items.length - 5} more`}
        </div>
      )}
    </div>
  );
};

const HospitalCard = ({ hospital, onCompare, isCompared }) => {
  return (
    <div style={{
      background: "#fff",
      border: hospital.featured ? "1px solid #f5a623" : "1px solid #e0e0e0",
      borderTop: hospital.featured ? "3px solid #f5a623" : undefined,
      borderRadius: 6,
      marginBottom: 10,
      overflow: "hidden",
      transition: "box-shadow .2s",
    }}>
      {/* CARD INNER */}
      <div style={{ display: "flex", gap: 0, padding: "14px 14px 0" }}>
        {/* LOGO */}
        <div style={{
          width: 80, minWidth: 80, height: 80,
          background: hospital.color,
          borderRadius: 6,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          marginRight: 14, flexShrink: 0,
          fontSize: 9, fontWeight: 800, color: hospital.textColor, textAlign: "center", padding: 6,
          border: "1px solid #eee",
        }}>
          <span style={{ fontSize: 22, display: "block", marginBottom: 2 }}>🏥</span>
          {hospital.abbr}
          <span style={{ display: "block", fontSize: 8, marginTop: 2, opacity: .8 }}>{hospital.city.toUpperCase()}</span>
        </div>

        {/* INFO */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 4 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#1a73e8", lineHeight: 1.3, cursor: "pointer" }}>
              {hospital.name}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: 4, padding: "2px 8px", fontSize: 12, fontWeight: 700, color: "#2e7d32", whiteSpace: "nowrap", flexShrink: 0 }}>
              <span style={{ color: "#43a047" }}>★</span> {hospital.rating}/5
              <span style={{ fontSize: 10, color: "#777", fontWeight: 400 }}>({hospital.reviews.toLocaleString()})</span>
            </div>
          </div>

          <div style={{ fontSize: 12, color: "#777", marginBottom: 6, display: "flex", alignItems: "center", gap: 4 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>
            {hospital.location} &nbsp;|&nbsp; Est. {hospital.est} &nbsp;|&nbsp; {hospital.beds} Beds
          </div>

          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 6 }}>
            {hospital.featured && <FeaturedBadge />}
            {hospital.accreditation.map(a => <AccrBadge key={a} label={a} />)}
            <RankBadge label={hospital.rank} />
          </div>

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {hospital.specialties.map(s => (
              <span key={s} style={{ background: "#f5f5f5", color: "#555", border: "1px solid #e0e0e0", borderRadius: 20, padding: "2px 9px", fontSize: 11 }}>{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* STATS ROW */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", borderTop: "1px solid #f0f0f0", borderBottom: "1px solid #f0f0f0", margin: "10px 0 0" }}>
        {[hospital.stat1, hospital.stat2, hospital.stat3, hospital.stat4].map((s, i) => (
          <div key={i} style={{ padding: "10px 12px", textAlign: "center", borderRight: i < 3 ? "1px solid #f0f0f0" : "none" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#222", display: "block" }}>{s.val}</span>
            <span style={{ fontSize: 11, color: "#999" }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* ACTIONS ROW */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", flexWrap: "wrap" }}>
        <button style={{ background: "#e87722", color: "#fff", border: "none", borderRadius: 4, padding: "7px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>
          Get Free Quote
        </button>
        <button style={{ background: "#fff", color: "#e87722", border: "1px solid #e87722", borderRadius: 4, padding: "6px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>
          📄 Download Brochure
        </button>
        <button
          onClick={() => onCompare(hospital)}
          style={{ background: isCompared ? "#fff6f0" : "#fff", color: isCompared ? "#e87722" : "#555", border: `1px solid ${isCompared ? "#e87722" : "#ccc"}`, borderRadius: 4, padding: "6px 14px", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap" }}
        >
          <input type="checkbox" checked={isCompared} onChange={() => {}} style={{ accentColor: "#e87722", pointerEvents: "none" }} />
          Compare
        </button>
        <a href="#" style={{ marginLeft: "auto", fontSize: 12, color: "#e87722", whiteSpace: "nowrap" }}>
          View All Treatments ›
        </a>
      </div>
    </div>
  );
};

export default function HospitalListing() {
  const [selectedCities, setSelectedCities] = useState([]);
  const [selectedSpecs, setSelectedSpecs] = useState([]);
  const [selectedAccr, setSelectedAccr] = useState([]);
  const [selectedCost, setSelectedCost] = useState([]);
  const [selectedRating, setSelectedRating] = useState([]);
  const [sortBy, setSortBy] = useState("Most Popular");
  const [compared, setCompared] = useState([]);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggle = (arr, setArr, val) =>
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);

  const filtered = HOSPITALS.filter(h => {
    if (selectedCities.length && !selectedCities.includes(h.city)) return false;
    if (selectedSpecs.length && !h.specialties.some(s => selectedSpecs.includes(s))) return false;
    if (selectedAccr.length && !h.accreditation.some(a => selectedAccr.includes(a))) return false;
    if (search && !h.name.toLowerCase().includes(search.toLowerCase()) && !h.city.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === "Highest Rated") return b.rating - a.rating;
    if (sortBy === "Most Reviews") return b.reviews - a.reviews;
    if (sortBy === "Featured First") return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  const handleCompare = (h) => {
    if (compared.find(c => c.id === h.id)) {
      setCompared(compared.filter(c => c.id !== h.id));
    } else {
      if (compared.length >= 3) { alert("You can compare up to 3 hospitals."); return; }
      setCompared([...compared, h]);
    }
  };

  const clearAll = () => {
    setSelectedCities([]); setSelectedSpecs([]); setSelectedAccr([]);
    setSelectedCost([]); setSelectedRating([]);
  };

  const filtersActive = selectedCities.length + selectedSpecs.length + selectedAccr.length + selectedCost.length + selectedRating.length;

  return (
    <div style={{ fontFamily: "-apple-system,'Segoe UI',sans-serif", background: "#f5f5f5", minHeight: "100vh", fontSize: 14, color: "#222" }}>

      {/* BREADCRUMB */}
      <div style={{ background: "#fff", borderBottom: "1px solid #ddd", padding: "8px 16px", fontSize: 12, color: "#777" }}>
        <a href="#" style={{ color: "#e87722" }}>Home</a> ›{" "}
        <a href="#" style={{ color: "#e87722" }}>Medical Tourism</a> ›{" "}
        <strong style={{ color: "#444" }}>Partner Hospitals in India</strong>
      </div>

      {/* TOP BAR */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e0e0e0", padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <div>
          <span style={{ fontSize: 15, fontWeight: 600 }}>
            Partner Hospitals in India{" "}
            <span style={{ color: "#777", fontWeight: 400, fontSize: 13 }}>— {filtered.length} hospitals found</span>
          </span>
          <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>
            JCI & NABH-accredited hospitals trusted by 80,000+ international patients
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            onClick={() => setSidebarOpen(o => !o)}
            style={{ display: "none", background: "#fff", border: "1px solid #ccc", borderRadius: 4, padding: "6px 12px", fontSize: 13, cursor: "pointer" }}
          >
            ☰ Filters {filtersActive > 0 && `(${filtersActive})`}
          </button>
          <span style={{ fontSize: 13, color: "#555" }}>Sort by:</span>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 4, padding: "5px 8px", fontSize: 13, background: "#fff", color: "#222" }}>
            <option>Most Popular</option>
            <option>Highest Rated</option>
            <option>Most Reviews</option>
            <option>Featured First</option>
          </select>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "8px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, border: "1px solid #ddd", borderRadius: 6, padding: "0 12px", maxWidth: 500, background: "#f9f9f9" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search hospital name, city, or treatment…"
            style={{ border: "none", background: "transparent", fontSize: 13, padding: "8px 0", flex: 1, outline: "none", color: "#222" }}
          />
          {search && <span style={{ cursor: "pointer", color: "#aaa", fontSize: 16 }} onClick={() => setSearch("")}>×</span>}
        </div>
      </div>

      <div style={{ display: "flex", maxWidth: 1100, margin: "0 auto" }}>

        {/* SIDEBAR */}
        <aside style={{ width: 230, minWidth: 230, background: "#fff", borderRight: "1px solid #e8e8e8", alignSelf: "flex-start", position: "sticky", top: 0 }}>
          <div style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: "#333", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            Filters
            {filtersActive > 0 && (
              <span onClick={clearAll} style={{ fontSize: 11, color: "#e87722", fontWeight: 400, cursor: "pointer" }}>
                Clear all ({filtersActive})
              </span>
            )}
          </div>

          <FilterGroup title="City" items={CITIES} countMap={cityCount} selected={selectedCities} onToggle={v => toggle(selectedCities, setSelectedCities, v)} />
          <FilterGroup title="Specialty" items={SPECIALTIES} countMap={specCount} selected={selectedSpecs} onToggle={v => toggle(selectedSpecs, setSelectedSpecs, v)} />
          <FilterGroup title="Accreditation" items={ACCREDITATIONS} countMap={{ JCI: 67, NABH: 88, NABL: 42, "ISO 9001": 54 }} selected={selectedAccr} onToggle={v => toggle(selectedAccr, setSelectedAccr, v)} showSeeMore={false} />
          <FilterGroup title="Treatment Cost" items={COST_RANGES} countMap={{ "Under ₹1L": 18, "₹1L – ₹3L": 45, "₹3L – ₹8L": 31, "Above ₹8L": 26 }} selected={selectedCost} onToggle={v => toggle(selectedCost, setSelectedCost, v)} showSeeMore={false} />
          <FilterGroup title="Patient Rating" items={RATINGS} countMap={{ "4.5 & above": 48, "4.0 & above": 72, "3.5 & above": 89 }} selected={selectedRating} onToggle={v => toggle(selectedRating, setSelectedRating, v)} showSeeMore={false} />
        </aside>

        {/* MAIN */}
        <div style={{ flex: 1, minWidth: 0, padding: "10px 10px 80px" }}>
          {filtered.length === 0 ? (
            <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 6, padding: "40px 20px", textAlign: "center", color: "#777" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>No hospitals found</div>
              <div style={{ fontSize: 13 }}>Try adjusting your filters or search query</div>
              <button onClick={clearAll} style={{ marginTop: 14, background: "#e87722", color: "#fff", border: "none", borderRadius: 4, padding: "8px 18px", fontSize: 13, cursor: "pointer" }}>
                Clear Filters
              </button>
            </div>
          ) : (
            filtered.map(h => (
              <HospitalCard key={h.id} hospital={h} onCompare={handleCompare} isCompared={!!compared.find(c => c.id === h.id)} />
            ))
          )}

          {/* PAGINATION */}
          {filtered.length > 0 && (
            <div style={{ display: "flex", justifyContent: "center", gap: 6, padding: "20px 0", flexWrap: "wrap" }}>
              {["‹", 1, 2, 3, 4, 5, "...", 12, "›"].map((p, i) => (
                <button key={i} style={{
                  border: "1px solid #ddd", background: p === 1 ? "#e87722" : "#fff",
                  color: p === 1 ? "#fff" : "#444", borderColor: p === 1 ? "#e87722" : "#ddd",
                  borderRadius: 4, padding: "6px 12px", fontSize: 13, cursor: "pointer"
                }}>{p}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* COMPARE TRAY */}
      {compared.length > 0 && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#1a1a1a", color: "#fff", padding: "10px 20px", display: "flex", alignItems: "center", gap: 12, zIndex: 999, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, color: "#aaa", whiteSpace: "nowrap" }}>Compare:</span>
          <div style={{ display: "flex", gap: 8, flex: 1 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                width: 120, height: 38, border: compared[i] ? "1px solid #e87722" : "1px dashed #555",
                borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, color: compared[i] ? "#fff" : "#666", background: compared[i] ? "#333" : "transparent",
                position: "relative", flexShrink: 0, padding: "2px 20px 2px 6px", textAlign: "center", lineHeight: 1.3, overflow: "hidden"
              }}>
                {compared[i] ? (
                  <>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{compared[i].name}</span>
                    <span onClick={() => setCompared(compared.filter((_, idx) => idx !== i))} style={{ position: "absolute", top: 3, right: 5, cursor: "pointer", color: "#aaa", fontSize: 12 }}>✕</span>
                  </>
                ) : "+ Add"}
              </div>
            ))}
          </div>
          <button
            disabled={compared.length < 2}
            style={{ background: compared.length >= 2 ? "#e87722" : "#555", color: "#fff", border: "none", borderRadius: 4, padding: "8px 18px", fontSize: 13, fontWeight: 700, cursor: compared.length >= 2 ? "pointer" : "default", whiteSpace: "nowrap" }}
          >
            Compare Now ›
          </button>
          <button onClick={() => setCompared([])} style={{ background: "transparent", color: "#aaa", border: "none", fontSize: 12, cursor: "pointer", padding: "4px 8px" }}>
            ✕ Clear
          </button>
        </div>
      )}
    </div>
  );
}
