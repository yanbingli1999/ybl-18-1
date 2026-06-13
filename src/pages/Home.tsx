import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import StatusBar from '@/components/StatusBar';
import WaitingArea from '@/components/WaitingArea';
import RoomGrid from '@/components/RoomGrid';
import CheckInModal from '@/components/CheckInModal';
import TypingModal from '@/components/TypingModal';
import ComplaintModal from '@/components/ComplaintModal';
import SettlementModal from '@/components/SettlementModal';
import { Info } from 'lucide-react';

export default function Home() {
  const { tickStateDecay, showSettlement, activeComplaintCatId, activeService, selectedCatForCheckIn } = useGameStore();

  useEffect(() => {
    if (showSettlement || activeComplaintCatId || activeService) return;

    const interval = setInterval(() => {
      tickStateDecay();
    }, 5000);

    return () => clearInterval(interval);
  }, [tickStateDecay, showSettlement, activeComplaintCatId, activeService]);

  const isModalOpen = !!selectedCatForCheckIn || !!activeService || !!activeComplaintCatId || showSettlement;

  return (
    <div className="min-h-screen bg-pattern">
      <StatusBar />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div className="bg-gradient-to-r from-pink-cat/20 via-orange-light/30 to-mint/20 rounded-cat p-4 border-2 border-orange-light/30">
          <div className="flex items-start gap-3">
            <div className="bg-white rounded-full p-2 shadow-sm flex-shrink-0">
              <Info className="w-5 h-5 text-orange" />
            </div>
            <div className="text-sm text-gray-700">
              <p className="font-bold text-orange-dark mb-1">游戏玩法</p>
              <p>🐾 点击等待区的猫客或空闲房间为猫咪安排入住，匹配偏好房间可获得口碑加成。</p>
              <p>🍖 当猫咪状态（饥饿/清洁/心情）过低时，点击对应服务按钮，通过快速准确地<strong className="text-orange-dark">输入词条</strong>来恢复猫咪状态！</p>
              <p>⚠️ 状态过低会触发投诉，请及时处理。结束今日可查看结算并开始新的一天～</p>
            </div>
          </div>
        </div>

        <WaitingArea />
        <RoomGrid />

        <footer className="text-center text-xs text-gray-400 py-4">
          🐱 猫咪旅馆 Cat Hotel · 养成 + 打字小游戏 · 状态每5秒自动衰减
        </footer>
      </main>

      {isModalOpen && (
        <>
          <CheckInModal />
          <TypingModal />
          <ComplaintModal />
          <SettlementModal />
        </>
      )}
    </div>
  );
}
