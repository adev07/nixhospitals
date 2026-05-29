export const TREATMENT = {
  slug: 'cabg',
  name: 'Coronary Artery Bypass Graft (CABG)',
  category: 'Cardiac Surgery',
  shortName: 'CABG / Bypass Surgery',
  tagline: "Restoring healthy blood flow to the heart with India's best cardiac surgeons",
  overview: [
    'Coronary Artery Bypass Grafting (CABG) is an open-heart surgery performed when one or more coronary arteries become severely narrowed or blocked. During the procedure, a surgeon takes a healthy blood vessel, usually from the leg, arm, or chest wall, and creates a new route (bypass) around the blocked artery, restoring adequate blood supply to the heart muscle.',
    'India performs over 60,000 CABG surgeries annually, with success rates matching the best centres in the USA and UK, at 60 to 80% lower cost. Apollo Chennai, Fortis Gurgaon, Narayana Health, and Medanta collectively account for over 15,000 international CABG patients each year.',
  ],

  keyFacts: [
    { icon: 'Clock' as const, label: 'Surgery Duration', val: '3 to 6 hours' },
    { icon: 'Hospital' as const, label: 'Hospital Stay', val: '7 to 14 days' },
    { icon: 'CheckCircle' as const, label: 'Success Rate', val: '98.2%' },
    { icon: 'Syringe' as const, label: 'Anaesthesia', val: 'General' },
    { icon: 'RefreshCcw' as const, label: 'Full Recovery', val: '6 to 8 weeks' },
    { icon: 'Droplet' as const, label: 'Blood Transfusion', val: 'May be required' },
  ],

  costComparison: [
    { country: 'India', cost: '₹2.8L to ₹4.5L', usd: '$3,200 to $5,400', savings: 'Baseline', highlight: true },
    { country: 'USA', cost: '$70,000 to $120,000', usd: '$70K to $120K', savings: '22× more' },
    { country: 'UK', cost: '£28,000 to £50,000', usd: '$35K to $62K', savings: '11× more' },
    { country: 'Germany', cost: '€22,000 to €38,000', usd: '$24K to $41K', savings: '8× more' },
    { country: 'Singapore', cost: 'SGD 40,000 to 65,000', usd: '$29K to $48K', savings: '9× more' },
    { country: 'Thailand', cost: '฿280,000 to 450,000', usd: '$7.5K to $12K', savings: '2.5× more' },
  ],

  procedure: [
    { step: 1, title: 'Pre-operative Assessment', icon: 'Stethoscope' as const, duration: 'Day 1 to 2', desc: 'Complete blood work, ECG, echocardiogram, coronary angiography, chest X-ray, pulmonary function tests. Meeting with cardiac surgeon, anaesthetist, and physiotherapist.' },
    { step: 2, title: 'Anaesthesia & Preparation', icon: 'Syringe' as const, duration: 'Day of Surgery', desc: 'General anaesthesia administered. Patient is connected to heart-lung bypass machine (cardiopulmonary bypass) which takes over circulation during surgery.' },
    { step: 3, title: 'Harvesting the Graft', icon: 'Microscope' as const, duration: 'During Surgery', desc: 'Surgeon harvests graft vessel, typically the internal mammary artery (IMA) or saphenous vein from the leg. IMA grafts have superior long-term patency of 95%+ at 10 years.' },
    { step: 4, title: 'Bypass Surgery', icon: 'HeartPulse' as const, duration: 'Core Procedure', desc: 'The heart is stopped and the bypass machine maintains circulation. Grafts are sewn to the coronary artery beyond the blockage, creating new routes for blood flow. Typically 2 to 5 grafts are placed.' },
    { step: 5, title: 'ICU Recovery', icon: 'Hospital' as const, duration: 'Day 1 to 3 post-op', desc: 'Patient wakes in the ICU monitored with continuous ECG, arterial lines, and ventilator support (usually removed within 12 to 24 hours). Pain management and fluid balance closely monitored.' },
    { step: 6, title: 'Ward Transfer & Physio', icon: 'Footprints' as const, duration: 'Day 3 to 7', desc: 'Transferred to cardiac step-down ward. Cardiac physiotherapy begins, breathing exercises, gradual mobilisation. Wound care and drain removal. Echo and stress tests performed.' },
    { step: 7, title: 'Discharge & Home Care', icon: 'Home' as const, duration: 'Day 7 to 14', desc: 'Discharge with medications (aspirin, statins, beta-blockers), wound care instructions, and dietary plan. Follow-up scheduled at 2 weeks, 1 month, and 3 months.' },
    { step: 8, title: 'Full Recovery', icon: 'Activity' as const, duration: '6 to 8 weeks', desc: 'Return to light activity at 4 weeks. Full recovery including driving and desk work at 6 to 8 weeks. Cardiac rehab programme recommended for 3 months post-discharge.' },
  ],

  included: [
    'Pre-op diagnostics (Echo, ECG, Angiography, Blood work)',
    'Surgeon & anaesthetist fees',
    'Operating theatre charges',
    'Cardiopulmonary bypass machine',
    'Graft vessel harvesting',
    'ICU stay (3 to 5 days)',
    'General ward stay (4 to 9 days)',
    'Cardiac physiotherapy sessions',
    'Post-op medications (1 month supply)',
    'Discharge summary & follow-up plan',
    'Airport pickup & drop',
    'Medical visa invitation letter',
  ],

  notIncluded: [
    'International flights & hotel',
    'Pre-existing condition management',
    'Dental clearance (if required)',
    'Prolonged ICU beyond 5 days',
    'Blood transfusion charges (if required)',
  ],

  risks: [
    { level: 'low' as const, label: 'Wound infection', pct: '1 to 2%' },
    { level: 'low' as const, label: 'Irregular heartbeat (AFib)', pct: '15 to 40%' },
    { level: 'low' as const, label: 'Blood clots', pct: '1 to 3%' },
    { level: 'medium' as const, label: 'Cognitive changes (pump head)', pct: '5 to 10%' },
    { level: 'low' as const, label: 'Stroke', pct: '1 to 2%' },
    { level: 'very-low' as const, label: 'Mortality', pct: '< 1%' },
  ],

  faqs: [
    { q: 'Am I a candidate for CABG vs. angioplasty?', a: 'CABG is preferred when multiple arteries are blocked (multi-vessel disease), when blockages are complex, or in diabetic patients. Angioplasty suits single-vessel or simpler blockages. Your cardiologist will review your angiography and recommend the best option.' },
    { q: 'How long do bypass grafts last?', a: 'Internal mammary artery (IMA) grafts last 15 to 20+ years with 95% patency at 10 years. Vein grafts (saphenous) have about 60 to 70% patency at 10 years. Most patients require no re-intervention for 10 to 15 years.' },
    { q: 'Can I travel internationally after CABG?', a: "Most surgeons recommend avoiding long-haul flights for 6 to 8 weeks post-surgery. You'll be medically cleared to fly before discharge and given a fitness-to-fly certificate." },
    { q: 'What documents do I need for medical visa to India?', a: "You need: hospital appointment letter, valid passport (6+ months), recent passport photos, travel insurance, bank statement. Nix Healthcare's International Patient Services team handles the visa invitation letter and assists with the e-Medical Visa application." },
    { q: 'Is there a risk of the blockage coming back?', a: 'New blockages can form in ungrafted arteries or, less commonly, in the graft itself. Lifestyle modification (diet, exercise, smoking cessation) and medications (statins, aspirin) dramatically reduce this risk.' },
    { q: 'What is the difference between on-pump and off-pump CABG?', a: "On-pump CABG uses a heart-lung machine to keep the patient's circulation going while the heart is stopped. Off-pump (beating heart) CABG avoids the bypass machine, which may reduce certain risks. Apollo and Narayana both offer off-pump CABG for suitable patients." },
  ],
};

export const TREATMENT_TABS = ['Overview', 'Procedure', 'Cost', 'Risks', 'FAQs', 'Doctors'] as const;

export const TREATMENT_DOCTORS = [
  { slug: 'k-m-cherian', initials: 'KC', name: 'Dr. K. M. Cherian', hospital: 'Apollo Chennai', spec: 'Cardiothoracic Surgery', exp: '40+ yrs', cabg: '15,000+ CABG', rating: 5.0, reviews: 842, bio: 'Pioneer of open-heart surgery in India. Performed Asia\'s first successful heart transplant.' },
  { slug: 'devi-shetty', initials: 'DS', name: 'Dr. Devi Shetty', hospital: 'Narayana Health, Bangalore', spec: 'Cardiac Surgery', exp: '35+ yrs', cabg: '20,000+ CABG', rating: 5.0, reviews: 1240, bio: 'Founder of Narayana Health. Performed heart surgery on Mother Teresa. Known as the surgeon of the poor.' },
  { slug: 'naresh-trehan', initials: 'NT', name: 'Dr. Naresh Trehan', hospital: 'Medanta, Gurgaon', spec: 'Cardiothoracic Surgery', exp: '45+ yrs', cabg: '18,000+ CABG', rating: 4.9, reviews: 980, bio: 'Former professor at NYU Medical Centre. Founded Medanta, The Medicity.' },
  { slug: 'z-s-meharwal', initials: 'ZM', name: 'Dr. Z. S. Meharwal', hospital: 'Fortis, Gurgaon', spec: 'Cardiac Surgery', exp: '30+ yrs', cabg: '12,000+ CABG', rating: 4.9, reviews: 720, bio: 'Padma Shri awardee. Head of cardiac surgery at Fortis Memorial Research Institute.' },
];
