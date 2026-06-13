interface StatusBarsProps {
  hunger: number;
  cleanliness: number;
  happiness: number;
  compact?: boolean;
}

function StatusBar({ value, color, label, icon }: { value: number; color: string; label: string; icon: string }) {
  const isWarning = value < 30;
  const barColor = isWarning ? 'bg-red-400 animate-pulse' : color;

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm" title={label}>{icon}</span>
      <div className="flex-1 min-w-0">
        <div className={`h-1.5 bg-cream-200 rounded-pill overflow-hidden ${isWarning ? 'animate-pulse' : ''}`}>
          <div
            className={`h-full ${barColor} rounded-pill transition-all duration-500`}
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function StatusBars({ hunger, cleanliness, happiness, compact }: StatusBarsProps) {
  if (compact) {
    return (
      <div className="space-y-1">
        <StatusBar value={hunger} color="bg-orange" label="饥饿" icon="🍖" />
        <StatusBar value={cleanliness} color="bg-sky-soft" label="清洁" icon="✨" />
        <StatusBar value={happiness} color="bg-pink-cat" label="心情" icon="💖" />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-orange-dark flex items-center gap-1">🍖 饥饿度</span>
        <span className="text-sm font-bold text-orange-dark">{Math.round(hunger)}%</span>
      </div>
      <StatusBar value={hunger} color="bg-orange" label="饥饿" icon="🍖" />

      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-sky-600 flex items-center gap-1">✨ 清洁度</span>
        <span className="text-sm font-bold text-sky-600">{Math.round(cleanliness)}%</span>
      </div>
      <StatusBar value={cleanliness} color="bg-sky-soft" label="清洁" icon="✨" />

      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-pink-dark flex items-center gap-1">💖 心情值</span>
        <span className="text-sm font-bold text-pink-dark">{Math.round(happiness)}%</span>
      </div>
      <StatusBar value={happiness} color="bg-pink-cat" label="心情" icon="💖" />
    </div>
  );
}
