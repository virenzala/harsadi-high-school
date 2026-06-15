export interface Notice {
  id: string;
  title: string;
  titleGu: string;
  content: string;
  contentGu: string;
  publishDate: string;
  category: 'General' | 'Examination' | 'Sports' | 'Admissions' | 'Holiday';
  categoryGu: string;
  targetAudience: 'All' | 'Students' | 'Teachers' | 'Parents';
  isImportant: boolean;
  attachmentUrl?: string; // PDF link
}
