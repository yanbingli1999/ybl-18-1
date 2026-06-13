import { useGameStore } from '@/store/gameStore';
import { TrendingUp, TrendingDown, Coins, Cat, Keyboard, CheckCircle } from 'lucide-react';

export default function SettlementModal() {
  const { showSettlement, closeSettlement, startNewDay, day, dailyStats, reputation, coins } = useGameStore();

  if (!showSettlement) return null;

  const avgWpm = dailyStats.servicesCompleted > 0 ? Math.round(dailyStats.totalWpm / dailyStats.servicesCompleted) : 0;
  const avgAccuracy = dailyStats.servicesCompleted > 0 ? Math.round((dailyStats.totalAccuracy / dailyStats.servicesCompleted) * 100) : 0;

  const stats = [
    { label: '接待猫客', value: dailyStats.catsCheckedIn, suffix: '只', icon: <Cat className="w-5 h-5" />, color: 'text-orange-dark', bg: 'bg-orange-light/30' },
    { label: '完成服务', value: dailyStats.servicesCompleted, suffix: '次', icon: <CheckCircle className="w-5 h-5" />, color: 'text-mint-dark', bg: 'bg-mint/30' },
    { label: '平均速度', value: avgWpm, suffix: '字/分', icon: <Keyboard className="w-5 h-5" />, color: 'text-pink-dark', bg: 'bg-pink-cat/30' },
    { label: '平均准确', value: avgAccuracy, suffix: '%', icon: <Keyboard className="w-5 h-5" />, color: 'text-sky-600', bg: 'bg-sky-soft/40' },
    { label: '处理投诉', value: dailyStats.complaintsHandled, suffix: '件', icon: <Cat className="w-5 h-5" />, color: 'text-red-500', bg: 'bg-red-100' },
    { label: '本日收入', value: dailyStats.coinsEarned, suffix: '💰', icon: <Coins className="w-5 h-5" />, color: 'text-yellow-600', bg: 'bg-yellow-100' },
  ];

  const repTrend = dailyStats.reputationChange >= 0;

  return (
    <div className="modal-overlay">
      <div className="modal-content max-w-lg animate-pop-in" onClick={(e) => e.stopPropagation()}>
        <div className="text-center mb-6">
          <span className="text-6xl block animate-float">🌙</span>
          <h2 className="font-display text-4xl text-orange-dark mt-2">第 {day} 天结束</h2>
          <p className="text-gray-500 mt-1">让我们看看今日的经营成果～</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gradient-to-br from-orange-light/30 to-orange-50 rounded-cat p-4 text-center">
            <p className="text-sm text-gray-500 font-bold flex items-center justify-center gap-1">
              ⭐ 当前口碑
            </p>
            <p className="font-display text-4xl text-orange-dark mt-1">{reputation}</p>
            <div className={`flex items-center justify-center gap-1 text-sm mt-1 ${repTrend ? 'text-mint-dark' : 'text-red-500'}`}>
              {repTrend ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span className="font-bold">
                {repTrend ? '+' : ''}{dailyStats.reputationChange}
              </span>
            </div>
          </div>
          <div className="bg-gradient-to-br from-yellow-100 to-orange-50 rounded-cat p-4 text-center">
            <p className="text-sm text-gray-500 font-bold flex items-center justify-center gap-1">
              💰 总金币
            </p>
            <p className="font-display text-4xl text-yellow-600 mt-1">{coins}</p>
            <div className="flex items-center justify-center gap-1 text-sm mt-1 text-mint-dark">
              <TrendingUp className="w-4 h-4" />
              <span className="font-bold">+{dailyStats.coinsEarned}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-6">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`${stat.bg} rounded-cat p-3 text-center animate-slide-up`}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div className={`${stat.color} flex justify-center mb-1`}>{stat.icon}</div>
              <p className="font-display text-xl text-gray-800">
                {stat.value}<span className="text-xs">{stat.suffix}</span>
              </p>
              <p className="text-[10px] text-gray-500 font-bold">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-mint/20 via-orange-light/30 to-pink-cat/20 rounded-cat p-4 mb-6 text-center border-2 border-dashed border-orange-light">
          {reputation >= 80 ? (
            <>
              <p className="text-3xl">🏆</p>
              <p className="font-display text-xl text-orange-dark mt-1">口碑爆棚！</p>
              <p className="text-xs text-gray-500">猫咪们都超爱这里～</p>
            </>
          ) : reputation >= 50 ? (
            <>
              <p className="text-3xl">👍</p>
              <p className="font-display text-xl text-orange-dark mt-1">经营不错！</p>
              <p className="text-xs text-gray-500">继续加油提升口碑哦～</p>
            </>
          ) : (
            <>
              <p className="text-3xl">😿</p>
              <p className="font-display text-xl text-red-500 mt-1">需要改进...</p>
              <p className="text-xs text-gray-500">多关注猫咪们的需求吧！</p>
            </>
          )}
        </div>

        <button onClick={() => { closeSettlement(); startNewDay(); }} className="w-full btn-primary text-lg">
          开始新的一天 ☀️
        </button>
      </div>
    </div>
  );
}
