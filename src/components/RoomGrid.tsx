import { useGameStore } from '@/store/gameStore';
import { ROOM_TYPES } from '@/data/mockData';
import { SERVICE_CONFIG, type ServiceType } from '@/types';
import StatusBars from './StatusBars';
import { AlertCircle } from 'lucide-react';

export default function RoomGrid() {
  const { rooms, checkedInCats, startService, setSelectedCatForCheckIn, waitingCats } = useGameStore();

  const getCatForRoom = (roomId: string) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room?.catId) return null;
    return checkedInCats.find(c => c.id === room.catId) || null;
  };

  const needsService = (cat: { hunger: number; cleanliness: number; happiness: number }) => {
    return cat.hunger < 50 || cat.cleanliness < 50 || cat.happiness < 50;
  };

  const handleEmptyRoomClick = () => {
    if (waitingCats.length > 0) {
      setSelectedCatForCheckIn(waitingCats[0]);
    }
  };

  return (
    <div className="card-cat noise-bg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl text-orange-dark flex items-center gap-2">
          🏠 旅馆房间
        </h2>
        <span className="text-sm text-gray-500">点击空闲房间安排猫客</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {rooms.map((room, idx) => {
          const roomType = ROOM_TYPES.find(rt => rt.id === room.roomTypeId)!;
          const cat = getCatForRoom(room.id);
          const warning = cat && (needsService(cat) || cat.hasComplaint);

          return (
            <div
              key={room.id}
              className={`relative bg-gradient-to-br ${
                room.roomTypeId === 'luxury'
                  ? 'from-yellow-50 to-orange-50 border-yellow-200'
                  : room.roomTypeId === 'sunny'
                  ? 'from-orange-50 to-yellow-50 border-orange-200'
                  : 'from-cream-50 to-cream-100 border-cream-200'
              } border-2 rounded-cat p-4 transition-all duration-300 ${
                warning ? 'animate-glow border-red-300' : ''
              } hover:shadow-cat-lg hover:-translate-y-1 ${
                !cat ? 'cursor-pointer hover:bg-cream-100' : ''
              }`}
              style={{ animationDelay: `${idx * 0.05}s` }}
              onClick={() => !cat && handleEmptyRoomClick()}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-gray-500 bg-white/70 px-2 py-0.5 rounded-pill">
                  #{room.roomNumber} {roomType.icon} {roomType.name}
                </span>
                {cat?.hasComplaint && (
                  <span className="text-red-500 animate-shake flex items-center gap-1 text-xs font-bold">
                    <AlertCircle className="w-4 h-4" /> 投诉
                  </span>
                )}
              </div>

              {cat ? (
                <div>
                  <div className="text-center mb-3">
                    <span className="text-5xl inline-block animate-float" style={{ animationDelay: `${idx * 0.1}s` }}>
                      {cat.avatar}
                    </span>
                    <p className="font-display text-lg text-gray-800 mt-1">{cat.name}</p>
                    <span className={`tag-${
                      cat.personality === 'active' ? 'orange' :
                      cat.personality === 'cold' ? 'sky' :
                      cat.personality === 'clinging' ? 'pink' :
                      cat.personality === 'picky' ? 'mint' : 'mint'
                    } text-[10px]`}>
                      {cat.personalityLabel}
                    </span>
                  </div>

                  <StatusBars hunger={cat.hunger} cleanliness={cat.cleanliness} happiness={cat.happiness} compact />

                  <div className="mt-3 grid grid-cols-3 gap-1.5">
                    {(['feed', 'clean', 'play'] as ServiceType[]).map(svc => {
                      const cfg = SERVICE_CONFIG[svc];
                      return (
                        <button
                          key={svc}
                          onClick={(e) => {
                            e.stopPropagation();
                            startService(cat.id, svc);
                          }}
                          className={`py-1.5 px-1 rounded-pill text-xs font-bold transition-all ${
                            svc === 'feed' ? 'bg-orange-light text-orange-dark hover:bg-orange' :
                            svc === 'clean' ? 'bg-sky-soft/60 text-sky-700 hover:bg-sky-soft' :
                            'bg-pink-cat/30 text-pink-dark hover:bg-pink-cat/50'
                          } hover:text-white hover:scale-105`}
                        >
                          {cfg.icon} {cfg.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-gray-400">
                  <span className="text-4xl opacity-30">🚪</span>
                  <p className="text-sm mt-2 font-medium">空闲中</p>
                  <p className="text-[10px] mt-1 opacity-70">点击安排猫客</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
