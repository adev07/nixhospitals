export const home = {
  topbar_phone: '+91-11-4040-3333',
  topbar_email: 'care@nixhealthcare.com',
  topbar_support: '24/7 Support Available',

  nav_links: [
    { label: 'Treatments', href: '/treatments' },
    { label: 'Hospitals', href: '/hospitals' },
    { label: 'Doctors', href: '/doctors' },
    { label: 'Ayurveda', href: '/ayurveda' },
    { label: 'Teleconsult', href: '/#teleconsult' },
    { label: 'About', href: '/about' },
  ],
  nav_cta: 'Free Consultation',

  hero_badge: "INDIA'S #1 MEDICAL TOURISM PLATFORM",
  hero_h1_1: 'Nix Healthcare – Heal in India with Trusted Medical Experts',
  hero_h1_2: 'Your Trusted Partner for Global Healthcare Solutions',
  hero_sub:
    "A trusted medical tourism platform helping international patients from Russia, Central Asia, and across the globe access affordable, high-quality treatment at India's leading hospitals.",
  hero_search_placeholder: 'Search treatment, hospital or city…',
  hero_search_btn: 'Search',
  hero_chips: [
    'Heart Surgery',
    'Knee Replacement',
    'Cancer Treatment',
    'IVF',
    'Organ Transplant',
  ],

  intro_title: 'World-Class Healthcare in India for International Patients',
  intro_paras: [
    "Nix Healthcare is a trusted medical tourism and healthcare facilitation platform that helps international patients access affordable, high-quality medical treatment in India. We welcome patients from Russia, Uzbekistan, Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan, Belarus, Armenia, Azerbaijan, and countries across the globe who are seeking advanced healthcare solutions from India's leading hospitals and specialists.",
    "India has become one of the world's most preferred destinations for medical tourism, offering internationally recognized healthcare facilities, highly experienced doctors, advanced medical technology, and cost-effective treatment options. Through our extensive network of accredited hospitals and medical experts, Nix Healthcare connects patients with the right treatment, specialist, and healthcare facility based on their medical needs.",
    'From complex neurosurgery and cancer treatment to heart surgery, organ transplantation, orthopedic procedures, fertility treatment, and specialized pediatric care, we ensure a seamless healthcare journey from consultation to recovery.',
    'Our dedicated international patient support team assists with medical opinions, treatment planning, hospital selection, visa assistance, accommodation arrangements, interpreter services, airport transfers, and post-treatment follow-up care.',
  ],

  stats: [
    { val: '80,000+', label: 'Patients Treated Annually' },
    { val: '140+', label: 'Countries Represented' },
    { val: 'Save 80%', label: 'vs. Western Costs' },
    { val: '500+', label: 'Partner Specialists' },
  ],

  trust_items: [
    { label: 'JCI & NABH Accredited Hospitals', icon: 'ShieldCheck' as const },
    { label: 'Medical Visa Assistance', icon: 'BadgeCheck' as const },
    { label: 'Airport–Hospital Transfers', icon: 'Plane' as const },
    { label: 'Dedicated Care Manager', icon: 'UserRound' as const },
    { label: '24/7 Multilingual Support', icon: 'Languages' as const },
    { label: 'Transparent Pricing, No Hidden Fees', icon: 'Banknote' as const },
  ],

  treatments_eyebrow: 'What We Treat',
  treatments_title: 'Surgeries, Therapies & Wellness Programmes',
  treatments_sub:
    "From complex cardiac procedures to holistic Ayurvedic rehabilitation, India offers the world's most complete spectrum of healthcare at transformative cost savings.",
  treatments_explore: 'Explore',
  procedures_title: 'Procedures',
  procedures: [
    'Heart Bypass Surgery (CABG)',
    'Angioplasty and Stent Placement',
    'Knee Replacement Surgery',
    'Hip Replacement Surgery',
    'Cancer Treatment (Chemotherapy, Radiation & Surgery)',
    'Brain Tumor Surgery',
    'IVF & Fertility Treatment',
    'Liver and Kidney Transplant Evaluation',
    'Hair Transplant & Cosmetic Surgery',
  ],
  treatments: [
    { name: 'Cardiology', desc: 'Bypass, valve replacement, minimally invasive cardiac care', cost: 'From ₹2.8L', saving: 'Save 80%', tag: 'Most Sought', icon: 'HeartPulse' as const, href: '/treatments/cabg', image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80', success: '98.2%', procedures: 12, doctors: 84 },
    { name: 'Orthopedics', desc: 'Knee & hip replacement, arthroscopy, joint care', cost: 'From ₹1.6L', saving: 'Save 75%', tag: 'Top Pick', icon: 'Bone' as const, image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80', success: '97.5%', procedures: 10, doctors: 72 },
    { name: 'Oncology', desc: 'Cancer surgery, chemotherapy, proton therapy', cost: 'From ₹2.5L', saving: 'Save 70%', tag: '', icon: 'Microscope' as const, image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80', success: '94.2%', procedures: 14, doctors: 68 },
    { name: 'IVF / Fertility', desc: 'IVF, IUI, genetic testing, surrogacy support', cost: 'From ₹1.2L', saving: 'Save 68%', tag: '', icon: 'Baby' as const, image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=800&q=80', success: '68.0%', procedures: 6, doctors: 33 },
    { name: 'Organ Transplant Evaluation', desc: 'Kidney, liver, bone marrow & heart transplant workup', cost: 'From ₹8L', saving: 'Save 82%', tag: '', icon: 'Activity' as const, image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80', success: '91.5%', procedures: 6, doctors: 31 },
    { name: 'Neurology', desc: 'Brain tumour, epilepsy, deep brain stimulation', cost: 'From ₹2.1L', saving: 'Save 72%', tag: '', icon: 'Brain' as const, image: 'https://images.unsplash.com/photo-1583912086296-be5b665036d3?auto=format&fit=crop&w=800&q=80', success: '95.8%', procedures: 8, doctors: 46 },
    { name: 'Spine Surgery', desc: 'Disc replacement, decompression, minimally invasive spine', cost: 'From ₹2.2L', saving: 'Save 76%', tag: '', icon: 'Bone' as const, image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80', success: '96.4%', procedures: 9, doctors: 38 },
    { name: 'Cosmetic Surgery', desc: 'Rhinoplasty, liposuction, facelifts, tummy tuck', cost: 'From ₹80K', saving: 'Save 65%', tag: '', icon: 'Scissors' as const, image: 'https://images.unsplash.com/photo-1551601651-09492b5468b6?auto=format&fit=crop&w=800&q=80', success: '97.8%', procedures: 9, doctors: 29 },
    { name: 'General Health Checkups', desc: 'Full-body screening, executive & preventive health packages', cost: 'From ₹15K', saving: 'Save 70%', tag: '', icon: 'Stethoscope' as const, image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80', success: '99.5%', procedures: 11, doctors: 60 },
  ],

  hospitals_eyebrow: 'Partner Hospitals',
  hospitals_title: 'JCI-Accredited Hospitals Trusted by 80,000+ International Patients',
  hospitals_sub:
    'Every partner hospital is independently accredited, vetted for surgical outcomes, and staffed by internationally trained specialists.',
  hospitals_all_btn: 'View All 120+ Partner Hospitals',
  hospitals: [
    { abbr: 'AH', name: 'Apollo Hospitals', city: 'Chennai', rating: 4.9, reviews: 3820, accr: ['JCI', 'NABH', 'NABL'], specialties: 'Cardiac · Oncology · Robotic', featured: true, image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1200&q=80', stat1: { val: '₹2.8L', label: 'Heart Surgery' }, stat2: { val: '52', label: 'Specialties' }, stat3: { val: '140+', label: 'Countries' }, stat4: { val: 'Save 80%', label: 'vs. UK' } },
    { abbr: 'NH', name: 'Narayana Health City', city: 'Bangalore', rating: 4.9, reviews: 3100, accr: ['JCI', 'NABH'], specialties: 'Cardiac · Oncology · IVF', featured: true, image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80', stat1: { val: '₹1.9L', label: 'Heart Surgery' }, stat2: { val: '30+', label: 'Specialties' }, stat3: { val: '120+', label: 'Countries' }, stat4: { val: 'Save 85%', label: 'vs. USA' } },
    { abbr: 'MD', name: 'Medanta – The Medicity', city: 'Gurgaon', rating: 4.8, reviews: 2690, accr: ['JCI', 'NABH', 'NABL'], specialties: 'Cardiac · Neuro · Robotic', featured: false, image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80', stat1: { val: '₹3.8L', label: 'Bypass Surgery' }, stat2: { val: '45', label: 'Specialties' }, stat3: { val: '130+', label: 'Countries' }, stat4: { val: 'Save 78%', label: 'vs. USA' } },
    { abbr: 'FH', name: 'Fortis Memorial', city: 'Gurgaon', rating: 4.8, reviews: 2140, accr: ['JCI', 'NABH'], specialties: 'Ortho · Neuro · Spine', featured: false, image: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=1200&q=80', stat1: { val: '₹3.5L', label: 'Knee Replacement' }, stat2: { val: '45', label: 'Specialties' }, stat3: { val: '100+', label: 'Countries' }, stat4: { val: 'Save 75%', label: 'vs. USA' } },
    { abbr: 'KH', name: 'Kokilaben Hospital', city: 'Mumbai', rating: 4.8, reviews: 1980, accr: ['JCI', 'NABH', 'ISO 9001'], specialties: 'Oncology · Cardiac · IVF', featured: false, image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80', stat1: { val: '₹4.2L', label: 'Cardiac Bypass' }, stat2: { val: '38', label: 'Specialties' }, stat3: { val: '90+', label: 'Countries' }, stat4: { val: 'Save 70%', label: 'vs. USA' } },
    { abbr: 'MX', name: 'Max Super Speciality', city: 'New Delhi', rating: 4.7, reviews: 2870, accr: ['NABH', 'NABL'], specialties: 'Ortho · Oncology · Dental', featured: false, image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=80', stat1: { val: '₹2.2L', label: 'Hip Replacement' }, stat2: { val: '30', label: 'Specialties' }, stat3: { val: '80+', label: 'Countries' }, stat4: { val: 'Save 72%', label: 'vs. Europe' } },
  ],

  locations_eyebrow: 'Pan-India Presence',
  locations_title: 'Our Healthcare Network Locations',
  locations_sub:
    'Access our network of accredited hospitals and specialists across India’s leading medical hubs.',
  locations_all_btn: 'All Locations',
  locations: [
    'Delhi NCR',
    'Maharashtra',
    'Punjab',
    'Uttar Pradesh',
    'Haryana',
    'Tamil Nadu',
    'Karnataka',
    'Telangana',
    'Andhra Pradesh',
    'West Bengal',
    'Gujarat',
    'Rajasthan',
    'Kerala',
  ],

  tech_eyebrow: 'Advanced Infrastructure',
  tech_title: 'World-Class Medical Technologies',
  tech_sub:
    'Our partner hospitals are equipped with the latest medical technology and advanced clinical capabilities.',
  tech_all_btn: 'All Technologies',
  technologies: [
    'Radiology & Diagnostic Imaging',
    'Robotic Surgery',
    'Radiation Oncology',
    'Nuclear Medicine',
    'Interventional Cardiology',
    'Minimally Invasive Surgery',
    'Neuro Sciences Technology',
    'Organ Transplant Services',
    'Assisted Reproductive Technology (IVF)',
    'Advanced Laboratory & Pathology',
  ],

  why_eyebrow: 'Why Choose Us',
  why_title: 'Why International Patients Choose Nix Healthcare',
  why_intro:
    "Choosing medical treatment abroad requires trust, transparency, and expert guidance. Nix Healthcare helps patients make informed healthcare decisions by connecting them with India's leading hospitals and medical specialists.",
  why_advantages_title: 'Our Advantages',
  why_advantages: [
    'Access to top hospitals and specialists across India',
    'Affordable treatment packages without compromising quality',
    'International standards of healthcare',
    'Advanced medical technology and modern infrastructure',
    'Personalized treatment recommendations',
    'Russian-speaking and multilingual support',
    'Dedicated international patient coordinators',
    'Fast appointment scheduling',
    'Comprehensive travel and accommodation assistance',
    'Rehabilitation and follow-up support',
  ],
  why_outro:
    'Every year, millions of international patients from across the globe choose India for medical treatment because they receive world-class healthcare at a fraction of the cost compared to many countries worldwide.',

  services_eyebrow: 'End-to-End Care',
  services_title: 'International Patient Services',
  services_intro:
    'Our international patient support team ensures a smooth and comfortable treatment journey in India.',
  services_list_title: 'Dedicated Support Services',
  services: [
    'Free medical opinion',
    'Online consultation',
    'Treatment cost estimation',
    'Medical visa assistance',
    'Airport pickup and drop',
    'Hotel and accommodation assistance',
    'Translation and interpreter services',
    'Treatment coordination',
    'Follow-up care assistance',
  ],
  services_outro:
    'We are committed to providing end-to-end support so patients can focus on recovery while we manage the logistics.',

  stories_eyebrow: 'Patient Testimonials',
  stories_title: 'Hear Our Patients’ Stories',
  stories_sub:
    'Real journeys from international patients who chose Nix Healthcare for their treatment in India.',
  stories: [
    { title: 'Cardiac Surgery · Russia', youtubeId: '' },
    { title: 'Knee Replacement · Uzbekistan', youtubeId: '' },
    { title: 'IVF Journey · Kazakhstan', youtubeId: '' },
    { title: 'Cancer Treatment · Kyrgyzstan', youtubeId: '' },
  ],

  doctors_eyebrow: 'Top Specialists',
  doctors_title: 'Award-Winning Surgeons & Physicians',
  doctors_sub:
    'Our network includes Padma Bhushan awardees, FRCS fellows, and globally trained specialists with decades of experience treating international patients.',
  doctors_browse_btn: 'Browse 500+ Specialists',
  doctors_book_btn: 'Book',
  doctors: [
    { initials: 'KM', name: 'Dr. K. M. Cherian', spec: 'Cardiothoracic Surgery', hospital: 'Apollo, Chennai', exp: '40 yrs', rating: 5.0, award: 'Padma Bhushan', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80' },
    { initials: 'DS', name: 'Dr. Devi Shetty', spec: 'Cardiac Surgery', hospital: 'Narayana, Bangalore', exp: '35 yrs', rating: 5.0, award: 'Padma Bhushan', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80' },
    { initials: 'NT', name: 'Dr. Naresh Trehan', spec: 'Cardiothoracic Surgery', hospital: 'Medanta, Gurgaon', exp: '45 yrs', rating: 4.9, award: 'Padma Vibhushan', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80' },
    { initials: 'SN', name: 'Dr. Sudha Narasimhan', spec: 'Fertility & IVF', hospital: 'Manipal, Mumbai', exp: '28 yrs', rating: 4.9, award: 'FISAR Fellow', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80' },
  ],

  ayurveda_eyebrow: 'Ayurvedic Healing',
  ayurveda_title: 'Ancient Wisdom. Modern Wellness.',
  ayurveda_sub:
    "Kerala's world-renowned Ayurvedic centres offer therapeutic programmes certified by the Government of India, combining 5,000-year-old healing traditions with clinical rigour.",
  ayurveda_enquire_btn: 'Enquire',
  ayurveda_items: [
    { name: 'Panchakarma Detox', duration: '7–21 days', desc: 'Deep cellular purification using five classical detox therapies: Vamana, Virechana, Basti, Nasya, Raktamokshana.', price: 'From ₹55,000', image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80' },
    { name: 'Shirodhara', duration: '14–21 days', desc: 'Continuous warm medicated oil stream on the forehead, reversing stress-induced neurological imbalance.', price: 'From ₹28,000', image: 'https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=800&q=80' },
    { name: 'Rasayana Therapy', duration: '21–30 days', desc: 'Anti-ageing rejuvenation using rare Himalayan herbs, revitalising immunity and cognitive function.', price: 'From ₹72,000', image: 'https://images.unsplash.com/photo-1611072172377-0cabc3addb30?auto=format&fit=crop&w=800&q=80' },
    { name: 'Kizhi & Pizhichil', duration: '10–14 days', desc: 'Bolus massage and oil bath therapy for chronic joint disorders and paralysis recovery.', price: 'From ₹42,000', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80' },
  ],
  ayurveda_explore_btn: 'Explore Treatments',
  ayurveda_programmes_title: 'Signature Ayurvedic Programmes',
  ayurveda_programmes_sub:
    'Structured, residential therapies tailored to your condition — from deep detox to rejuvenation.',
  ayurveda_starting_at: 'Starting at',
  ayurveda_why_title: 'Why Choose Nix for Ayurveda',
  ayurveda_benefits: [
    { title: 'Government-Certified Centres', desc: 'Every programme is delivered at Ministry of AYUSH-recognised Kerala centres, regulated to the same standards as our partner hospitals.' },
    { title: 'Authentic Classical Therapies', desc: '5,000-year-old protocols — Panchakarma, Shirodhara, Rasayana — administered by vaidyas trained in lineage Ayurvedic medicine.' },
    { title: 'Doctor-Led & Evidence-Based', desc: 'Each plan begins with a clinical consultation and is monitored by physicians, so traditional healing complements your medical care.' },
    { title: 'Complete Wellness Stays', desc: 'We coordinate accommodation, diet, yoga, and travel so your recovery in Kerala or the Himalayas is seamless from arrival to departure.' },
  ],
  ayurveda_faq_title: 'Ayurveda — Common Questions',

  teleconsult_eyebrow: 'Teleconsultation',
  teleconsult_title: "Consult India's Best Doctors. From Your Home.",
  teleconsult_sub:
    'Everything international patients need for a safe, affordable, and seamless treatment journey in India — book a free consultation to get started.',
  teleconsult_features: [
    { title: 'HD Video Consultations', desc: 'End-to-end encrypted, HIPAA-compliant calls with your specialist', icon: 'Video' as const },
    { title: 'Digital Report Sharing', desc: 'Upload scans, MRI reports, blood work securely before your session', icon: 'FileText' as const },
    { title: 'E-Prescription & Follow-up', desc: 'Receive digitally signed prescriptions within 1 hour of consultation', icon: 'Pill' as const },
    { title: 'Slot Booking & Reminders', desc: 'Calendar integration with SMS & WhatsApp reminders for every appointment', icon: 'BellRing' as const },
  ],
  booking_title: 'Book an Appointment',
  booking_fields: ['Treatment / Specialty', 'Preferred Doctor', 'Preferred Date'],
  booking_placeholders: ['e.g. Cardiac Surgery', 'Any specialist', 'Select date'],
  booking_type_label: 'Consultation Type',
  booking_types: ['Video Call', 'In-Person', 'Phone'],
  booking_btn: 'Confirm Booking',
  booking_note: 'Free for first consultation · No credit card required',
  teleconsult_btns: ['Book a Free Teleconsult', 'See Available Slots'],

  steps_eyebrow: 'Your Journey',
  steps_title: "From Diagnosis to Recovery, We're With You",
  steps_sub:
    'A seamless, white-glove experience from your first enquiry to post-treatment follow-up at home.',
  steps_cta: "Start Your Journey. It's Free",
  steps_intro_title: 'Start Your Healing Journey in India with Nix Healthcare',
  steps_intro_paras: [
    'Whether you are seeking neurosurgery, cancer treatment, heart surgery, orthopedic care, organ transplantation, fertility treatment, ENT care, urology treatment, eye care, or pediatric healthcare services, Nix Healthcare is your trusted partner for accessing world-class medical treatment in India.',
    "Contact our international patient team today and discover how Nix Healthcare can help you receive the best and most affordable treatment from India's leading hospitals and medical specialists.",
  ],
  steps: [
    { n: '01', title: 'Scheduling Appointments', desc: 'Avail complimentary consultation and get matched with the right specialist for your needs.' },
    { n: '02', title: 'Visa & Travel Arrangement', desc: 'Assured guidance with medical visa invitation letters, flights, and airport transfers.' },
    { n: '03', title: 'Single Point of Contact', desc: 'A dedicated assistant coordinates your entire treatment journey end to end.' },
    { n: '04', title: 'Interpreter Facility', desc: 'Free provision of interpreters for seamless, multilingual communication.' },
    { n: '05', title: 'Stay & Food Arrangement', desc: 'Assistance in arranging comfortable accommodation and meals near the hospital.' },
    { n: '06', title: 'Assured Follow Up', desc: 'Post-treatment teleconsultations and follow-up care after you return home.' },
  ],

  testimonials_eyebrow: 'Patient Stories',
  testimonials_title: 'Thousands Healed. Millions Saved.',
  testimonials_sub:
    'Real experiences from real patients across 140 countries who chose India for their medical journey.',
  testimonials: [
    { initials: 'HA', name: 'Hamad Al-Rashidi', country: 'Qatar', treatment: 'Triple CABG, Apollo Chennai', text: 'Three hospitals in the USA told me my case was too complex. Apollo\'s cardiac team operated within 72 hours of my arrival. I flew back fully recovered.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
    { initials: 'ST', name: 'Sarah Thompson', country: 'United Kingdom', treatment: 'Knee Replacement, Fortis Gurgaon', text: 'The procedure cost me one-fifth of the NHS estimate. The physiotherapy and aftercare were world-class. I was walking on Day 3.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
    { initials: 'RM', name: 'Robert Mensah', country: 'Ghana', treatment: 'Liver Transplant, Narayana', text: 'Narayana Health gave me a second life. The entire coordination, visa, airport pickup, insurance, was handled seamlessly.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
    { initials: 'YK', name: 'Yuki Kawamoto', country: 'Japan', treatment: 'Panchakarma, Kerala Ayurveda', text: '14 days of Panchakarma in Kerala healed what three years of Western medicine could not. I sleep, breathe, and feel 20 years younger.', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80' },
  ],

  faq_eyebrow: 'Frequently Asked',
  faq_title: 'Everything You Need to Know About Medical Tourism in India',
  faq: [
    { q: 'How much can I save on surgery compared to the USA or UK?', a: 'Patients typically save 60–85% compared to equivalent procedures in the USA, UK, or Australia. A heart bypass surgery costing $100,000 in the US can be done for ₹2.8–4.5 Lakhs at a JCI-accredited Indian hospital.' },
    { q: 'Are Indian hospitals internationally accredited?', a: 'Yes. Our partner hospitals hold JCI and NABH accreditations, the gold standards of global hospital quality. Many also hold ISO 9001, NABL, and CAP laboratory certifications.' },
    { q: 'What is a medical visa and how do I apply?', a: "India offers a specific 'Medical Visa' (M-Visa) for patients travelling for treatment. It is valid for one year with multiple entries. We provide a free hospital invitation letter." },
    { q: 'Is Ayurveda scientifically validated?', a: "Yes. India's Ministry of AYUSH regulates Ayurvedic practice rigorously. Panchakarma and other therapies have peer-reviewed clinical evidence for chronic conditions and rehabilitation." },
    { q: 'What happens if complications arise after I return home?', a: 'All our partner specialists offer secure teleconsultation follow-ups. In the rare case of complications, our 24/7 medical coordinator team connects you back with your treating doctor immediately.' },
    { q: 'Can I combine treatment with tourism and wellness stays?', a: 'Absolutely. Many patients choose recovery programmes in Kerala Ayurveda resorts, Himachal wellness retreats, or Rajasthan heritage hotels. We coordinate complete travel itineraries alongside your medical journey.' },
  ],

  cta_title: 'Ready to Begin Your Medical Journey to India?',
  cta_sub:
    'Free consultation. Transparent pricing. Zero commitment. Our care coordinator will reach out within 24 hours.',
  cta_btn1: 'Get a Free Treatment Quote',
  cta_btn2: 'Book a Video Consultation',

  footer_desc:
    "Nix Healthcare. Connecting international patients with world-class care in India since 2014.",
  footer_cols: [
    { title: 'Treatments', links: ['Cardiac Surgery', 'Knee Replacement', 'Oncology', 'Ayurveda', 'IVF & Fertility', 'Hair Transplant'] },
    { title: 'Hospitals', links: ['Apollo Chennai', 'Narayana Bangalore', 'Medanta Gurgaon', 'Fortis', 'Kokilaben Mumbai', 'AIIMS Delhi'] },
    { title: 'Company', links: ['About Us', 'How It Works', 'Partner with Us', 'Media & Press', 'Privacy Policy', 'Terms of Service'] },
  ],
  footer_copy: '© 2025 Nix Healthcare Pvt. Ltd. · Registered with Ministry of Tourism, Government of India',
  footer_badges: ['JCI Certified', 'NABH Partner', 'ISO 27001 Secure'],
};

export type HomeData = typeof home;
