export interface AdmissionRequest {
  id: string;
  studentName: string;
  studentNameGu: string;
  className: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  parentName: string;
  parentNameGu: string;
  phone: string;
  email?: string;
  address: string;
  addressGu: string;
  previousSchool?: string;
  previousSchoolGu?: string;
  percentage?: number;
  documentsUploaded: string[]; // e.g. ["Marksheet", "Leaving Certificate"]
  submittedDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  notes?: string;
}
