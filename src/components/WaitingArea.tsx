import { useGameStore } from '@/store/gameStore';
import { ROOM_TYPES } from '@/data/mockData';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function WaitingArea() {
  const { waitingCats, setSelectedCatForCheckIn } = useGameStore();

  const personalityStyle = (p: string) => {
    switch (p) {
      case 'active': return 'tag-orange';
      case 'cold': return 'tag-sky';
      case 'clinging': return 'tag-pink';
      case 'picky': return 'tag-mint';
      case 'neat': return 'tag-mint';
      default: return 'tag-orange';
    }
  };

  return (
    <div className="card-cat noise-bg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl text-orange-dark flex items-center gap-2">
          🐾 等待入住
        </h2>
        <span className="text-sm bg-pink-cat/20 text-pink-dark px-3 py-1 rounded-pill font-bold">
          {waitingCats.length} 位待入住
        </span>
      </div>

      {waitingCats.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <span className="text-5xl opacity-30">😴</span>
          <p className="font-display text-lg mt-2">暂无猫客等待</p>
          <p className="text-sm mt-1 opacity-70">结束今日后会有新猫客到来～</p>
        </div>
      ) : (
        <div className="relative">
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-cat pr-8">
            <ChevronLeft className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-6 text-orange opacity-50 pointer-events-none" />

            {waitingCats.map((cat, idx) => {
              const prefRoom = ROOM_TYPES.find(rt => rt.id === cat.preference)!;
              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedCatForCheckIn(cat)}
                  className="flex-shrink-0 w-40 bg-gradient-to-br from-cream-50 to-orange-50 border-2 border-orange-light/50 rounded-cat p-4 cursor-pointer transition-all hover:shadow-cat-lg hover:-translate-y-2 hover:border-orange animate-pop-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="text-center">
                    <div className="relative inline-block">
                      <span className="text-5xl block animate-bounce-slow" style={{ animationDelay: `${idx * 0.2}s` }}>
                        {cat.avatar}
                      </span>
                    </div>
                    <p className="font-display text-xl text-gray-800 mt-1">{cat.name}</p>
                  </div>

                  <div className="mt-3 space-y-1.5">
                    <span className={`${personalityStyle(cat.personality)} w-full justify-center`}>
                      {cat.personalityLabel}性格
                    </span>
                    <div className="flex items-center justify-center gap-1 text-xs text-gray-500 bg-white/50 rounded-pill py-1">
                      <span>偏好:</span>
                      <span className="font-bold text-orange-dark">{prefRoom.icon} {prefRoom.name}</span>
                    </div>
                  </div>

                  <button className="w-full mt-3 py-2 bg-orange text-white rounded-pill font-bold text-sm hover:bg-orange-dark transition-all hover:scale-105">
                    安排入住 →
                  </button>
                </div>
              );
            })}

            <ChevronRight className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 text-orange opacity-50 pointer-events-none" />
          </div>
        </div>
      )}
    </div>
  );
}
