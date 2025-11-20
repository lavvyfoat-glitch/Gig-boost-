export type UserRole = 'worker' | 'creator' | 'admin';

export enum Platform {
  INSTAGRAM = 'Instagram',
  TIKTOK = 'TikTok',
  YOUTUBE = 'YouTube',
  FACEBOOK = 'Facebook',
  TWITTER = 'Twitter',
}

export enum TaskType {
  LIKE = 'Like',
  COMMENT = 'Comment',
  WATCH = 'Watch',
  FOLLOW = 'Follow',
  LIKE_COMMENT = 'Like & Comment',
  LIKE_COMMENT_SHARE = 'Like, Comment & Share',
  WATCH_LIKE_COMMENT = 'Watch (2m), Like & Comment',
}

export interface Task {
  id: string;
  platform: Platform;
  type: TaskType;
  reward: number;
  description: string;
  targetUrl: string;
  timeEstimate: string;
  status: 'available' | 'pending_review' | 'completed' | 'rejected';
  bundleId?: string;
}

export interface Bundle {
  id: string;
  name: string;
  platform: Platform;
  targetUrl: string;
  totalEngagement: number;
  completedEngagement: number;
  cost: number;
  status: 'active' | 'paused' | 'completed';
  interactionType: TaskType;
}

export interface Wallet {
  balance: number;
  pending: number;
  history: {
    id: string;
    amount: number;
    date: string;
    description: string;
    type: 'credit' | 'debit';
  }[];
}

export interface WorkerProfile {
  id: string;
  depositStatus: 'unpaid' | 'pending' | 'paid' | 'refunded';
  daysActive: number;
  tasksCompletedCount: number;
  isPremium: boolean;
}

export interface UserProfile {
  id: string;
  phoneNumber: string;
  role: UserRole;
  name?: string;
  idNumber?: string;
  socialHandles?: {
    instagram?: string;
    tiktok?: string;
    twitter?: string;
    facebook?: string;
    youtube?: string;
  };
  isVerified: boolean;
}

export interface ReferralStats {
  code: string;
  link: string;
  totalInvited: number;
  activeReferrals: number;
  totalEarned: number;
  pendingBonus?: number;
}

export interface WithdrawalRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  method: 'voucher' | 'bank';
  details: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}

export interface VerificationRequest {
  id: string;
  userId: string;
  userName: string;
  idNumber: string;
  status: 'pending' | 'verified' | 'rejected';
  docUrl?: string;
}

export interface DepositRequest {
  id: string;
  userId: string;
  userName: string;
  role: UserRole;
  amount: number;
  method: 'cardless_cash_send' | 'eft';
  reference: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
  type: 'security_deposit' | 'wallet_topup' | 'premium_upgrade';
}