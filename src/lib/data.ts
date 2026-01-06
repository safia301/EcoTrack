import type { User, Complaint } from './definitions';
import { PlaceHolderImages } from './placeholder-images';

const getAvatarUrl = (seed: number) => PlaceHolderImages.find(p => p.id === `avatar-${seed}`)?.imageUrl || '';

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', email: 'alice@example.com', role: 'customer', avatarUrl: getAvatarUrl(1), password: 'password' },
  { id: 'user-2', name: 'Bob Williams', email: 'bob@example.com', role: 'customer', avatarUrl: getAvatarUrl(2), password: 'password' },
  { id: 'user-3', name: 'Charlie Brown', email: 'charlie@support.ecotrack.com', role: 'support', avatarUrl: getAvatarUrl(3), password: 'password' },
  { id: 'user-4', name: 'Diana Miller', email: 'diana@support.ecotrack.com', role: 'support', avatarUrl: getAvatarUrl(4), password: 'password' },
  { id: 'user-5', name: 'Eve Davis', email: 'eve@admin.ecotrack.com', role: 'admin', avatarUrl: getAvatarUrl(5), password: 'password' },
];

// In-memory data store for simplicity
let inMemoryComplaints: Complaint[] = [
  {
    id: 'complaint-1',
    customerId: 'user-1',
    title: 'Solar panel not working',
    description: 'My new solar panel installation is not generating any power. The inverter shows an error light.',
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'In Progress',
    assignedTo: 'user-3',
    resolution: 'Technician scheduled for a visit on Friday.'
  },
  {
    id: 'complaint-2',
    customerId: 'user-2',
    title: 'Incorrect billing amount',
    description: 'I was overcharged on my last bill. The amount is double what it usually is.',
    submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Resolved',
    assignedTo: 'user-4',
    resolution: 'Billing error corrected. Credit applied to the account.'
  },
  {
    id: 'complaint-3',
    customerId: 'user-1',
    title: 'App login issue',
    description: 'I am unable to log in to the mobile app. It keeps saying "Invalid credentials" even though they are correct.',
    submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Pending',
  },
  {
    id: 'complaint-4',
    customerId: 'user-2',
    title: 'Question about recycling program',
    description: 'I have some old electronics I would like to recycle. Can you provide information on the process?',
    submittedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    status: 'Pending',
    assignedTo: 'user-3',
  }
];

// Mock API functions to interact with the in-memory store

export const getComplaints = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return inMemoryComplaints.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
};

export const getComplaintById = async (id: string) => {
  await new Promise(resolve => setTimeout(resolve, 200));
  return inMemoryComplaints.find(c => c.id === id);
};

export const addComplaint = async (complaint: Omit<Complaint, 'id' | 'submittedAt' | 'status'> & { customerId: string }) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const newComplaint: Complaint = {
        ...complaint,
        id: `complaint-${Date.now()}`,
        submittedAt: new Date().toISOString(),
        status: 'Pending',
    };
    inMemoryComplaints.unshift(newComplaint);
    return newComplaint;
}

export const updateComplaint = async (id: string, update: Partial<Complaint>) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = inMemoryComplaints.findIndex(c => c.id === id);
    if (index !== -1) {
        inMemoryComplaints[index] = { ...inMemoryComplaints[index], ...update };
        return inMemoryComplaints[index];
    }
    return null;
}

export const getUsers = async (role?: 'customer' | 'support' | 'admin') => {
    await new Promise(resolve => setTimeout(resolve, 100));
    if (role) {
        return users.filter(u => u.role === role);
    }
    return users;
}

export const getUserById = async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return users.find(u => u.id === id);
}

export const getUserByEmail = async (email: string) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return users.find(u => u.email === email);
}

export const addUser = async (user: Omit<User, 'id'>) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    const newUser: User = {
        ...user,
        id: `user-${Date.now()}`,
        avatarUrl: getAvatarUrl(Math.floor(Math.random() * 5) + 1),
    };
    // users.push(newUser); // This is removed to prevent modifying the const
    return newUser;
};