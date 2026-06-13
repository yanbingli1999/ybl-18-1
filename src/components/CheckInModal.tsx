import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { ROOM_TYPES } from '@/data/mockData';
import StatusBars from './StatusBars';
import { X, Check, Sparkles } from 'lucide-react';

export default function CheckInModal() {
  const { selectedCatForCheckIn, setSelectedCatForCheckIn, rooms, checkInCat } = useGameStore();
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  if (!selectedCatForCheckIn) return null;

  const cat = selectedCatForCheckIn;
  const prefRoom = ROOM_TYPES.find(rt => rt.id === cat.preference)!;
  const availableRooms = rooms.filter(r => !r.catId);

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

  const handleConfirm = () => {
    if (selectedRoomId) {
      checkInCat(cat.id, selectedRoomId);
      setSelectedRoomId(null);
    }
  };

  return (
    <div className="modal-overlay" onClick={() => { setSelectedCatForCheckIn(null); setSelectedRoomId(null); }}>
      <div className="modal-content max-w-2xl animate-pop-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-6">
          <h2 className="font-display text-3xl text-orange-dark">🏨 安排入住</h2>
          <button
            onClick={() => { setSelectedCatForCheckIn(null); setSelectedRoomId(null); }}
            className="p-2 hover:bg-cream-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-cream-50 to-orange-50 rounded-cat p-6 border-2 border-orange-light/50">
            <div className="text-center">
              <span className="text-7xl block animate-float">{cat.avatar}</span>
              <h3 className="font-display text-3xl text-gray-800 mt-2">{cat.name}</h3>
              <span className={`${personalityStyle(cat.personality)} mt-2`}>
                {cat.personalityLabel}性格
              </span>
            </div>

            <div className="mt-6 space-y-1">
              <div className="flex items-center gap-2 text-sm bg-white/70 rounded-pill px-4 py-2">
                <Sparkles className="w-4 h-4 text-yellow-500" />
                <span className="text-gray-600">偏好房间：</span>
                <span className="font-bold text-orange-dark">{prefRoom.icon} {prefRoom.name}</span>
              </div>
            </div>

            <div className="mt-4 bg-white/70 rounded-cat p-4">
              <p className="text-xs text-gray-500 mb-2 font-bold">当前状态</p>
              <StatusBars hunger={cat.hunger} cleanliness={cat.cleanliness} happiness={cat.happiness} compact />
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl text-gray-700 mb-4">选择房间</h3>
            {availableRooms.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <span className="text-4xl">🚫</span>
                <p className="mt-2">没有空闲房间了</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto pr-2 scrollbar-cat">
                {availableRooms.map(room => {
                  const rt = ROOM_TYPES.find(r => r.id === room.roomTypeId)!;
                  const isPreferred = room.roomTypeId === cat.preference;
                  const isSelected = selectedRoomId === room.id;

                  return (
                    <div
                      key={room.id}
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`relative p-4 rounded-cat border-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'border-orange bg-orange-light/30 shadow-cat-lg scale-[1.02]'
                          : isPreferred
                          ? 'border-mint bg-mint/10 hover:shadow-cat'
                          : 'border-cream-200 bg-white hover:border-orange-light hover:shadow-cat'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{rt.icon}</span>
                          <div>
                            <p className="font-bold text-gray-800">#{room.roomNumber} {rt.name}</p>
                            <p className="text-xs text-gray-500">{rt.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-xl text-orange-dark">{rt.basePrice}💰</p>
                          {isPreferred && (
                            <span className="text-xs text-mint-dark font-bold flex items-center gap-1 justify-end">
                              <Check className="w-3 h-3" /> 偏好匹配
                            </span>
                          )}
                        </div>
                      </div>
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-orange rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => { setSelectedCatForCheckIn(null); setSelectedRoomId(null); }}
            className="flex-1 btn-ghost"
          >
            取消
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedRoomId}
            className={`flex-1 btn-primary ${!selectedRoomId ? 'opacity-50 cursor-not-allowed hover:translate-y-0 hover:shadow-none' : ''}`}
          >
            确认入住 ✨
          </button>
        </div>
      </div>
    </div>
  );
}
