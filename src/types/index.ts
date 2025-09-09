export type Status = 'Submitted' | 'In Progress' | 'Completed';

export const Statuses: Status[] = ['Submitted', 'In Progress', 'Completed'];

export type ServiceRequest = {
  id: string;
  date: Date;
  type: string;
  location: string;
  reference: string;
  status: Status;
};
