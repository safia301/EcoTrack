export type User = {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'support' | 'admin';
  avatarUrl?: string;
  password?: string;
};

export type Complaint = {
  id: string;
  customerId: string;
  title: string;
  description: string;
  submittedAt: string; // ISO string
  status: 'Pending' | 'In Progress' | 'Resolved';
  assignedTo?: string; // support user ID
  resolution?: string;
};
