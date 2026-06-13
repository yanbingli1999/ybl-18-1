import type { Cat, Room, RoomType, PhraseEntry, Personality, RoomTypeId } from '@/types';
import { PERSONALITY_CONFIG } from '@/types';

export const CAT_NAMES = ['小橘', '咪咪', '花花', '雪球', '黑炭', '奶糖', '布丁', '芝麻', '团子', '豆豆', '毛毛', '肉肉', '饺子', '汤圆', '麻薯', '年糕'];
export const CAT_AVATARS = ['🐱', '😺', '😸', '😻', '🙀', '😼', '😽', '🐈', '🐈‍⬛'];
export const PERSONALITIES: Personality[] = ['active', 'cold', 'clinging', 'picky', 'neat'];
export const ROOM_PREFERENCES: RoomTypeId[] = ['normal', 'sunny', 'luxury'];

export const ROOM_TYPES: RoomType[] = [
  { id: 'normal', name: '普通房', icon: '🛏️', basePrice: 50, description: '温馨舒适的基础房间' },
  { id: 'sunny', name: '阳光房', icon: '☀️', basePrice: 80, description: '落地窗充足阳光，猫咪最爱' },
  { id: 'luxury', name: '豪华房', icon: '👑', basePrice: 150, description: '猫爬架+专属露台的顶级套房' },
];

export const PHRASES: Record<'feed' | 'clean' | 'play', PhraseEntry[]> = {
  feed: [
    { id: 'f1', text: '金枪鱼罐头', difficulty: 1, serviceType: 'feed', theme: '美食' },
    { id: 'f2', text: '新鲜三文鱼猫粮', difficulty: 2, serviceType: 'feed', theme: '美食' },
    { id: 'f3', text: '手工猫草鸡肉冻干', difficulty: 3, serviceType: 'feed', theme: '美食' },
    { id: 'f4', text: '鲜虾鱼籽拌饭', difficulty: 2, serviceType: 'feed', theme: '美食' },
    { id: 'f5', text: '羊奶布丁', difficulty: 1, serviceType: 'feed', theme: '美食' },
    { id: 'f6', text: '有机鸡胸肉蒸煮料理', difficulty: 3, serviceType: 'feed', theme: '美食' },
    { id: 'f7', text: '鹌鹑蛋黄营养粉', difficulty: 2, serviceType: 'feed', theme: '美食' },
    { id: 'f8', text: '牛肉南瓜泥主食罐', difficulty: 3, serviceType: 'feed', theme: '美食' },
  ],
  clean: [
    { id: 'c1', text: '梳理毛发', difficulty: 1, serviceType: 'clean', theme: '清洁' },
    { id: 'c2', text: '温水沐浴按摩', difficulty: 2, serviceType: 'clean', theme: '清洁' },
    { id: 'c3', text: '指甲修剪耳道清洁', difficulty: 3, serviceType: 'clean', theme: '清洁' },
    { id: 'c4', text: '更换猫砂盆', difficulty: 1, serviceType: 'clean', theme: '清洁' },
    { id: 'c5', text: '除菌除臭喷雾', difficulty: 2, serviceType: 'clean', theme: '清洁' },
    { id: 'c6', text: '擦眼屎清理鼻泪管', difficulty: 2, serviceType: 'clean', theme: '清洁' },
    { id: 'c7', text: '专业宠物美容护理套餐', difficulty: 3, serviceType: 'clean', theme: '清洁' },
    { id: 'c8', text: '刷牙口腔护理', difficulty: 2, serviceType: 'clean', theme: '清洁' },
  ],
  play: [
    { id: 'p1', text: '逗猫棒', difficulty: 1, serviceType: 'play', theme: '玩具' },
    { id: 'p2', text: '激光追逐游戏', difficulty: 2, serviceType: 'play', theme: '玩具' },
    { id: 'p3', text: '猫爬架探险捉迷藏', difficulty: 3, serviceType: 'play', theme: '玩具' },
    { id: 'p4', text: '毛线球', difficulty: 1, serviceType: 'play', theme: '玩具' },
    { id: 'p5', text: '羽毛逗趣互动', difficulty: 2, serviceType: 'play', theme: '玩具' },
    { id: 'p6', text: '智能自动逗猫机器人', difficulty: 3, serviceType: 'play', theme: '玩具' },
    { id: 'p7', text: '隧道管道探险', difficulty: 2, serviceType: 'play', theme: '玩具' },
    { id: 'p8', text: '猫薄荷抱枕依偎时光', difficulty: 3, serviceType: 'play', theme: '玩具' },
  ],
};

export function createInitialRooms(): Room[] {
  const rooms: Room[] = [];
  const layouts: RoomTypeId[] = ['normal', 'normal', 'sunny', 'luxury', 'normal', 'sunny', 'normal', 'luxury'];
  for (let i = 0; i < 8; i++) {
    rooms.push({
      id: `room-${i + 1}`,
      roomTypeId: layouts[i],
      catId: null,
      roomNumber: i + 1,
    });
  }
  return rooms;
}

function randomId(): string {
  return Math.random().toString(36).substring(2, 10);
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateRandomCat(): Cat {
  const personality = randomChoice(PERSONALITIES);
  const preference = randomChoice(ROOM_PREFERENCES);
  return {
    id: randomId(),
    name: randomChoice(CAT_NAMES),
    avatar: randomChoice(CAT_AVATARS),
    personality,
    personalityLabel: PERSONALITY_CONFIG[personality].label,
    preference,
    hunger: 70 + Math.floor(Math.random() * 20),
    cleanliness: 70 + Math.floor(Math.random() * 20),
    happiness: 70 + Math.floor(Math.random() * 20),
    hasComplaint: false,
  };
}

export function generateDailyCats(count: number): Cat[] {
  return Array.from({ length: count }, () => generateRandomCat());
}
