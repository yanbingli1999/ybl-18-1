export type ServiceType = 'feed' | 'clean' | 'play';

export type Personality = 'active' | 'cold' | 'clinging' | 'picky' | 'neat';

export type RoomTypeId = 'normal' | 'sunny' | 'luxury';

export interface Cat {
  id: string;
  name: string;
  avatar: string;
  personality: Personality;
  personalityLabel: string;
  preference: RoomTypeId;
  hunger: number;
  cleanliness: number;
  happiness: number;
  hasComplaint: boolean;
  complaintReason?: string;
}

export interface Room {
  id: string;
  roomTypeId: RoomTypeId;
  catId: string | null;
  roomNumber: number;
}

export interface RoomType {
  id: RoomTypeId;
  name: string;
  icon: string;
  basePrice: number;
  description: string;
}

export interface PhraseEntry {
  id: string;
  text: string;
  difficulty: 1 | 2 | 3;
  serviceType: ServiceType;
  theme: string;
}

export interface TypingResult {
  wpm: number;
  accuracy: number;
  quality: 1 | 2 | 3;
  recovery: number;
  timeSpentMs: number;
}

export interface DailyStats {
  servicesCompleted: number;
  totalWpm: number;
  totalAccuracy: number;
  coinsEarned: number;
  reputationChange: number;
  catsCheckedIn: number;
  catsCheckedOut: number;
  complaintsHandled: number;
}

export type ComplaintMethod = 'apologize' | 'treat' | 'ignore';

export const PERSONALITY_CONFIG: Record<Personality, { label: string; color: string; decayMultiplier: { hunger: number; cleanliness: number; happiness: number } }> = {
  active: { label: '活泼', color: 'orange', decayMultiplier: { hunger: 1.3, cleanliness: 1.2, happiness: 1.1 } },
  cold: { label: '高冷', color: 'sky', decayMultiplier: { hunger: 0.9, cleanliness: 0.9, happiness: 0.8 } },
  clinging: { label: '黏人', color: 'pink', decayMultiplier: { hunger: 1.0, cleanliness: 1.0, happiness: 1.4 } },
  picky: { label: '挑食', color: 'mint', decayMultiplier: { hunger: 1.5, cleanliness: 1.0, happiness: 1.0 } },
  neat: { label: '洁癖', color: 'mint', decayMultiplier: { hunger: 1.0, cleanliness: 1.6, happiness: 1.0 } },
};

export const SERVICE_CONFIG: Record<ServiceType, { label: string; icon: string; color: string; targetKey: keyof Pick<Cat, 'hunger' | 'cleanliness' | 'happiness'> }> = {
  feed: { label: '喂食', icon: '🥫', color: 'orange', targetKey: 'hunger' },
  clean: { label: '清洁', icon: '🧹', color: 'sky', targetKey: 'cleanliness' },
  play: { label: '陪玩', icon: '🎾', color: 'pink', targetKey: 'happiness' },
};
