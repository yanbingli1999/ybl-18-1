import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Cat, Room, ServiceType, TypingResult, DailyStats, ComplaintMethod } from '@/types';
import { PERSONALITY_CONFIG, SERVICE_CONFIG } from '@/types';
import { createInitialRooms, generateDailyCats, PHRASES, ROOM_TYPES } from '@/data/mockData';

interface GameState {
  day: number;
  reputation: number;
  coins: number;
  waitingCats: Cat[];
  checkedInCats: Cat[];
  rooms: Room[];
  dailyStats: DailyStats;

  selectedCatForCheckIn: Cat | null;
  activeService: { catId: string; serviceType: ServiceType } | null;
  activeComplaintCatId: string | null;
  showSettlement: boolean;

  startNewDay: () => void;
  checkInCat: (catId: string, roomId: string) => void;
  startService: (catId: string, serviceType: ServiceType) => void;
  completeService: (catId: string, serviceType: ServiceType, result: TypingResult) => void;
  triggerComplaint: (catId: string, reason: string) => void;
  resolveComplaint: (catId: string, method: ComplaintMethod) => void;
  tickStateDecay: () => void;
  endDay: () => void;
  setSelectedCatForCheckIn: (cat: Cat | null) => void;
  setActiveService: (service: { catId: string; serviceType: ServiceType } | null) => void;
  setActiveComplaintCatId: (id: string | null) => void;
  closeSettlement: () => void;
  resetGame: () => void;
  getRandomPhrase: (serviceType: ServiceType) => typeof PHRASES.feed[number];
  clearTempState: () => void;
}

const createInitialStats = (): DailyStats => ({
  servicesCompleted: 0,
  totalWpm: 0,
  totalAccuracy: 0,
  coinsEarned: 0,
  reputationChange: 0,
  catsCheckedIn: 0,
  catsCheckedOut: 0,
  complaintsHandled: 0,
});

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

const getInitialState = () => ({
  day: 1,
  reputation: 50,
  coins: 200,
  waitingCats: generateDailyCats(4),
  checkedInCats: [] as Cat[],
  rooms: createInitialRooms(),
  dailyStats: createInitialStats(),
  selectedCatForCheckIn: null as Cat | null,
  activeService: null as { catId: string; serviceType: ServiceType } | null,
  activeComplaintCatId: null as string | null,
  showSettlement: false,
});

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...getInitialState(),

      clearTempState: () => set({
        selectedCatForCheckIn: null,
        activeService: null,
        activeComplaintCatId: null,
      }),

      startNewDay: () => {
        const state = get();
        const newDay = state.day + 1;
        const catCount = 3 + Math.min(3, Math.floor(newDay / 2));
        set({
          day: newDay,
          waitingCats: generateDailyCats(catCount),
          dailyStats: createInitialStats(),
          showSettlement: false,
        });
      },

      checkInCat: (catId: string, roomId: string) => {
        const state = get();
        const cat = state.waitingCats.find(c => c.id === catId);
        const room = state.rooms.find(r => r.id === roomId);
        if (!cat || !room || room.catId) return;

        const roomType = ROOM_TYPES.find(rt => rt.id === room.roomTypeId)!;
        const isPreferred = cat.preference === room.roomTypeId;
        const repBonus = isPreferred ? 3 : 0;
        const coinsEarned = roomType.basePrice;
        const happyBonus = isPreferred ? 15 : 0;

        set({
          waitingCats: state.waitingCats.filter(c => c.id !== catId),
          checkedInCats: [...state.checkedInCats, { ...cat, happiness: clamp(cat.happiness + happyBonus, 0, 100) }],
          rooms: state.rooms.map(r => r.id === roomId ? { ...r, catId } : r),
          reputation: clamp(state.reputation + repBonus, 0, 100),
          coins: state.coins + coinsEarned,
          dailyStats: {
            ...state.dailyStats,
            catsCheckedIn: state.dailyStats.catsCheckedIn + 1,
            coinsEarned: state.dailyStats.coinsEarned + coinsEarned,
            reputationChange: state.dailyStats.reputationChange + repBonus,
          },
          selectedCatForCheckIn: null,
        });
      },

      startService: (catId: string, serviceType: ServiceType) => {
        set({ activeService: { catId, serviceType } });
      },

      completeService: (catId: string, serviceType: ServiceType, result: TypingResult) => {
        const state = get();
        const targetKey = SERVICE_CONFIG[serviceType].targetKey;

        set({
          checkedInCats: state.checkedInCats.map(cat => {
            if (cat.id !== catId) return cat;
            return {
              ...cat,
              [targetKey]: clamp(cat[targetKey] + result.recovery, 0, 100),
            } as Cat;
          }),
          dailyStats: {
            ...state.dailyStats,
            servicesCompleted: state.dailyStats.servicesCompleted + 1,
            totalWpm: state.dailyStats.totalWpm + result.wpm,
            totalAccuracy: state.dailyStats.totalAccuracy + result.accuracy,
          },
          activeService: null,
        });
      },

      triggerComplaint: (catId: string, reason: string) => {
        set(state => ({
          checkedInCats: state.checkedInCats.map(cat =>
            cat.id === catId ? { ...cat, hasComplaint: true, complaintReason: reason } : cat
          ),
          activeComplaintCatId: catId,
        }));
      },

      resolveComplaint: (catId: string, method: ComplaintMethod) => {
        const state = get();
        let repDelta = 0;
        let coinDelta = 0;
        let happyDelta = 0;

        switch (method) {
          case 'apologize':
            coinDelta = -30;
            repDelta = -2;
            happyDelta = 20;
            break;
          case 'treat':
            coinDelta = -50;
            repDelta = 1;
            happyDelta = 35;
            break;
          case 'ignore':
            repDelta = -10;
            happyDelta = -10;
            break;
        }

        set({
          coins: clamp(state.coins + coinDelta, 0, 99999),
          reputation: clamp(state.reputation + repDelta, 0, 100),
          checkedInCats: state.checkedInCats.map(cat =>
            cat.id === catId
              ? { ...cat, hasComplaint: false, complaintReason: undefined, happiness: clamp(cat.happiness + happyDelta, 0, 100) }
              : cat
          ),
          dailyStats: {
            ...state.dailyStats,
            complaintsHandled: state.dailyStats.complaintsHandled + 1,
            reputationChange: state.dailyStats.reputationChange + repDelta,
            coinsEarned: state.dailyStats.coinsEarned + coinDelta,
          },
          activeComplaintCatId: null,
        });
      },

      tickStateDecay: () => {
        const state = get();
        let complaintsToTrigger: { catId: string; reason: string }[] = [];

        const updatedCats = state.checkedInCats.map(cat => {
          const decay = PERSONALITY_CONFIG[cat.personality].decayMultiplier;
          const newHunger = clamp(cat.hunger - (2 * decay.hunger), 0, 100);
          const newCleanliness = clamp(cat.cleanliness - (1.5 * decay.cleanliness), 0, 100);
          const newHappiness = clamp(cat.happiness - (1 * decay.happiness), 0, 100);

          if (!cat.hasComplaint && state.activeComplaintCatId !== cat.id) {
            if (newHunger < 15) {
              complaintsToTrigger.push({ catId: cat.id, reason: '肚子太饿了！喵～' });
            } else if (newCleanliness < 15) {
              complaintsToTrigger.push({ catId: cat.id, reason: '环境脏兮兮的，喵！' });
            } else if (newHappiness < 15) {
              complaintsToTrigger.push({ catId: cat.id, reason: '好无聊，没人陪我玩！喵～' });
            }
          }

          return {
            ...cat,
            hunger: newHunger,
            cleanliness: newCleanliness,
            happiness: newHappiness,
          };
        });

        set({ checkedInCats: updatedCats });

        if (complaintsToTrigger.length > 0 && !state.activeComplaintCatId) {
          const { catId, reason } = complaintsToTrigger[0];
          get().triggerComplaint(catId, reason);
        }
      },

      endDay: () => {
        const state = get();
        const checkoutRepBonus = state.checkedInCats.reduce((sum, cat) => {
          const avg = (cat.hunger + cat.cleanliness + cat.happiness) / 3;
          return sum + (avg > 60 ? Math.floor((avg - 60) / 10) : -2);
        }, 0);

        const checkoutCoins = state.checkedInCats.reduce((sum, cat) => {
          const room = state.rooms.find(r => r.catId === cat.id);
          if (!room) return sum;
          const roomType = ROOM_TYPES.find(rt => rt.id === room.roomTypeId)!;
          return sum + Math.floor(roomType.basePrice * 0.5);
        }, 0);

        set({
          reputation: clamp(state.reputation + checkoutRepBonus, 0, 100),
          coins: state.coins + checkoutCoins,
          rooms: state.rooms.map(r => ({ ...r, catId: null })),
          checkedInCats: [],
          dailyStats: {
            ...state.dailyStats,
            catsCheckedOut: state.checkedInCats.length,
            reputationChange: state.dailyStats.reputationChange + checkoutRepBonus,
            coinsEarned: state.dailyStats.coinsEarned + checkoutCoins,
          },
          showSettlement: true,
        });
      },

      setSelectedCatForCheckIn: (cat) => set({ selectedCatForCheckIn: cat }),
      setActiveService: (service) => set({ activeService: service }),
      setActiveComplaintCatId: (id) => set({ activeComplaintCatId: id }),
      closeSettlement: () => set({ showSettlement: false }),

      resetGame: () => set(getInitialState()),

      getRandomPhrase: (serviceType) => {
        const list = PHRASES[serviceType];
        return list[Math.floor(Math.random() * list.length)];
      },
    }),
    {
      name: 'cat-hotel-storage',
      partialize: (state) => ({
        day: state.day,
        reputation: state.reputation,
        coins: state.coins,
        waitingCats: state.waitingCats,
        checkedInCats: state.checkedInCats,
        rooms: state.rooms,
        dailyStats: state.dailyStats,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          setTimeout(() => {
            state.clearTempState();
          }, 0);
        }
      },
    }
  )
);
