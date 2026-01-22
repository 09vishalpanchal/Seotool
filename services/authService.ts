import { User, PlanType } from '../types';

const USERS_KEY = 'seo_nexus_users';
const CURRENT_USER_KEY = 'seo_nexus_current_user';

// Initialize with a default admin
const init = () => {
  let users: User[] = [];
  try {
    users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch (e) {
    users = [];
  }

  const adminEmail = 'vppanchl66@gmail.com';
  const adminPass = 'Vishal@0912';

  // Check if our specific admin exists
  const adminIndex = users.findIndex(u => u.isAdmin); // or check by ID 'admin-1'

  const adminUser: User = {
    id: 'admin-1',
    fullName: 'Super Admin',
    email: adminEmail,
    password: adminPass,
    isAdmin: true,
    subscription: { plan: 'yearly', isActive: true, startDate: new Date().toISOString() },
    usage: { auditCount: 0 }
  };

  if (adminIndex !== -1) {
    // Admin exists, update credentials to ensure they match the requirement
    users[adminIndex] = { ...users[adminIndex], ...adminUser };
  } else {
    // No admin found, add the default one
    users.push(adminUser);
  }

  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

init();

export const authService = {
  getUsers: (): User[] => {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  },

  register: async (fullName: string, email: string, password: string): Promise<User> => {
    const users = authService.getUsers();
    if (users.find(u => u.email === email)) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      fullName,
      email,
      password,
      isAdmin: false,
      subscription: { plan: 'free', isActive: true, startDate: new Date().toISOString() },
      usage: { auditCount: 0 }
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return newUser;
  },

  login: async (email: string, password: string): Promise<User> => {
    const users = authService.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid credentials');
    
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return user;
  },

  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getCurrentUser: (): User | null => {
    const stored = localStorage.getItem(CURRENT_USER_KEY);
    return stored ? JSON.parse(stored) : null;
  },

  updateSubscription: async (userId: string, plan: PlanType): Promise<User> => {
    const users = authService.getUsers();
    const index = users.findIndex(u => u.id === userId);
    if (index === -1) throw new Error('User not found');

    users[index].subscription = {
      plan,
      isActive: true,
      startDate: new Date().toISOString()
    };

    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    // Update session if it's the current user
    const currentUser = authService.getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(users[index]));
    }

    return users[index];
  },

  incrementAuditUsage: async (userId: string): Promise<User> => {
    const users = authService.getUsers();
    const index = users.findIndex(u => u.id === userId);
    if (index === -1) throw new Error('User not found');

    users[index].usage.auditCount += 1;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    const currentUser = authService.getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(users[index]));
    }
    return users[index];
  }
};