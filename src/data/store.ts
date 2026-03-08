// Content Management Store
import { nanoid } from 'nanoid';

// Types
export interface Plan {
  id: string;
  name: string;
  price: string;
  duration: string;
  concurrents: string;
  time: string;
  vip?: string;
  featured?: boolean;
  ultimate?: boolean;
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  message: string;
  type: 'user' | 'admin' | 'system';
  timestamp: number;
  read: boolean;
}

export interface SiteContent {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  stats: {
    l4Power: string;
    l4Label: string;
    l7Power: string;
    l7Label: string;
    uptime: string;
    uptimeLabel: string;
    latency: string;
    latencyLabel: string;
  };
  about: {
    title: string;
    description: string;
    description2: string;
    cta: string;
  };
}

export interface AdminSettings {
  telegramBotToken: string;
  telegramChatId: string;
  notifications: boolean;
  autoReply: boolean;
}

// Default Content
export const defaultContent: SiteContent = {
  hero: {
    badge: "System Online - Top #1 Market Services",
    title: "KILLBYTE",
    subtitle: "Solution",
    description: "The most powerful DDoS testing platform. L7 pushes 72 Million requests per second. L4 delivers 630 Gbps with always uptime. Best on the market.",
    ctaPrimary: "View Plans",
    ctaSecondary: "Power Proof"
  },
  stats: {
    l4Power: "630",
    l4Label: "Gbps L4",
    l7Power: "72M",
    l7Label: "Rq/s L7",
    uptime: "99.9",
    uptimeLabel: "Uptime",
    latency: "0",
    latencyLabel: "ms Latency"
  },
  about: {
    title: "We Are KillByte",
    description: "KillByte Solution is the best DDoS powerful L7 and L4 platform on the market. Our L7 can push 72 Million requests per second and L4 delivers 630 Gbps with always uptime.",
    description2: "Our state-of-the-art infrastructure allows us to execute precision strikes with unmatched reliability. Whether you need L7 or L4 services, KillByte offers the strength and expertise to get the job done effectively.",
    cta: "Trust KillByte to deliver the power and precision you need to take control."
  }
};

// Default Plans
export const defaultPlans: Plan[] = [
  { id: 'starter', name: 'Starter Surge', price: '$30', duration: '7 Days', concurrents: '1 Concurrent', time: '60 Seconds' },
  { id: 'edge', name: 'Edge Strike', price: '$65', duration: '30 Days', concurrents: '1 Concurrent', time: '120 Seconds' },
  { id: 'dual', name: 'Dual Surge', price: '$85', duration: '30 Days', concurrents: '2 Concurrents', time: '120 Seconds' },
  { id: 'phantom', name: 'Phantom Force', price: '$160', duration: '30 Days', concurrents: '3 Concurrents', time: '200 Seconds', vip: 'VIP' },
  { id: 'shadow', name: 'Shadow Blade', price: '$280', duration: '30 Days', concurrents: '4 Concurrents', time: '250 Seconds', vip: 'VIP' },
  { id: 'dominion', name: 'Dominion Control', price: '$380', duration: '30 Days', concurrents: '4 Concurrents', time: '250 Seconds', vip: 'VIP + Limited' },
  { id: 'infinity', name: 'Infinity Override', price: '$750', duration: 'Lifetime', concurrents: '6 Concurrents', time: '1200 Seconds', vip: 'VIP', featured: true },
  { id: 'reseller', name: 'Dark Market License', price: '$1300', duration: 'Reseller', concurrents: '10 Concurrents', time: '1000 Seconds', vip: 'No Limits', ultimate: true }
];

// Default Daily Plans
export const defaultDailyPlans: Plan[] = [
  { id: 'burst', name: 'Burst Entry', price: '$15', duration: '1 Day', concurrents: '1 Concurrent', time: '120 Seconds' },
  { id: 'daggers', name: 'Dual Daggers', price: '$22', duration: '1 Day', concurrents: '2 Concurrents', time: '120 Seconds' },
  { id: 'crimson', name: 'Crimson Reaper', price: '$40', duration: '1 Day', concurrents: '2 Concurrents', time: '250 Seconds', vip: 'VIP' },
  { id: 'overlord', name: 'Overlord Strike', price: '$160', duration: '1 Day', concurrents: '2 Concurrents', time: '250 Seconds', vip: 'VIP + Limited' }
];

// Default Elite Plans
export const defaultElitePlans: Plan[] = [
  { id: 'enterprise', name: 'Enterprise Reactor', price: '$1200', duration: '/ Month', concurrents: '35M+ Rq/s L7', time: '150+ Gbps L4', vip: 'Full-Scale Domination', ultimate: true },
  { id: 'hellstorm', name: 'Hellstorm Protocol', price: '$1450', duration: '/ Month', concurrents: '45M+ Rq/s L7', time: '200+ Gbps L4', vip: 'Final Evolution', featured: true }
];

// Storage Keys
const STORAGE_KEYS = {
  content: 'killbyte_content',
  plans: 'killbyte_plans',
  dailyPlans: 'killbyte_daily_plans',
  elitePlans: 'killbyte_elite_plans',
  chat: 'killbyte_chat',
  settings: 'killbyte_settings',
  adminSession: 'killbyte_admin_session'
};

// Content Store
export const contentStore = {
  get(): SiteContent {
    const stored = localStorage.getItem(STORAGE_KEYS.content);
    return stored ? JSON.parse(stored) : defaultContent;
  },
  
  set(content: SiteContent): void {
    localStorage.setItem(STORAGE_KEYS.content, JSON.stringify(content));
  },
  
  reset(): void {
    localStorage.setItem(STORAGE_KEYS.content, JSON.stringify(defaultContent));
  }
};

// Plans Store
export const plansStore = {
  get(): Plan[] {
    const stored = localStorage.getItem(STORAGE_KEYS.plans);
    return stored ? JSON.parse(stored) : defaultPlans;
  },
  
  set(plans: Plan[]): void {
    localStorage.setItem(STORAGE_KEYS.plans, JSON.stringify(plans));
  },
  
  add(plan: Omit<Plan, 'id'>): Plan {
    const plans = this.get();
    const newPlan = { ...plan, id: nanoid() };
    plans.push(newPlan);
    this.set(plans);
    return newPlan;
  },
  
  update(id: string, updates: Partial<Plan>): void {
    const plans = this.get();
    const index = plans.findIndex(p => p.id === id);
    if (index !== -1) {
      plans[index] = { ...plans[index], ...updates };
      this.set(plans);
    }
  },
  
  delete(id: string): void {
    const plans = this.get().filter(p => p.id !== id);
    this.set(plans);
  },
  
  reset(): void {
    localStorage.setItem(STORAGE_KEYS.plans, JSON.stringify(defaultPlans));
  }
};

// Daily Plans Store
export const dailyPlansStore = {
  get(): Plan[] {
    const stored = localStorage.getItem(STORAGE_KEYS.dailyPlans);
    return stored ? JSON.parse(stored) : defaultDailyPlans;
  },
  
  set(plans: Plan[]): void {
    localStorage.setItem(STORAGE_KEYS.dailyPlans, JSON.stringify(plans));
  },
  
  reset(): void {
    localStorage.setItem(STORAGE_KEYS.dailyPlans, JSON.stringify(defaultDailyPlans));
  }
};

// Elite Plans Store
export const elitePlansStore = {
  get(): Plan[] {
    const stored = localStorage.getItem(STORAGE_KEYS.elitePlans);
    return stored ? JSON.parse(stored) : defaultElitePlans;
  },
  
  set(plans: Plan[]): void {
    localStorage.setItem(STORAGE_KEYS.elitePlans, JSON.stringify(plans));
  },
  
  reset(): void {
    localStorage.setItem(STORAGE_KEYS.elitePlans, JSON.stringify(defaultElitePlans));
  }
};

// Chat Store
export const chatStore = {
  get(): ChatMessage[] {
    const stored = localStorage.getItem(STORAGE_KEYS.chat);
    return stored ? JSON.parse(stored) : [];
  },
  
  set(messages: ChatMessage[]): void {
    localStorage.setItem(STORAGE_KEYS.chat, JSON.stringify(messages));
  },
  
  add(message: Omit<ChatMessage, 'id' | 'timestamp'>): ChatMessage {
    const messages = this.get();
    const newMessage: ChatMessage = {
      ...message,
      id: nanoid(),
      timestamp: Date.now()
    };
    messages.push(newMessage);
    // Keep only last 500 messages
    if (messages.length > 500) {
      messages.shift();
    }
    this.set(messages);
    return newMessage;
  },
  
  markAsRead(userId: string): void {
    const messages = this.get();
    messages.forEach(m => {
      if (m.userId === userId && m.type === 'user') {
        m.read = true;
      }
    });
    this.set(messages);
  },
  
  getUnreadCount(): number {
    return this.get().filter(m => m.type === 'user' && !m.read).length;
  },
  
  getHistory(userId: string): ChatMessage[] {
    return this.get().filter(m => m.userId === userId);
  },
  
  clear(): void {
    localStorage.removeItem(STORAGE_KEYS.chat);
  }
};

// Settings Store
export const settingsStore = {
  get(): AdminSettings {
    const stored = localStorage.getItem(STORAGE_KEYS.settings);
    return stored ? JSON.parse(stored) : {
      telegramBotToken: '',
      telegramChatId: '',
      notifications: true,
      autoReply: false
    };
  },
  
  set(settings: AdminSettings): void {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }
};

// Admin Auth
export const adminAuth = {
  login(password: string): boolean {
    if (password === 'usnexus1337') {
      localStorage.setItem(STORAGE_KEYS.adminSession, JSON.stringify({
        loggedIn: true,
        timestamp: Date.now()
      }));
      return true;
    }
    return false;
  },
  
  logout(): void {
    localStorage.removeItem(STORAGE_KEYS.adminSession);
  },
  
  isLoggedIn(): boolean {
    const session = localStorage.getItem(STORAGE_KEYS.adminSession);
    if (!session) return false;
    
    const { loggedIn, timestamp } = JSON.parse(session);
    // Session expires after 24 hours
    if (Date.now() - timestamp > 24 * 60 * 60 * 1000) {
      this.logout();
      return false;
    }
    return loggedIn;
  }
};

// Initialize default data
export function initializeStore(): void {
  if (!localStorage.getItem(STORAGE_KEYS.content)) {
    contentStore.set(defaultContent);
  }
  if (!localStorage.getItem(STORAGE_KEYS.plans)) {
    plansStore.set(defaultPlans);
  }
  if (!localStorage.getItem(STORAGE_KEYS.dailyPlans)) {
    dailyPlansStore.set(defaultDailyPlans);
  }
  if (!localStorage.getItem(STORAGE_KEYS.elitePlans)) {
    elitePlansStore.set(defaultElitePlans);
  }
}
