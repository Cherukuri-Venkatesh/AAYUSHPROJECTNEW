// Import doctor images from assets
import doc1 from './patient/assets/doc1.png'
import doc2 from './patient/assets/doc2.png'
import doc3 from './patient/assets/doc3.png'
import doc4 from './patient/assets/doc4.png'
import doc5 from './patient/assets/doc5.png'
import doc6 from './patient/assets/doc6.png'

// Mock credentials for authentication
export const MOCK_CREDENTIALS = {
  admin: { email: 'admin@test.com', password: 'admin123' },
  doctor: { email: 'doctor@test.com', password: 'doctor123' },
  patient: { email: 'patient@test.com', password: 'patient123' }
};

// Mock doctors data with images
export const MOCK_DOCTORS = [
  {
    _id: 'doc1',
    name: 'Dr. Richard James',
    image: doc1,
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
    fees: 50,
    address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' },
    available: true
  },
  {
    _id: 'doc2',
    name: 'Dr. Emily Larson',
    image: doc2,
    speciality: 'Gynecologist',
    degree: 'MBBS',
    experience: '3 Years',
    about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
    fees: 60,
    address: { line1: '27th Cross, Richmond', line2: 'Circle, Ring Road, London' },
    available: true
  },
  {
    _id: 'doc3',
    name: 'Dr. Sarah Patel',
    image: doc3,
    speciality: 'Dermatologist',
    degree: 'MBBS',
    experience: '1 Years',
    about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
    fees: 30,
    address: { line1: '37th Cross, Richmond', line2: 'Circle, Ring Road, London' },
    available: true
  },
  {
    _id: 'doc4',
    name: 'Dr. Christopher Lee',
    image: doc4,
    speciality: 'Pediatricians',
    degree: 'MBBS',
    experience: '2 Years',
    about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
    fees: 40,
    address: { line1: '47th Cross, Richmond', line2: 'Circle, Ring Road, London' },
    available: true
  },
  {
    _id: 'doc5',
    name: 'Dr. Jennifer Garcia',
    image: doc5,
    speciality: 'Neurologist',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
    fees: 50,
    address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' },
    available: true
  },
  {
    _id: 'doc6',
    name: 'Dr. Andrew Williams',
    image: doc6,
    speciality: 'Neurologist',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
    fees: 50,
    address: { line1: '57th Cross, Richmond', line2: 'Circle, Ring Road, London' },
    available: true
  }
];

// Mock appointments data
export const MOCK_APPOINTMENTS = [
  {
    _id: 'apt1',
    docData: {
      _id: 'doc1',
      name: 'Dr. Richard James',
      speciality: 'General physician'
    },
    slotDate: new Date().toISOString(),
    slotTime: '10:00 AM',
    userData: { name: 'John Doe' },
    amount: 50,
    cancelled: false,
    isCompleted: false,
    payment: false
  },
  {
    _id: 'apt2',
    docData: {
      _id: 'doc2',
      name: 'Dr. Emily Larson',
      speciality: 'Gynecologist'
    },
    slotDate: new Date(Date.now() - 86400000).toISOString(),
    slotTime: '2:00 PM',
    userData: { name: 'Jane Smith' },
    amount: 60,
    cancelled: false,
    isCompleted: true,
    payment: true
  },
  {
    _id: 'apt3',
    docData: {
      _id: 'doc3',
      name: 'Dr. Sarah Patel',
      speciality: 'Dermatologist'
    },
    slotDate: new Date(Date.now() + 86400000).toISOString(),
    slotTime: '11:30 AM',
    userData: { name: 'Mike Johnson' },
    amount: 30,
    cancelled: false,
    isCompleted: false,
    payment: false
  }
];

// Mock user profile data
export const MOCK_USER_PROFILE = {
  name: 'Patient User',
  email: 'patient@test.com',
  phone: '+1 123 456 7890',
  address: { line1: '123 Main St', line2: 'New York, NY 10001' },
  gender: 'Male',
  dob: '1990-01-01'
};

// Mock doctor profile data
export const MOCK_DOCTOR_PROFILE = {
  _id: 'doc1',
  name: 'Dr. Richard James',
  email: 'doctor@test.com',
  speciality: 'General physician',
  degree: 'MBBS',
  experience: '4 Years',
  about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
  fees: 50,
  address: { line1: '17th Cross, Richmond', line2: 'Circle, Ring Road, London' },
  available: true
};

// Mock dashboard data for admin
export const MOCK_ADMIN_DASHBOARD = {
  doctors: MOCK_DOCTORS.length,
  appointments: MOCK_APPOINTMENTS.length,
  patients: 15,
  latestAppointments: MOCK_APPOINTMENTS
};

// Mock dashboard data for doctor
export const MOCK_DOCTOR_DASHBOARD = {
  earnings: 2500,
  appointments: 12,
  patients: 18,
  latestAppointments: MOCK_APPOINTMENTS
};
