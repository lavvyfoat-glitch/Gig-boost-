import { Bundle, Platform, ReferralStats, Task, TaskType, WorkerProfile, WithdrawalRequest, VerificationRequest } from "./types";

export const MOCK_TASKS: Task[] = [
  {
    id: 'tsk_001',
    platform: Platform.INSTAGRAM,
    type: TaskType.LIKE_COMMENT_SHARE,
    reward: 15,
    description: 'Like, Comment & Share latest post by @JoburgEats',
    targetUrl: 'https://instagram.com',
    timeEstimate: '60s',
    status: 'available',
    bundleId: 'bnd_001'
  },
  {
    id: 'tsk_002',
    platform: Platform.TIKTOK,
    type: TaskType.LIKE_COMMENT,
    reward: 10,
    description: 'Like & Comment "Fire emoji" on dance challenge',
    targetUrl: 'https://tiktok.com',
    timeEstimate: '45s',
    status: 'available',
    bundleId: 'bnd_002'
  },
  {
    id: 'tsk_003',
    platform: Platform.FACEBOOK,
    type: TaskType.LIKE,
    reward: 5,
    description: 'Like post by @LocalThreadsSA',
    targetUrl: 'https://facebook.com',
    timeEstimate: '10s',
    status: 'available',
    bundleId: 'bnd_003'
  },
  {
    id: 'tsk_004',
    platform: Platform.YOUTUBE,
    type: TaskType.WATCH_LIKE_COMMENT,
    reward: 15,
    description: 'Watch 2 mins, Like & Comment on "Cape Town Vlog"',
    targetUrl: 'https://youtube.com',
    timeEstimate: '120s',
    status: 'available',
    bundleId: 'bnd_004'
  },
  {
    id: 'tsk_005',
    platform: Platform.INSTAGRAM,
    type: TaskType.FOLLOW,
    reward: 25,
    description: 'Follow @PremiumBrandZA',
    targetUrl: 'https://instagram.com',
    timeEstimate: '10s',
    status: 'available',
    bundleId: 'bnd_005'
  },
];

export const MOCK_BUNDLES: Bundle[] = [
  {
    id: 'bnd_001',
    name: 'Launch Party Boost',
    platform: Platform.INSTAGRAM,
    targetUrl: 'https://instagram.com/p/xyz123',
    totalEngagement: 5000,
    completedEngagement: 3420,
    cost: 12.50,
    status: 'active',
    interactionType: TaskType.LIKE,
  },
  {
    id: 'bnd_002',
    name: 'New Single Hype',
    platform: Platform.TIKTOK,
    targetUrl: 'https://tiktok.com/@singer/video/123',
    totalEngagement: 2500,
    completedEngagement: 120,
    cost: 25.00,
    status: 'active',
    interactionType: TaskType.LIKE_COMMENT,
  },
];

export const MOCK_WORKER_REFERRALS: ReferralStats = {
  code: 'THABO_99',
  link: 'https://gigboost.co.za/r/THABO_99',
  totalInvited: 12,
  activeReferrals: 3,
  totalEarned: 150,
  pendingBonus: 50,
};

export const MOCK_CREATOR_REFERRALS: ReferralStats = {
  code: 'STUDIO_X',
  link: 'https://gigboost.co.za/r/STUDIO_X',
  totalInvited: 5,
  activeReferrals: 1,
  totalEarned: 450,
  pendingBonus: 0,
};

export const MOCK_WORKER_PROFILE: WorkerProfile = {
  id: 'w_001',
  depositStatus: 'unpaid',
  daysActive: 0,
  tasksCompletedCount: 0,
  isPremium: false,
};

export const MOCK_WITHDRAWALS: WithdrawalRequest[] = [
  { 
    id: 'w_001', 
    userId: 'u_005', 
    userName: 'Thabo M', 
    amount: 150, 
    method: 'voucher', 
    details: '082 123 4567', 
    status: 'pending', 
    date: '2025-06-21' 
  }
];

export const MOCK_VERIFICATIONS: VerificationRequest[] = [
  { 
    id: 'v_001', 
    userId: 'u_012', 
    userName: 'New Worker User', 
    idNumber: '950101 5000 087', 
    status: 'pending' 
  },
];