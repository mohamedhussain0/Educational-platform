/**
 * Fake JSON local storage & mock initial data store for the Admin Dashboard
 */

export const initialData = {
  // Current user profile information
  currentUser: {
    id: 'usr_admin_01',
    name: 'Alex Morgan',
    role: 'Super Admin',
    email: 'alex.morgan@nexus.io',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    bio: 'Product Strategist & Lead System Administrator with 8+ years of enterprise SaaS experience.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    department: 'Engineering & Operations',
    joinedDate: 'Jan 15, 2023'
  },

  // Overview Statistics metrics
  stats: [
    {
      id: 'stat_users',
      title: 'Total Users',
      value: '24,582',
      change: '+14.2%',
      isPositive: true,
      timeframe: 'vs last month',
      icon: 'users',
      accentColor: 'blue'
    },
    {
      id: 'stat_revenue',
      title: 'Monthly Revenue',
      value: '$84,320',
      change: '+8.6%',
      isPositive: true,
      timeframe: 'vs last month',
      icon: 'dollar',
      accentColor: 'emerald'
    },
    {
      id: 'stat_orders',
      title: 'Active Subscriptions',
      value: '3,840',
      change: '-2.1%',
      isPositive: false,
      timeframe: 'vs last month',
      icon: 'shopping-bag',
      accentColor: 'purple'
    },
    {
      id: 'stat_conversion',
      title: 'Conversion Rate',
      value: '3.64%',
      change: '+1.8%',
      isPositive: true,
      timeframe: 'vs last month',
      icon: 'trending-up',
      accentColor: 'amber'
    }
  ],

  // Monthly Revenue & Growth chart data for Chart.js
  chartRevenueData: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    revenue: [42000, 48000, 51000, 56000, 62000, 59000, 68000, 74000, 71000, 79000, 81000, 84320],
    users: [1200, 1500, 1800, 2100, 2600, 2900, 3400, 3900, 4200, 4800, 5200, 5800]
  },

  // Category Distribution donut chart data
  chartCategoryData: {
    labels: ['Enterprise SaaS', 'Pro Subscription', 'Team Licenses', 'Custom Add-ons'],
    data: [45, 28, 17, 10],
    colors: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b']
  },

  // Recent activity logs
  recentActivities: [
    {
      id: 'act_1',
      user: 'Sarah Jenkins',
      email: 'sarah.j@company.com',
      action: 'Upgraded subscription to Enterprise Plan',
      timestamp: '12 minutes ago',
      status: 'completed',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
    },
    {
      id: 'act_2',
      user: 'David Chen',
      email: 'd.chen@devstudio.org',
      action: 'Created new team workspace "Apex Mobile"',
      timestamp: '45 minutes ago',
      status: 'completed',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    {
      id: 'act_3',
      user: 'Elena Rostova',
      email: 'elena@designhub.io',
      action: 'Failed API authentication attempt (3x)',
      timestamp: '2 hours ago',
      status: 'warning',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80'
    },
    {
      id: 'act_4',
      user: 'Marcus Vance',
      email: 'marcus.v@fintech.net',
      action: 'Requested account deletion',
      timestamp: '4 hours ago',
      status: 'pending',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
    },
    {
      id: 'act_5',
      user: 'Aisha Patel',
      email: 'aisha@cloudtech.co',
      action: 'Updated two-factor authentication security keys',
      timestamp: '5 hours ago',
      status: 'completed',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    }
  ],

  // System notifications dropdown list
  notifications: [
    {
      id: 'notif_1',
      title: 'Security Alert: New Login Location',
      message: 'Unrecognized login attempt detected from London, UK.',
      time: '10 min ago',
      unread: true,
      type: 'warning'
    },
    {
      id: 'notif_2',
      title: 'Database Backup Completed',
      message: 'Daily automated cloud backup successfully created (2.4 GB).',
      time: '1 hour ago',
      unread: true,
      type: 'info'
    },
    {
      id: 'notif_3',
      title: 'Monthly Goal Reached!',
      message: 'Revenue milestone of $80,000 exceeded for July.',
      time: '3 hours ago',
      unread: false,
      type: 'success'
    },
    {
      id: 'notif_4',
      title: 'New Support Ticket Assigned',
      message: 'Ticket #4092: "SSO Integration Query" requires review.',
      time: 'Yesterday',
      unread: false,
      type: 'info'
    }
  ],

  // 12 Realistic Users for the Users management page
  users: [
    {
      id: '1',
      name: 'Sarah Jenkins',
      email: 'sarah.jenkins@acme.corp',
      role: 'Admin',
      status: 'Active',
      joinedDate: 'Jan 12, 2024',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      location: 'New York, USA'
    },
    {
      id: '2',
      name: 'David Chen',
      email: 'david.chen@technova.io',
      role: 'Developer',
      status: 'Active',
      joinedDate: 'Feb 03, 2024',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      location: 'San Francisco, USA'
    },
    {
      id: '3',
      name: 'Elena Rostova',
      email: 'elena.rostova@designworks.com',
      role: 'Designer',
      status: 'Active',
      joinedDate: 'Mar 18, 2024',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
      location: 'Berlin, Germany'
    },
    {
      id: '4',
      name: 'Marcus Vance',
      email: 'marcus.vance@globalfin.org',
      role: 'Manager',
      status: 'Pending',
      joinedDate: 'Apr 02, 2024',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
      location: 'London, UK'
    },
    {
      id: '5',
      name: 'Aisha Patel',
      email: 'aisha.patel@horizon.net',
      role: 'User',
      status: 'Active',
      joinedDate: 'Apr 15, 2024',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      location: 'Toronto, Canada'
    },
    {
      id: '6',
      name: 'Liam O’Connor',
      email: 'liam.oconnor@emerald.ie',
      role: 'Developer',
      status: 'Inactive',
      joinedDate: 'May 10, 2024',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80',
      location: 'Dublin, Ireland'
    },
    {
      id: '7',
      name: 'Chloe Dubois',
      email: 'chloe.dubois@lumiere.fr',
      role: 'Designer',
      status: 'Active',
      joinedDate: 'May 22, 2024',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
      location: 'Paris, France'
    },
    {
      id: '8',
      name: 'Kenji Takahashi',
      email: 'kenji.takahashi@cyber.jp',
      role: 'Admin',
      status: 'Active',
      joinedDate: 'Jun 01, 2024',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80',
      location: 'Tokyo, Japan'
    },
    {
      id: '9',
      name: 'Sofia Al-Mansoor',
      email: 'sofia.mansoor@oasis.ae',
      role: 'Manager',
      status: 'Active',
      joinedDate: 'Jun 19, 2024',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&auto=format&fit=crop&q=80',
      location: 'Dubai, UAE'
    },
    {
      id: '10',
      name: 'Mateo Rossi',
      email: 'mateo.rossi@strada.it',
      role: 'User',
      status: 'Pending',
      joinedDate: 'Jul 04, 2024',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80',
      location: 'Milan, Italy'
    },
    {
      id: '11',
      name: 'Hannah Schmidt',
      email: 'hannah.schmidt@autobahn.de',
      role: 'Developer',
      status: 'Active',
      joinedDate: 'Jul 12, 2024',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&auto=format&fit=crop&q=80',
      location: 'Munich, Germany'
    },
    {
      id: '12',
      name: 'Carlos Mendez',
      email: 'carlos.mendez@sol.es',
      role: 'User',
      status: 'Inactive',
      joinedDate: 'Jul 20, 2024',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80',
      location: 'Madrid, Spain'
    }
  ],

  // System Settings state defaults
  settings: {
    theme: {
      mode: 'light', // 'light' | 'dark' | 'system'
      accentColor: 'blue', // 'blue' | 'purple' | 'emerald' | 'amber'
      compactDensity: false
    },
    notifications: {
      emailAlerts: true,
      pushNotifications: true,
      weeklySummary: true,
      securityAlerts: true
    },
    account: {
      language: 'English (US)',
      timezone: 'UTC-07:00 (Pacific Time)',
      twoFactorEnabled: true,
      sessionTimeout: '30 minutes'
    }
  }
};

// Helper state manager with localStorage sync
class DataStore {
  constructor() {
    const saved = localStorage.getItem('admin_dashboard_store');
    if (saved) {
      try {
        this.state = JSON.parse(saved);
      } catch (e) {
        this.state = initialData;
      }
    } else {
      this.state = initialData;
      this.save();
    }
  }

  save() {
    localStorage.setItem('admin_dashboard_store', JSON.stringify(this.state));
  }

  getUsers() {
    return this.state.users || [];
  }

  addUser(user) {
    const newUser = {
      id: Date.now().toString(),
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=3b82f6&color=fff`,
      ...user
    };
    this.state.users.unshift(newUser);
    this.save();
    return newUser;
  }

  updateUser(id, updatedFields) {
    const idx = this.state.users.findIndex(u => u.id === String(id));
    if (idx !== -1) {
      this.state.users[idx] = { ...this.state.users[idx], ...updatedFields };
      this.save();
      return this.state.users[idx];
    }
    return null;
  }

  deleteUser(id) {
    this.state.users = this.state.users.filter(u => u.id !== String(id));
    this.save();
  }

  getProfile() {
    return this.state.currentUser;
  }

  updateProfile(profileData) {
    this.state.currentUser = { ...this.state.currentUser, ...profileData };
    this.save();
    return this.state.currentUser;
  }

  getNotifications() {
    return this.state.notifications || [];
  }

  markNotificationRead(id) {
    const item = this.state.notifications.find(n => n.id === id);
    if (item) {
      item.unread = false;
      this.save();
    }
  }

  clearAllNotifications() {
    this.state.notifications = [];
    this.save();
  }

  getSettings() {
    return this.state.settings;
  }

  updateSettings(section, values) {
    if (this.state.settings[section]) {
      this.state.settings[section] = { ...this.state.settings[section], ...values };
      this.save();
    }
  }
}

export const store = new DataStore();
