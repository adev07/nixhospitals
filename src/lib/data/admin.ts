export const STATS = {
  hospitals: 6, doctors: 4, treatments: 7,
  leads: 142, leadsToday: 18,
  appointments: 89, appointmentsToday: 7,
  revenue: '₹24.8L', revenueGrowth: '+14%',
  conversionRate: '34%',
};

export type LeadStatus = 'new' | 'contacted' | 'converted' | 'closed';
export type ApptStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type RevStatus = 'approved' | 'pending' | 'rejected';

export const LEADS: {
  id: string; name: string; phone: string; country: string; treatment: string; hospital: string; status: LeadStatus; source: string; createdAt: string;
}[] = [
  { id: 'lead-001', name: 'Hamad Al-Rashidi', phone: '+974501234', country: 'Qatar', treatment: 'CABG Surgery', hospital: 'Apollo Chennai', status: 'new', source: 'website', createdAt: '2024-04-10T09:12:00Z' },
  { id: 'lead-002', name: 'Sarah Thompson', phone: '+447712345678', country: 'UK', treatment: 'Valve Replacement', hospital: 'Narayana Bangalore', status: 'contacted', source: 'website', createdAt: '2024-04-10T07:45:00Z' },
  { id: 'lead-003', name: 'Robert Mensah', phone: '+233244123456', country: 'Ghana', treatment: 'CABG + Valve', hospital: 'Medanta Gurgaon', status: 'converted', source: 'whatsapp', createdAt: '2024-04-09T14:22:00Z' },
  { id: 'lead-004', name: 'Ahmed Al-Farsi', phone: '+96897654321', country: 'Oman', treatment: 'Knee Replacement', hospital: 'Fortis Gurgaon', status: 'new', source: 'referral', createdAt: '2024-04-10T11:05:00Z' },
  { id: 'lead-005', name: 'Nguyen Thanh', phone: '+84912345678', country: 'Vietnam', treatment: 'IVF', hospital: 'Apollo Chennai', status: 'closed', source: 'website', createdAt: '2024-04-08T08:30:00Z' },
  { id: 'lead-006', name: 'Fatima Al-Zaabi', phone: '+97150123456', country: 'UAE', treatment: 'BMT', hospital: 'Apollo Chennai', status: 'contacted', source: 'website', createdAt: '2024-04-10T06:18:00Z' },
  { id: 'lead-007', name: 'James Okafor', phone: '+2348012345678', country: 'Nigeria', treatment: 'Heart Bypass', hospital: 'Narayana Bangalore', status: 'new', source: 'website', createdAt: '2024-04-10T12:40:00Z' },
];

export const APPOINTMENTS: {
  id: string; name: string; country: string; doctor: string; hospital: string; type: 'in-person' | 'video'; treatment: string; date: string; fee: number; status: ApptStatus; confirmCode: string;
}[] = [
  { id: 'appt-001', name: 'Hamad Al-Rashidi', country: 'Qatar', doctor: 'Dr. K. M. Cherian', hospital: 'Apollo Chennai', type: 'in-person', treatment: 'CABG', date: '2024-04-18', fee: 2000, status: 'confirmed', confirmCode: 'APT17001' },
  { id: 'appt-002', name: 'Sarah Thompson', country: 'UK', doctor: 'Dr. Devi Shetty', hospital: 'Narayana Health', type: 'video', treatment: 'Valve Replacement', date: '2024-04-15', fee: 1200, status: 'pending', confirmCode: 'APT17002' },
  { id: 'appt-003', name: 'Ahmed Al-Farsi', country: 'Oman', doctor: 'Dr. K. M. Cherian', hospital: 'Apollo Chennai', type: 'in-person', treatment: 'Cardiac Consult', date: '2024-04-20', fee: 2000, status: 'confirmed', confirmCode: 'APT17003' },
  { id: 'appt-004', name: 'Fatima Al-Zaabi', country: 'UAE', doctor: 'Dr. Anita Krishnan', hospital: 'Apollo Chennai', type: 'video', treatment: 'BMT Consult', date: '2024-04-14', fee: 1500, status: 'completed', confirmCode: 'APT17004' },
  { id: 'appt-005', name: 'James Okafor', country: 'Nigeria', doctor: 'Dr. Naresh Trehan', hospital: 'Medanta Gurgaon', type: 'in-person', treatment: 'CABG', date: '2024-04-22', fee: 3000, status: 'cancelled', confirmCode: 'APT17005' },
];

export const ADMIN_HOSPITALS = [
  { id: 'hosp-001', name: 'Apollo Hospitals', city: 'Chennai', beds: 700, rating: 4.9, accreditation: ['JCI', 'NABH', 'NABL'], featured: true, status: 'active', leads: 48 },
  { id: 'hosp-002', name: 'Fortis Memorial', city: 'Gurgaon', beds: 1000, rating: 4.8, accreditation: ['JCI', 'NABH'], featured: false, status: 'active', leads: 29 },
  { id: 'hosp-003', name: 'Kokilaben Hospital', city: 'Mumbai', beds: 750, rating: 4.8, accreditation: ['JCI', 'NABH', 'ISO 9001'], featured: false, status: 'active', leads: 22 },
  { id: 'hosp-004', name: 'Max Hospital', city: 'Delhi', beds: 500, rating: 4.7, accreditation: ['NABH', 'NABL'], featured: false, status: 'active', leads: 18 },
  { id: 'hosp-005', name: 'Narayana Health', city: 'Bangalore', beds: 1400, rating: 4.9, accreditation: ['JCI', 'NABH'], featured: true, status: 'active', leads: 35 },
  { id: 'hosp-006', name: 'Medanta Medicity', city: 'Gurgaon', beds: 1250, rating: 4.8, accreditation: ['JCI', 'NABH', 'NABL'], featured: false, status: 'active', leads: 31 },
];

export const ADMIN_DOCTORS = [
  { id: 'doc-001', name: 'Dr. K. M. Cherian', specialty: 'Cardiothoracic Surgery', hospital: 'Apollo Chennai', experience: 40, rating: 5.0, reviews: 842, status: 'active', consultFee: 2000 },
  { id: 'doc-002', name: 'Dr. Devi Shetty', specialty: 'Cardiac Surgery', hospital: 'Narayana Health', experience: 35, rating: 5.0, reviews: 1240, status: 'active', consultFee: 1800 },
  { id: 'doc-003', name: 'Dr. Naresh Trehan', specialty: 'Cardiothoracic Surgery', hospital: 'Medanta Gurgaon', experience: 45, rating: 4.9, reviews: 980, status: 'active', consultFee: 3000 },
  { id: 'doc-004', name: 'Dr. Anita Krishnan', specialty: 'Oncology / BMT', hospital: 'Apollo Chennai', experience: 22, rating: 4.9, reviews: 620, status: 'active', consultFee: 2500 },
];

export const ADMIN_TREATMENTS = [
  { id: 'treat-001', name: 'Coronary Artery Bypass Graft', category: 'Cardiac Surgery', costMin: 280000, successRate: 98.2, hospitals: 4, popular: true, status: 'active' },
  { id: 'treat-002', name: 'Heart Valve Replacement', category: 'Cardiac Surgery', costMin: 320000, successRate: 97.8, hospitals: 3, popular: true, status: 'active' },
  { id: 'treat-003', name: 'Total Knee Replacement', category: 'Orthopedics', costMin: 250000, successRate: 96.8, hospitals: 3, popular: true, status: 'active' },
  { id: 'treat-004', name: 'Bone Marrow Transplant', category: 'Oncology', costMin: 1200000, successRate: 78.4, hospitals: 2, popular: false, status: 'active' },
  { id: 'treat-005', name: 'IVF Treatment', category: 'Fertility', costMin: 110000, successRate: 62.5, hospitals: 3, popular: true, status: 'active' },
  { id: 'treat-006', name: 'Lung Cancer Surgery', category: 'Oncology', costMin: 500000, successRate: 91.5, hospitals: 2, popular: false, status: 'active' },
  { id: 'treat-007', name: 'Robotic Prostatectomy', category: 'Robotic Surgery', costMin: 450000, successRate: 94.7, hospitals: 3, popular: false, status: 'active' },
];

export const REVIEWS_DATA: {
  id: string; patient: string; country: string; rating: number; doctor: string; hospital: string; treatment: string; date: string; status: RevStatus; helpful: number;
}[] = [
  { id: 'rev-001', patient: 'Hamad Al-Rashidi', country: 'Qatar', rating: 5, doctor: 'Dr. K. M. Cherian', hospital: 'Apollo Chennai', treatment: 'CABG', date: '2024-03-10', status: 'approved', helpful: 94 },
  { id: 'rev-002', patient: 'Sarah Thompson', country: 'UK', rating: 5, doctor: 'Dr. Devi Shetty', hospital: 'Narayana Health', treatment: 'Valve Replacement', date: '2024-01-18', status: 'approved', helpful: 67 },
  { id: 'rev-003', patient: 'Robert Mensah', country: 'Ghana', rating: 5, doctor: 'Dr. K. M. Cherian', hospital: 'Apollo Chennai', treatment: 'CABG + Valve', date: '2023-11-22', status: 'approved', helpful: 112 },
  { id: 'rev-004', patient: 'Anon User', country: 'India', rating: 2, doctor: 'Dr. Naresh Trehan', hospital: 'Medanta Gurgaon', treatment: 'Cardiac Consult', date: '2024-04-01', status: 'pending', helpful: 3 },
  { id: 'rev-005', patient: 'Nguyen Thanh', country: 'Vietnam', rating: 4, doctor: 'Dr. K. M. Cherian', hospital: 'Apollo Chennai', treatment: 'Knee Replacement', date: '2024-02-14', status: 'approved', helpful: 43 },
];

export const LEAD_STATUS: Record<LeadStatus, { label: string; tone: 'brand' | 'amber' | 'success' | 'neutral' }> = {
  new:       { label: 'New', tone: 'brand' },
  contacted: { label: 'Contacted', tone: 'amber' },
  converted: { label: 'Converted', tone: 'success' },
  closed:    { label: 'Closed', tone: 'neutral' },
};
export const APPT_STATUS: Record<ApptStatus, { label: string; tone: 'brand' | 'amber' | 'success' | 'danger' }> = {
  pending:   { label: 'Pending', tone: 'amber' },
  confirmed: { label: 'Confirmed', tone: 'success' },
  completed: { label: 'Completed', tone: 'brand' },
  cancelled: { label: 'Cancelled', tone: 'danger' },
};
export const REV_STATUS: Record<RevStatus, { label: string; tone: 'success' | 'amber' | 'danger' }> = {
  approved: { label: 'Approved', tone: 'success' },
  pending:  { label: 'Pending', tone: 'amber' },
  rejected: { label: 'Rejected', tone: 'danger' },
};
