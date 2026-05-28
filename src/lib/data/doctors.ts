export interface DoctorRecord {
  slug: string;
  name: string;
  initials: string;
  image: string;
  title: string;
  designation: string;
  hospital: string;
  hospitalSlug?: string;
  city: string;
  specialty: string;
  exp: string;
  surgeries: string;
  consultFee: string;
  videoFee: string;
  waitTime: string;
  response: string;
  rating: number;
  reviews: number;
  topAward: string;
  languages: string[];
  countries: string;
  about: string[];
  highlights: { icon: 'Trophy' | 'Baby' | 'Cpu' | 'GraduationCap' | 'Newspaper' | 'Globe'; title: string; sub: string }[];
  awards: { name: string; body: string; year: string }[];
  conditions: string[];
  experience: { role: string; place: string; period: string; current: boolean }[];
  education: { degree: string; inst: string; year: string }[];
  memberships: string[];
  treatments: { name: string; cost: string; success: number; vol: string; popular: boolean }[];
  reviewsList: { initials: string; name: string; country: string; rating: number; date: string; treatment: string; helpful: number; text: string }[];
  publications: { title: string; journal: string; year: string }[];
  similar: string[];
}

const CHERIAN_TREATMENTS: DoctorRecord['treatments'] = [
  { name: 'Coronary Artery Bypass Graft (CABG)', cost: '₹2.8L to ₹4.5L', success: 98.2, vol: '8,000+', popular: true },
  { name: 'Heart Valve Replacement / Repair', cost: '₹3.2L to ₹5.5L', success: 97.8, vol: '3,500+', popular: true },
  { name: 'Minimally Invasive Cardiac Surgery', cost: '₹3.5L to ₹6L', success: 97.1, vol: '1,200+', popular: true },
  { name: 'Off-pump Beating Heart Surgery', cost: '₹3L to ₹5L', success: 97.9, vol: '2,500+', popular: false },
  { name: 'Aortic Aneurysm Repair', cost: '₹4.5L to ₹7L', success: 94.5, vol: '800+', popular: false },
  { name: 'Paediatric Cardiac Surgery', cost: '₹2.5L to ₹6L', success: 96.2, vol: '1,800+', popular: false },
  { name: 'Heart Transplant', cost: '₹18L to ₹28L', success: 88.0, vol: '150+', popular: false },
  { name: 'Re-do Cardiac Surgery', cost: '₹4L to ₹7.5L', success: 92.0, vol: '400+', popular: false },
];

const IVF_TREATMENTS: DoctorRecord['treatments'] = [
  { name: 'IVF (In Vitro Fertilisation)', cost: '₹1.2L to ₹2.5L', success: 62.5, vol: '6,000+', popular: true },
  { name: 'ICSI (Intracytoplasmic Sperm Injection)', cost: '₹1.5L to ₹3L', success: 68.0, vol: '3,200+', popular: true },
  { name: 'IUI (Intrauterine Insemination)', cost: '₹15K to ₹40K', success: 18.0, vol: '4,800+', popular: true },
  { name: 'Frozen Embryo Transfer (FET)', cost: '₹80K to ₹1.5L', success: 55.0, vol: '2,400+', popular: false },
  { name: 'Egg Donation Programme', cost: '₹2L to ₹3.5L', success: 70.0, vol: '900+', popular: false },
  { name: 'Surrogacy Coordination', cost: '₹10L to ₹15L', success: 65.0, vol: '300+', popular: false },
];

const DEFAULT_CONDITIONS = ['Coronary Artery Disease','Valvular Heart Disease','Aortic Aneurysm','Congenital Heart Defects','Heart Failure','Arrhythmia','Endocarditis','Cardiac Tumours','Pericardial Disease','Pulmonary Hypertension'];
const IVF_CONDITIONS = ['Female Infertility','Male Infertility','Polycystic Ovary Syndrome','Endometriosis','Recurrent Pregnancy Loss','Premature Ovarian Failure','Tubal Blockage','Low Sperm Count','Unexplained Infertility','Genetic Disorders'];

const SAMPLE_REVIEWS = (treatment: string): DoctorRecord['reviewsList'] => [
  { initials: 'HA', name: 'Hamad Al-Rashidi', country: 'Qatar', rating: 5, date: 'Mar 2024', treatment, helpful: 94, text: 'A miracle worker. I had been told by 3 hospitals in the USA that my case was too complex. He operated without hesitation. I am fully recovered and will forever be grateful.' },
  { initials: 'ST', name: 'Sarah Thompson', country: 'United Kingdom', rating: 5, date: 'Jan 2024', treatment, helpful: 67, text: 'Flew in from London. The team coordinated everything. The procedure went perfectly and I was walking the next day. Bedside manner is exceptional, warm and reassuring.' },
  { initials: 'RM', name: 'Robert Mensah', country: 'Ghana', rating: 5, date: 'Nov 2023', treatment, helpful: 112, text: 'The doctors in Accra gave me 6 months. This team gave me 15 more years. I am back running my business. Nothing less than extraordinary.' },
  { initials: 'NL', name: 'Nguyen Thanh Lam', country: 'Vietnam', rating: 4, date: 'Feb 2024', treatment, helpful: 43, text: 'Excellent care and results. Minor wait on pre-op reports but that was hospital admin. The doctor was outstanding. Would recommend without hesitation.' },
];

export const DOCTORS: DoctorRecord[] = [
  {
    slug: 'k-m-cherian',
    name: 'Dr. K. M. Cherian',
    initials: 'KM',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    title: 'MS, MCh (Cardiothoracic Surgery), FRCS (Edinburgh)',
    designation: 'Chairman & Chief Cardiac Surgeon',
    hospital: 'Apollo Hospitals, Chennai',
    hospitalSlug: 'apollo-hospitals-chennai',
    city: 'Chennai, Tamil Nadu',
    specialty: 'Cardiothoracic & Vascular Surgery',
    exp: '40+',
    surgeries: '15,000+',
    consultFee: '₹2,000',
    videoFee: '₹1,200',
    waitTime: '2 to 3 days',
    response: '< 1 hour',
    rating: 5.0,
    reviews: 842,
    topAward: 'Padma Bhushan',
    countries: '80+ Countries',
    languages: ['English', 'Tamil', 'Hindi', 'Malayalam'],
    about: [
      'Dr. K. M. Cherian is widely regarded as the father of cardiac surgery in India. Over a career spanning four decades, he has performed more than 15,000 open-heart surgeries, pioneered minimally invasive cardiac procedures in Asia, and trained over 300 cardiac surgeons who now practise across the globe.',
      "He performed Asia's first successful heart-lung transplant and India's first paediatric heart transplant. His work has earned recognition from the governments of India and the United Kingdom, and numerous international medical bodies.",
      'Dr. Cherian has authored over 200 peer-reviewed publications and serves as a global faculty speaker at cardiothoracic surgery conferences worldwide.',
    ],
    highlights: [
      { icon: 'Trophy', title: "Asia's 1st Heart-Lung Transplant", sub: 'Pioneered 1985' },
      { icon: 'Baby', title: "India's 1st Paediatric Heart Transplant", sub: 'Pioneered 1994' },
      { icon: 'Cpu', title: 'Minimally Invasive CABG in Asia', sub: 'First to introduce 1997' },
      { icon: 'GraduationCap', title: '300+ Cardiac Surgeons Trained', sub: 'Global faculty' },
      { icon: 'Newspaper', title: '200+ Publications', sub: 'Peer-reviewed journals' },
      { icon: 'Globe', title: '80+ Countries', sub: 'Patients treated' },
    ],
    awards: [
      { name: 'Padma Bhushan', body: 'Government of India', year: '2004' },
      { name: 'Dr. B.C. Roy Award', body: 'Medical Council of India', year: '1999' },
      { name: 'Icon of Cardiac Surgery', body: 'Indian College of Cardiology', year: '2018' },
      { name: 'Outstanding Asian Award', body: 'Asian Heart Institute', year: '2015' },
      { name: 'Lifetime Achievement Award', body: 'ATCSI', year: '2020' },
    ],
    conditions: DEFAULT_CONDITIONS,
    experience: [
      { role: 'Chairman & Chief Cardiac Surgeon', place: 'Apollo Hospitals, Chennai', period: '2005 to Present', current: true },
      { role: 'Founder & Chief Surgeon', place: 'Frontier Lifeline Hospital, Chennai', period: '1990 to 2005', current: false },
      { role: 'Director of Cardiac Surgery', place: 'Madras Medical Mission', period: '1985 to 1990', current: false },
      { role: 'Senior Registrar, Cardiac Surgery', place: 'National Heart Hospital, London, UK', period: '1981 to 1984', current: false },
    ],
    education: [
      { degree: 'FRCS, Fellowship', inst: 'Royal College of Surgeons, Edinburgh, UK', year: '1980' },
      { degree: 'MCh, Cardiothoracic Surgery', inst: 'Christian Medical College, Vellore', year: '1978' },
      { degree: 'MS, General Surgery', inst: 'Madras Medical College', year: '1974' },
      { degree: 'MBBS', inst: 'Madras Medical College, University of Madras', year: '1970' },
    ],
    memberships: [
      'Association of Thoracic & Cardiovascular Surgeons of India (ATCSI)',
      'Society of Thoracic Surgeons (STS), USA',
      'European Association for Cardio-Thoracic Surgery (EACTS)',
      'Fellow, Royal College of Surgeons, Edinburgh',
      'International Society for Heart & Lung Transplantation (ISHLT)',
      'Indian College of Cardiology',
    ],
    treatments: CHERIAN_TREATMENTS,
    reviewsList: SAMPLE_REVIEWS('Triple CABG'),
    publications: [
      { title: 'Coronary Artery Surgery in Patients with Diabetes Mellitus: Long-term Outcomes', journal: 'Indian Heart Journal', year: '2019' },
      { title: 'Minimally Invasive Cardiac Surgery: Asian Perspective', journal: 'JTCVS Open', year: '2021' },
      { title: 'Paediatric Cardiac Surgery in Developing Nations', journal: 'Annals of Thoracic Surgery', year: '2016' },
      { title: 'Beating Heart CABG: Technique and 10-year Outcomes', journal: 'European Journal of Cardiothoracic Surgery', year: '2018' },
    ],
    similar: ['devi-shetty', 'naresh-trehan', 'z-s-meharwal'],
  },

  {
    slug: 'devi-shetty',
    name: 'Dr. Devi Shetty',
    initials: 'DS',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    title: 'MBBS, MS, MCh (Cardiothoracic Surgery)',
    designation: 'Founder & Chairman',
    hospital: 'Narayana Health, Bangalore',
    hospitalSlug: 'narayana-health-bangalore',
    city: 'Bangalore, Karnataka',
    specialty: 'Cardiac Surgery',
    exp: '35+',
    surgeries: '20,000+',
    consultFee: '₹1,800',
    videoFee: '₹1,000',
    waitTime: '3 to 5 days',
    response: '< 2 hours',
    rating: 5.0,
    reviews: 1240,
    topAward: 'Padma Bhushan',
    countries: '120+ Countries',
    languages: ['English', 'Hindi', 'Kannada', 'Bengali'],
    about: [
      'Dr. Devi Shetty is the founder of Narayana Health and a globally recognised cardiac surgeon. He has performed more than 20,000 heart surgeries and built one of the largest cardiac care networks in the world, making complex heart surgery affordable to patients across India, Africa, and South Asia.',
      'Often called the surgeon of the poor, he performed cardiac surgery on Mother Teresa and has been instrumental in setting up low-cost specialty hospitals that maintain world-class clinical outcomes at a fraction of Western prices.',
      'Dr. Shetty serves as a Padma Bhushan awardee and an advisor to multiple health policy initiatives. His mission of universal access to high-quality care has been profiled by Harvard Business Review and the Wall Street Journal.',
    ],
    highlights: [
      { icon: 'Trophy', title: '20,000+ Cardiac Surgeries', sub: 'Personally performed' },
      { icon: 'Globe', title: '120+ Countries', sub: 'International patients treated' },
      { icon: 'Cpu', title: 'Affordable Cardiac Care', sub: 'Pioneer of low-cost surgery model' },
      { icon: 'GraduationCap', title: '500+ Surgeons Trained', sub: 'Across Narayana network' },
      { icon: 'Newspaper', title: 'Harvard Case Study', sub: 'Featured for innovation' },
      { icon: 'Baby', title: 'Paediatric Cardiac Surgery', sub: 'Pioneer in India' },
    ],
    awards: [
      { name: 'Padma Bhushan', body: 'Government of India', year: '2012' },
      { name: 'Padma Shri', body: 'Government of India', year: '2004' },
      { name: 'Schwab Foundation Social Entrepreneur', body: 'World Economic Forum', year: '2005' },
      { name: 'Ernst & Young Entrepreneur of the Year', body: 'EY India', year: '2003' },
      { name: 'The Economist Innovation Award', body: 'The Economist', year: '2011' },
    ],
    conditions: DEFAULT_CONDITIONS,
    experience: [
      { role: 'Founder & Chairman', place: 'Narayana Health, Bangalore', period: '2001 to Present', current: true },
      { role: 'Chief Cardiac Surgeon', place: 'Manipal Heart Foundation', period: '1989 to 2001', current: false },
      { role: 'Cardiac Surgeon', place: 'B. M. Birla Heart Research Centre, Kolkata', period: '1984 to 1989', current: false },
      { role: 'Senior Registrar', place: 'Guy\'s Hospital, London, UK', period: '1980 to 1984', current: false },
    ],
    education: [
      { degree: 'MCh, Cardiothoracic Surgery', inst: 'Guy\'s Hospital, University of London', year: '1983' },
      { degree: 'MS, General Surgery', inst: 'Kasturba Medical College, Mangalore', year: '1979' },
      { degree: 'MBBS', inst: 'Kasturba Medical College, Mangalore', year: '1975' },
    ],
    memberships: [
      'Society of Thoracic Surgeons (STS), USA',
      'Royal College of Surgeons of England',
      'Indian Association of Cardiovascular & Thoracic Surgeons',
      'World Economic Forum, Global Health Council',
      'International Society for Heart & Lung Transplantation (ISHLT)',
    ],
    treatments: [
      { name: 'Coronary Artery Bypass Graft (CABG)', cost: '₹1.9L to ₹3.5L', success: 98.5, vol: '12,000+', popular: true },
      { name: 'Heart Valve Replacement', cost: '₹2.5L to ₹4.5L', success: 97.4, vol: '4,200+', popular: true },
      { name: 'Paediatric Cardiac Surgery', cost: '₹1.5L to ₹4L', success: 96.0, vol: '3,500+', popular: true },
      { name: 'Off-pump CABG', cost: '₹2L to ₹4L', success: 98.0, vol: '5,000+', popular: false },
      { name: 'Heart Transplant', cost: '₹15L to ₹22L', success: 87.0, vol: '120+', popular: false },
      { name: 'Cardiac Catheterisation', cost: '₹40K to ₹80K', success: 99.0, vol: '8,000+', popular: false },
    ],
    reviewsList: SAMPLE_REVIEWS('CABG'),
    publications: [
      { title: 'Cost-Effective Cardiac Surgery: The Narayana Model', journal: 'Lancet Global Health', year: '2018' },
      { title: 'Paediatric Heart Surgery in Resource-Limited Settings', journal: 'Annals of Thoracic Surgery', year: '2016' },
      { title: 'Scaling Specialty Care in Emerging Markets', journal: 'Harvard Business Review', year: '2013' },
    ],
    similar: ['k-m-cherian', 'naresh-trehan', 'z-s-meharwal'],
  },

  {
    slug: 'naresh-trehan',
    name: 'Dr. Naresh Trehan',
    initials: 'NT',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    title: 'MBBS, MS (Surgery), MCh (Cardiothoracic Surgery)',
    designation: 'Chairman & Managing Director',
    hospital: 'Medanta, The Medicity, Gurgaon',
    hospitalSlug: 'medanta-gurgaon',
    city: 'Gurgaon, Haryana',
    specialty: 'Cardiothoracic & Vascular Surgery',
    exp: '45+',
    surgeries: '18,000+',
    consultFee: '₹3,000',
    videoFee: '₹1,800',
    waitTime: '4 to 6 days',
    response: '< 2 hours',
    rating: 4.9,
    reviews: 980,
    topAward: 'Padma Vibhushan',
    countries: '130+ Countries',
    languages: ['English', 'Hindi', 'Punjabi'],
    about: [
      'Dr. Naresh Trehan is the founder of Medanta, The Medicity, and one of India\'s most celebrated cardiac surgeons. With more than 45 years of experience and 18,000 surgeries, he is a Padma Vibhushan and Padma Shri awardee.',
      'He served as Associate Professor of Cardiovascular Surgery at New York University Medical Centre before returning to India to establish the Escorts Heart Institute and later Medanta, both regarded as benchmarks for international-standard cardiac care.',
      'Dr. Trehan has performed cardiac surgery on heads of state, business leaders, and patients from over 130 countries, and is a global thought leader on hospital design and surgical outcomes.',
    ],
    highlights: [
      { icon: 'Trophy', title: 'Padma Vibhushan Awardee', sub: 'India\'s second-highest civilian honour' },
      { icon: 'Globe', title: '130+ Countries', sub: 'International patients treated' },
      { icon: 'GraduationCap', title: 'Former NYU Faculty', sub: 'Associate Professor of CV Surgery' },
      { icon: 'Cpu', title: 'Robotic & Minimally Invasive', sub: 'Pioneer in North India' },
      { icon: 'Newspaper', title: '150+ Publications', sub: 'Peer-reviewed journals' },
      { icon: 'Baby', title: 'Founder, Medanta', sub: 'Built India\'s premier multi-super-speciality' },
    ],
    awards: [
      { name: 'Padma Vibhushan', body: 'Government of India', year: '2022' },
      { name: 'Padma Shri', body: 'Government of India', year: '1991' },
      { name: 'Dr. B.C. Roy Award', body: 'Medical Council of India', year: '2001' },
      { name: 'Lifetime Achievement', body: 'Indian Medical Association', year: '2019' },
      { name: 'Outstanding NRI Award', body: 'Government of India', year: '1998' },
    ],
    conditions: DEFAULT_CONDITIONS,
    experience: [
      { role: 'Chairman & Managing Director', place: 'Medanta, The Medicity, Gurgaon', period: '2009 to Present', current: true },
      { role: 'Executive Director', place: 'Escorts Heart Institute, New Delhi', period: '1988 to 2009', current: false },
      { role: 'Associate Professor of CV Surgery', place: 'New York University Medical Centre', period: '1980 to 1988', current: false },
      { role: 'Cardiac Surgery Fellow', place: 'New York University, USA', period: '1971 to 1980', current: false },
    ],
    education: [
      { degree: 'MCh, Cardiothoracic Surgery', inst: 'King George\'s Medical College, Lucknow', year: '1971' },
      { degree: 'MS, General Surgery', inst: 'King George\'s Medical College, Lucknow', year: '1968' },
      { degree: 'MBBS', inst: 'King George\'s Medical College, Lucknow', year: '1965' },
    ],
    memberships: [
      'American College of Surgeons',
      'Society of Thoracic Surgeons (STS), USA',
      'European Association for Cardio-Thoracic Surgery (EACTS)',
      'Indian Association of Cardiovascular & Thoracic Surgeons',
      'International Society for Heart & Lung Transplantation',
    ],
    treatments: [
      { name: 'Coronary Artery Bypass Graft (CABG)', cost: '₹3.8L to ₹5.5L', success: 97.8, vol: '10,000+', popular: true },
      { name: 'Robotic Cardiac Surgery', cost: '₹5L to ₹8L', success: 96.5, vol: '1,500+', popular: true },
      { name: 'Heart Valve Replacement', cost: '₹3.5L to ₹6L', success: 97.5, vol: '3,800+', popular: true },
      { name: 'Minimally Invasive CABG', cost: '₹4L to ₹6.5L', success: 97.2, vol: '2,200+', popular: false },
      { name: 'Heart Transplant', cost: '₹20L to ₹30L', success: 86.5, vol: '100+', popular: false },
      { name: 'Aortic Aneurysm Repair', cost: '₹4.8L to ₹7.5L', success: 94.0, vol: '600+', popular: false },
    ],
    reviewsList: SAMPLE_REVIEWS('CABG + Valve'),
    publications: [
      { title: 'Robotic-Assisted Cardiac Surgery: Indian Experience', journal: 'JTCVS Open', year: '2020' },
      { title: 'Hospital Design for Surgical Outcomes', journal: 'Healthcare Quarterly', year: '2017' },
      { title: 'Modern CABG: Outcomes from 10,000 Cases', journal: 'Indian Heart Journal', year: '2019' },
    ],
    similar: ['k-m-cherian', 'devi-shetty', 'z-s-meharwal'],
  },

  {
    slug: 'z-s-meharwal',
    name: 'Dr. Z. S. Meharwal',
    initials: 'ZM',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80',
    title: 'MBBS, MS, MCh (Cardiothoracic Surgery)',
    designation: 'Director, Cardiac Surgery',
    hospital: 'Fortis Memorial Research Institute, Gurgaon',
    hospitalSlug: 'fortis-memorial-gurgaon',
    city: 'Gurgaon, Haryana',
    specialty: 'Cardiac Surgery',
    exp: '30+',
    surgeries: '12,000+',
    consultFee: '₹2,500',
    videoFee: '₹1,500',
    waitTime: '2 to 4 days',
    response: '< 2 hours',
    rating: 4.9,
    reviews: 720,
    topAward: 'Padma Shri',
    countries: '70+ Countries',
    languages: ['English', 'Hindi', 'Punjabi'],
    about: [
      'Dr. Z. S. Meharwal heads cardiac surgery at Fortis Memorial Research Institute and is a Padma Shri awardee with over 30 years of experience. He has personally performed more than 12,000 cardiac surgeries.',
      'Trained at Escorts Heart Institute and the UK, he specialises in complex coronary surgery, redo cardiac procedures, and aortic surgery, with success rates that match top international centres.',
      'Dr. Meharwal is a board member of multiple national cardiac surgery societies and a frequent invited speaker at international cardiothoracic conferences.',
    ],
    highlights: [
      { icon: 'Trophy', title: 'Padma Shri Awardee', sub: 'Government of India' },
      { icon: 'Cpu', title: 'Complex Re-do Surgery', sub: 'National referral centre' },
      { icon: 'Globe', title: '70+ Countries', sub: 'International patients' },
      { icon: 'GraduationCap', title: '100+ Trainees', sub: 'Mentored across India' },
      { icon: 'Newspaper', title: '80+ Publications', sub: 'Peer-reviewed' },
      { icon: 'Baby', title: 'Aortic Surgery Specialist', sub: 'High-volume centre' },
    ],
    awards: [
      { name: 'Padma Shri', body: 'Government of India', year: '2014' },
      { name: 'Dr. B.C. Roy Award', body: 'Medical Council of India', year: '2010' },
      { name: 'Lifetime Member', body: 'IACTS', year: '2015' },
    ],
    conditions: DEFAULT_CONDITIONS,
    experience: [
      { role: 'Director, Cardiac Surgery', place: 'Fortis Memorial, Gurgaon', period: '2010 to Present', current: true },
      { role: 'Consultant Cardiac Surgeon', place: 'Escorts Heart Institute, New Delhi', period: '1995 to 2010', current: false },
      { role: 'Cardiac Surgery Fellow', place: 'Hammersmith Hospital, London, UK', period: '1992 to 1995', current: false },
    ],
    education: [
      { degree: 'MCh, Cardiothoracic Surgery', inst: 'All India Institute of Medical Sciences (AIIMS), Delhi', year: '1991' },
      { degree: 'MS, General Surgery', inst: 'AIIMS, Delhi', year: '1988' },
      { degree: 'MBBS', inst: 'AIIMS, Delhi', year: '1984' },
    ],
    memberships: [
      'Indian Association of Cardiovascular & Thoracic Surgeons',
      'European Association for Cardio-Thoracic Surgery',
      'Society of Thoracic Surgeons (STS), USA',
      'Asian Society for Cardiovascular Surgery',
    ],
    treatments: [
      { name: 'Coronary Artery Bypass Graft (CABG)', cost: '₹3.2L to ₹4.8L', success: 97.5, vol: '7,500+', popular: true },
      { name: 'Re-do Cardiac Surgery', cost: '₹4.5L to ₹7L', success: 91.5, vol: '900+', popular: true },
      { name: 'Heart Valve Replacement', cost: '₹3L to ₹5L', success: 97.0, vol: '2,800+', popular: true },
      { name: 'Aortic Surgery', cost: '₹4.5L to ₹7L', success: 93.5, vol: '700+', popular: false },
      { name: 'Off-pump CABG', cost: '₹3.5L to ₹5.5L', success: 97.6, vol: '3,200+', popular: false },
    ],
    reviewsList: SAMPLE_REVIEWS('Cardiac Surgery'),
    publications: [
      { title: 'Outcomes of Re-do Cardiac Surgery: 20-year Experience', journal: 'Indian Heart Journal', year: '2020' },
      { title: 'Aortic Root Replacement Techniques', journal: 'Annals of Cardiac Anaesthesia', year: '2018' },
      { title: 'Off-pump vs. On-pump CABG: Long-term Results', journal: 'EJCTS', year: '2017' },
    ],
    similar: ['k-m-cherian', 'devi-shetty', 'naresh-trehan'],
  },

  {
    slug: 'sudha-narasimhan',
    name: 'Dr. Sudha Narasimhan',
    initials: 'SN',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
    title: 'MBBS, MD (Obstetrics & Gynaecology), Fellowship in Reproductive Medicine',
    designation: 'Senior Consultant, Fertility & IVF',
    hospital: 'Manipal Hospitals, Mumbai',
    city: 'Mumbai, Maharashtra',
    specialty: 'Fertility & IVF',
    exp: '28+',
    surgeries: '8,000+',
    consultFee: '₹2,200',
    videoFee: '₹1,400',
    waitTime: '1 to 2 days',
    response: '< 1 hour',
    rating: 4.9,
    reviews: 620,
    topAward: 'FISAR Fellow',
    countries: '40+ Countries',
    languages: ['English', 'Hindi', 'Tamil', 'Marathi'],
    about: [
      'Dr. Sudha Narasimhan is a leading reproductive endocrinologist and IVF specialist with 28+ years of clinical experience. She has helped over 8,000 couples conceive and is recognised internationally for her work in advanced reproductive technologies.',
      'She trained in reproductive medicine in the UK and India, and was among the early adopters of ICSI and PGT in Indian clinical practice. She heads the IVF programme at Manipal Mumbai, achieving pregnancy rates that consistently rank with global benchmarks.',
      'A FISAR fellow and frequent international faculty, Dr. Narasimhan also leads patient education initiatives on fertility preservation, recurrent pregnancy loss, and PCOS management.',
    ],
    highlights: [
      { icon: 'Baby', title: '8,000+ Couples Helped', sub: 'IVF & advanced fertility' },
      { icon: 'Cpu', title: 'Early ICSI & PGT Adopter', sub: 'India' },
      { icon: 'GraduationCap', title: 'FISAR Fellow', sub: 'Federation of Indian Societies of ART' },
      { icon: 'Globe', title: '40+ Countries', sub: 'International patients' },
      { icon: 'Newspaper', title: '60+ Publications', sub: 'Reproductive medicine' },
      { icon: 'Trophy', title: 'Lifetime Member', sub: 'Indian Fertility Society' },
    ],
    awards: [
      { name: 'FISAR Fellow', body: 'Federation of Indian Societies of ART', year: '2018' },
      { name: 'Best Clinician Award', body: 'Indian Fertility Society', year: '2016' },
      { name: 'Outstanding Reproductive Medicine Researcher', body: 'IAGE', year: '2019' },
    ],
    conditions: IVF_CONDITIONS,
    experience: [
      { role: 'Senior Consultant, Fertility & IVF', place: 'Manipal Hospitals, Mumbai', period: '2010 to Present', current: true },
      { role: 'IVF Consultant', place: 'Lilavati Hospital, Mumbai', period: '2002 to 2010', current: false },
      { role: 'Fellowship in Reproductive Medicine', place: 'Hammersmith Hospital, London, UK', period: '1999 to 2002', current: false },
    ],
    education: [
      { degree: 'Fellowship in Reproductive Medicine', inst: 'Hammersmith Hospital, London, UK', year: '2002' },
      { degree: 'MD, Obstetrics & Gynaecology', inst: 'Seth GS Medical College, Mumbai', year: '1996' },
      { degree: 'MBBS', inst: 'Seth GS Medical College, Mumbai', year: '1992' },
    ],
    memberships: [
      'Federation of Indian Societies of ART (FISAR)',
      'European Society of Human Reproduction & Embryology (ESHRE)',
      'American Society for Reproductive Medicine (ASRM)',
      'Indian Fertility Society',
      'Indian Society of Assisted Reproduction',
    ],
    treatments: IVF_TREATMENTS,
    reviewsList: SAMPLE_REVIEWS('IVF'),
    publications: [
      { title: 'PGT-A Outcomes in Indian Women > 35', journal: 'Journal of Human Reproductive Sciences', year: '2021' },
      { title: 'Management of Recurrent Implantation Failure', journal: 'Fertility & Sterility', year: '2019' },
      { title: 'PCOS and IVF: A Decade of Experience', journal: 'JAMA Network Open', year: '2020' },
    ],
    similar: ['k-m-cherian', 'devi-shetty', 'naresh-trehan'],
  },
];

export const DOCTOR_TABS = ['Overview', 'Experience & Education', 'Treatments', 'Reviews', 'Publications', 'Book Appointment'] as const;

export function getDoctor(slug: string): DoctorRecord | undefined {
  return DOCTORS.find((d) => d.slug === slug);
}

export function getSimilarDoctors(record: DoctorRecord): DoctorRecord[] {
  return record.similar
    .map((s) => getDoctor(s))
    .filter((d): d is DoctorRecord => Boolean(d));
}
