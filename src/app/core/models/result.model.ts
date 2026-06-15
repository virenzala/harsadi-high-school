export interface SubjectMarks {
  subjectName: string;
  subjectNameGu: string;
  maxMarks: number;
  obtainedMarks: number;
}

export interface StudentResult {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  className: string;
  examName: 'First Terminal' | 'Second Terminal' | 'Annual Board' | 'Weekly Test';
  examNameGu: string;
  academicYear: string; // e.g. "2025-26"
  subjects: SubjectMarks[];
  totalMarks: number;
  obtainedTotal: number;
  percentage: number;
  grade: string;
  resultStatus: 'Pass' | 'Fail';
  publishedDate: string;
}
