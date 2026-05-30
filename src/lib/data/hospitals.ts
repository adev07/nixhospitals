export interface Hospital {
  id: number;
  slug: string;
  name: string;
  city: string;
  location: string;
  est: number;
  beds: number;
  rating: number;
  reviews: number;
  featured: boolean;
  accreditation: string[];
  rank: string;
  specialties: string[];
  abbr: string;
  image: string;
  stat1: { val: string; label: string };
  stat2: { val: string; label: string };
  stat3: { val: string; label: string };
  stat4: { val: string; label: string };
}

export const HOSPITALS: Hospital[] = [
  {
    id: 1,
    slug: 'apollo-hospitals-chennai',
    name: 'Apollo Hospitals',
    city: 'Chennai',
    location: 'Greams Road, Chennai, Tamil Nadu',
    est: 1984,
    beds: 700,
    rating: 4.9,
    reviews: 3820,
    featured: true,
    accreditation: ['JCI', 'NABH', 'NABL'],
    rank: '#1 in South India',
    specialties: ['Cardiac Surgery', 'Oncology', 'Bone Marrow Transplant', 'Robotic Surgery'],
    stat1: { val: '₹2.8L', label: 'Heart Surgery' },
    stat2: { val: '52', label: 'Specialties' },
    stat3: { val: '140+', label: 'Countries Served' },
    stat4: { val: 'Save 80%', label: 'vs. UK Costs' },
    abbr: 'AH',
    image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    slug: 'fortis-memorial-gurgaon',
    name: 'Fortis Memorial Research Institute',
    city: 'Gurgaon',
    location: 'Sector 44, Gurugram, Haryana',
    est: 2001,
    beds: 1000,
    rating: 4.8,
    reviews: 2140,
    featured: false,
    accreditation: ['JCI', 'NABH'],
    rank: '#2 in North India',
    specialties: ['Orthopedics', 'Neurosurgery', 'Cardiac Surgery', 'Spine Surgery'],
    stat1: { val: '₹3.5L', label: 'Knee Replacement' },
    stat2: { val: '45', label: 'Specialties' },
    stat3: { val: '100+', label: 'Countries Served' },
    stat4: { val: 'Save 75%', label: 'vs. USA Costs' },
    abbr: 'FH',
    image: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    slug: 'kokilaben-mumbai',
    name: 'Kokilaben Dhirubhai Ambani Hospital',
    city: 'Mumbai',
    location: 'Andheri West, Mumbai, Maharashtra',
    est: 2009,
    beds: 750,
    rating: 4.8,
    reviews: 1980,
    featured: false,
    accreditation: ['JCI', 'NABH', 'ISO 9001'],
    rank: '#1 in Mumbai',
    specialties: ['Oncology', 'Cardiac Surgery', 'Fertility / IVF', 'Neurosurgery'],
    stat1: { val: '₹4.2L', label: 'Cardiac Bypass' },
    stat2: { val: '38', label: 'Specialties' },
    stat3: { val: '90+', label: 'Countries Served' },
    stat4: { val: 'Save 70%', label: 'vs. USA Costs' },
    abbr: 'KH',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    slug: 'max-saket-delhi',
    name: 'Max Super Speciality Hospital',
    city: 'Delhi',
    location: 'Saket, New Delhi',
    est: 2000,
    beds: 500,
    rating: 4.7,
    reviews: 2870,
    featured: false,
    accreditation: ['NABH', 'NABL'],
    rank: '#3 in Delhi NCR',
    specialties: ['Orthopedics', 'Oncology', 'Dental', 'Cosmetic Surgery'],
    stat1: { val: '₹2.2L', label: 'Hip Replacement' },
    stat2: { val: '30', label: 'Specialties' },
    stat3: { val: '80+', label: 'Countries Served' },
    stat4: { val: 'Save 72%', label: 'vs. Europe' },
    abbr: 'MX',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    slug: 'narayana-health-bangalore',
    name: 'Narayana Health City',
    city: 'Bangalore',
    location: 'Bommasandra, Bengaluru, Karnataka',
    est: 2001,
    beds: 1400,
    rating: 4.9,
    reviews: 3100,
    featured: true,
    accreditation: ['JCI', 'NABH'],
    rank: '#1 in Bangalore',
    specialties: ['Cardiac Surgery', 'Oncology', 'Fertility / IVF', 'Neurosurgery'],
    stat1: { val: '₹1.9L', label: 'Heart Surgery' },
    stat2: { val: '30+', label: 'Specialties' },
    stat3: { val: '120+', label: 'Countries Served' },
    stat4: { val: 'Save 85%', label: 'vs. USA Costs' },
    abbr: 'NH',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    slug: 'kims-hyderabad',
    name: 'KIMS Hospital',
    city: 'Hyderabad',
    location: 'Minister Road, Secunderabad, Telangana',
    est: 2004,
    beds: 1000,
    rating: 4.7,
    reviews: 1540,
    featured: false,
    accreditation: ['NABH', 'ISO 9001'],
    rank: '#1 in Hyderabad',
    specialties: ['Orthopedics', 'Neurosurgery', 'Cardiac Surgery', 'Dental'],
    stat1: { val: '₹1.8L', label: 'Spine Surgery' },
    stat2: { val: '40', label: 'Specialties' },
    stat3: { val: '60+', label: 'Countries Served' },
    stat4: { val: 'Save 68%', label: 'vs. UK Costs' },
    abbr: 'KM',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    slug: 'medanta-gurgaon',
    name: 'Medanta – The Medicity',
    city: 'Gurgaon',
    location: 'Sector 38, Gurugram, Haryana',
    est: 2009,
    beds: 1250,
    rating: 4.8,
    reviews: 2690,
    featured: false,
    accreditation: ['JCI', 'NABH', 'NABL'],
    rank: '#1 in Gurgaon',
    specialties: ['Cardiac Surgery', 'Oncology', 'Neurosurgery', 'Robotic Surgery'],
    stat1: { val: '₹3.8L', label: 'Bypass Surgery' },
    stat2: { val: '45', label: 'Specialties' },
    stat3: { val: '130+', label: 'Countries Served' },
    stat4: { val: 'Save 78%', label: 'vs. USA Costs' },
    abbr: 'MD',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    slug: 'wockhardt-mumbai',
    name: 'Wockhardt Hospital',
    city: 'Mumbai',
    location: 'South Mumbai, Maharashtra',
    est: 1989,
    beds: 350,
    rating: 4.6,
    reviews: 980,
    featured: false,
    accreditation: ['JCI', 'NABH'],
    rank: '#2 in Mumbai',
    specialties: ['Cardiac Surgery', 'Orthopedics', 'Cosmetic Surgery'],
    stat1: { val: '₹3.1L', label: 'Angioplasty' },
    stat2: { val: '25', label: 'Specialties' },
    stat3: { val: '70+', label: 'Countries Served' },
    stat4: { val: 'Save 65%', label: 'vs. USA Costs' },
    abbr: 'WK',
    image: 'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&w=600&q=80',
  },
];

export const CITIES = ['Chennai', 'Delhi', 'Gurgaon', 'Mumbai', 'Bangalore', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur'];
export const SPECIALTIES = ['Cardiac Surgery', 'Oncology', 'Orthopedics', 'Fertility / IVF', 'Neurosurgery', 'Cosmetic Surgery', 'Dental', 'Robotic Surgery', 'Spine Surgery', 'Bone Marrow Transplant'];
export const ACCREDITATIONS = ['JCI', 'NABH', 'NABL', 'ISO 9001'];
export const COST_RANGES = ['Under ₹1L', '₹1L – ₹3L', '₹3L – ₹8L', 'Above ₹8L'];
export const RATINGS = ['4.5 & above', '4.0 & above', '3.5 & above'];

export const cityCount: Record<string, number> = { Chennai: 8, Delhi: 14, Gurgaon: 9, Mumbai: 11, Bangalore: 12, Hyderabad: 7, Pune: 5, Kolkata: 4, Ahmedabad: 3, Jaipur: 3 };
export const specCount: Record<string, number> = { 'Cardiac Surgery': 42, Oncology: 35, Orthopedics: 50, 'Fertility / IVF': 28, Neurosurgery: 22, 'Cosmetic Surgery': 31, Dental: 19, 'Robotic Surgery': 18, 'Spine Surgery': 24, 'Bone Marrow Transplant': 12 };
export const accrCount: Record<string, number> = { JCI: 67, NABH: 88, NABL: 42, 'ISO 9001': 54 };
export const costCount: Record<string, number> = { 'Under ₹1L': 18, '₹1L – ₹3L': 45, '₹3L – ₹8L': 31, 'Above ₹8L': 26 };
export const ratingCount: Record<string, number> = { '4.5 & above': 48, '4.0 & above': 72, '3.5 & above': 89 };
