import { useGameStore } from '@/store/gameStore';
import { X, Heart, AlertTriangle, Gift, Ban } from 'lucide-react';

export default function ComplaintModal() {
  const { activeComplaintCatId, checkedInCats, resolveComplaint, coins } = useGameStore();

  if (!activeComplaintCatId) return null;

  const cat = checkedInCats.find(c => c.id === activeComplaintCatId);
  if (!cat) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.stopPropagation()}>
      <div className="modal-content max-w-md animate-pop-in" onClick={(e) => e.stopPropagation()}>
        <div className="text-center mb-6">
          <div className="relative inline-block">
            <span className="text-7xl block animate-shake">{cat.avatar}</span>
            <div className="absolute -top-2 -right-2 bg-red-500 rounded-full p-2 animate-pulse">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
          </div>
          <h2 className="font-display text-3xl text-red-500 mt-4 animate-pulse">猫客投诉！</h2>
          <p className="font-display text-xl text-gray-700 mt-1">{cat.name} 很不满</p>
          <div className="mt-3 bg-red-50 border-2 border-red-200 rounded-cat p-4">
            <p className="text-red-600 font-bold">"{cat.complaintReason || '服务太差了！'}"</p>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => resolveComplaint(cat.id, 'treat')}
            disabled={coins < 50}
            className={`w-full flex items-center gap-3 p-4 rounded-cat border-2 transition-all ${
              coins >= 50
                ? 'bg-mint/10 border-mint hover:bg-mint/20 hover:shadow-cat'
                : 'bg-gray-50 border-gray-200 opacity-50 cursor-not-allowed'
            }`}
          >
            <div className="bg-mint rounded-full p-2">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-gray-800">用零食补偿 🍬</p>
              <p className="text-xs text-gray-500">心情 +35，口碑 +1</p>
            </div>
            <span className="font-display text-lg text-orange-dark">-50💰</span>
          </button>

          <button
            onClick={() => resolveComplaint(cat.id, 'apologize')}
            disabled={coins < 30}
            className={`w-full flex items-center gap-3 p-4 rounded-cat border-2 transition-all ${
              coins >= 30
                ? 'bg-orange-light/20 border-orange-light hover:bg-orange-light/30 hover:shadow-cat'
                : 'bg-gray-50 border-gray-200 opacity-50 cursor-not-allowed'
            }`}
          >
            <div className="bg-orange rounded-full p-2">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-gray-800">诚恳道歉 🙇</p>
              <p className="text-xs text-gray-500">心情 +20，口碑 -2</p>
            </div>
            <span className="font-display text-lg text-orange-dark">-30💰</span>
          </button>

          <button
            onClick={() => resolveComplaint(cat.id, 'ignore')}
            className="w-full flex items-center gap-3 p-4 rounded-cat border-2 bg-gray-50 border-gray-300 hover:bg-red-50 hover:border-red-200 transition-all"
          >
            <div className="bg-gray-400 rounded-full p-2">
              <Ban className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-gray-800">忽视投诉 😤</p>
              <p className="text-xs text-gray-500">心情 -10，口碑 -10</p>
            </div>
            <span className="font-display text-lg text-red-500">免费</span>
          </button>
        </div>

        <button
          onClick={() => {}}
          className="hidden"
        >
          <X />
        </button>
      </div>
    </div>
  );
}
