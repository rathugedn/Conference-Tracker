export type Page =
  | 'login'
  | 'register'
  | 'dashboard'
  | 'conferences'
  | 'add-conference'
  | 'conference-detail'
  | 'calendar'
  | 'notifications'
  | 'settings'
  | 'favourites';

export type Status = 'upcoming' | 'active' | 'completed';
export type Priority = 'high' | 'medium' | 'low';
export type NotifType = 'deadline' | 'acceptance' | 'info' | 'warning';

export interface Conference {
  id: string;
  name: string;
  acronym: string;
  website: string;
  organizer: string;
  country: string;
  city: string;
  venue: string;
  researchArea: string;
  startDate: string;
  endDate: string;
  abstractDeadline: string;
  fullPaperDeadline: string;
  acceptanceNotification: string;
  cameraReadyDeadline: string;
  registrationDeadline: string;
  status: Status;
  notes: string;
  priority: Priority;
  isFavorite?: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: NotifType;
  conferenceId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  token?: string;
  institution?: string;
  researchAreas?: string[];
}
