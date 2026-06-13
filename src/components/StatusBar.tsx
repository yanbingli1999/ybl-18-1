import { useGameStore } from '@/store/gameStore';
import { Sparkles, Coins, Calendar, Star } from 'lucide-react';

export default function StatusBar() {
  const { day, reputation, coins, endDay, resetGame } = useGameStore();

  const repColor = reputation >= 70 ? 'bg-mint' : reputation >= 40 ? 'bg-orange' : 'bg-red-400';

  return (
    <div className="bg-gradient-to-r from-orange via-orange-light to-pink-cat text-white shadow-cat-lg">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-4xl animate-float">🐱</span>
            <div>
              <h1 className="font-display text-2xl md:text-3xl text-shadow-cat">猫咪旅馆</h1>
              <p className="text-xs text-white/80 font-body">Cat Hotel Tycoon</p>
            </div>
          </div>

          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-pill px-4 py-2">
              <Calendar className="w-5 h-5" />
              <span className="font-display text-lg">第 {day} 天</span>
            </div>

            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-pill px-4 py-2 min-w-[200px]">
              <Star className="w-5 h-5 text-yellow-200" />
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold">口碑</span>
                  <span className="font-bold">{reputation}/100</span>
                </div>
                <div className="h-2 bg-white/30 rounded-pill overflow-hidden">
                  <div
                    className={`h-full ${repColor} rounded-pill transition-all duration-700`}
                    style={{ width: `${reputation}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-pill px-4 py-2">
              <Coins className="w-5 h-5 text-yellow-200 animate-bounce-slow" />
              <span className="font-display text-lg">{coins}</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={endDay}
                className="px-5 py-2 rounded-pill bg-white text-orange-dark font-bold hover:bg-yellow-50 transition-all hover:-translate-y-0.5 shadow-lg text-sm"
              >
                <Sparkles className="w-4 h-4 inline mr-1" />
                结束今日
              </button>
              <button
                onClick={resetGame}
                className="px-4 py-2 rounded-pill bg-white/10 text-white font-bold hover:bg-white/20 transition-all text-sm"
              >
                重新开始
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
