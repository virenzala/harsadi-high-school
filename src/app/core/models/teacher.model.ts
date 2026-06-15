export interface Teacher {
  id: string;
  name: string;
  nameGu: string;
  qualification: string;
  qualificationGu: string;
  department: 'Languages' | 'Science & Mathematics' | 'Social Sciences' | 'Physical Education' | 'Administration';
  departmentGu: string;
  designation: string;
  designationGu: string;
  experienceYears: number;
  phone: string;
  email: string;
  image?: string;
  joinDate: string;
  status: 'Active' | 'Inactive';
}
