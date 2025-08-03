export type Job = {
  id: string;
  title: string;
  company: string;
  type: 'Full-time' | 'Part-time' | 'Internship';
  term: string;
  description: string;
  email: string;
  active: boolean;
  applicantIds?: string[];
};

export type NetworkContact = {
  id: string;
  name: string;
  howYouKnow: string;
  avatarUrl: string;
  isFavorite: boolean;
  phone: string;
};

export type PendingInvitation = NetworkContact;
