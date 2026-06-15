export interface SchoolEvent {
  id: string;
  title: string;
  titleGu: string;
  description: string;
  descriptionGu: string;
  startDate: string; // ISO date
  endDate?: string;
  location: string;
  locationGu: string;
  category: 'Academic' | 'Holiday' | 'Sports' | 'Cultural' | 'Celebration';
  categoryGu: string;
}
