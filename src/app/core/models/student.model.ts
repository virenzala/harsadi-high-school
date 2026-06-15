export interface Student {
  id: string;
  name: string;
  nameGu: string;
  rollNumber: string;
  className: string; // e.g. "9", "10", "11-Science", "12-General"
  section: string;   // e.g. "A", "B"
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  parentName: string;
  parentNameGu: string;
  phone: string;
  email?: string;
  address: string;
  addressGu: string;
  admissionDate: string;
  status: 'Active' | 'Inactive';
}
