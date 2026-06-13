import { useState, useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '@/store/gameStore';
import { SERVICE_CONFIG, type ServiceType } from '@/types';
import { evaluateTyping, getQualityStars } from '@/utils/typingEvaluator';
import { X, Zap, Target, Clock, Star, SkipForward } from 'lucide-react';

export default function TypingModal() {
  const { activeService, setActiveService, completeService, getRandomPhrase, checkedInCats } = useGameStore();

  const [inputValue, setInputValue] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [result, setResult] = useState<{ wpm: number; accuracy: number; quality: 1 | 2 | 3; recovery: number; timeMs: number } | null>(null);
  const [currentPhrase, setCurrentPhrase] = useState<ReturnType<typeof getRandomPhrase> | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (activeService) {
      const phrase = getRandomPhrase(activeService.serviceType);
      setCurrentPhrase(phrase);
      setInputValue('');
      setStartTime(null);
      setIsCompleted(false);
      setResult(null);
      setElapsed(0);
      clearTimer();
      setTimeout(() => inputRef.current?.focus(), 80);
    }
    return clearTimer;
  }, [activeService, getRandomPhrase, clearTimer]);

  useEffect(() => {
    if (startTime && !isCompleted) {
      clearTimer();
      timerRef.current = window.setInterval(() => {
        setElapsed(Math.floor((Date.now() - startTime) / 1000));
      }, 100);
      return clearTimer;
    }
  }, [startTime, isCompleted, clearTimer]);

  const finishTyping = useCallback((value: string, phrase: typeof currentPhrase, start: number | null) => {
    if (!phrase) return;
    clearTimer();
    const timeSpent = start ? Date.now() - start : 1000;
    const evalResult = evaluateTyping(value, phrase.text, timeSpent, phrase.difficulty);
    setResult({
      wpm: evalResult.wpm,
      accuracy: evalResult.accuracy,
      quality: evalResult.quality,
      recovery: evalResult.recovery,
      timeMs: timeSpent,
    });
    setIsCompleted(true);
  }, [clearTimer]);

  if (!activeService || !currentPhrase) return null;

  const cat = checkedInCats.find(c => c.id === activeService.catId);
  const serviceConfig = SERVICE_CONFIG[activeService.serviceType as ServiceType];
  const targetText = currentPhrase.text;

  const handleInputChange = (value: string) => {
    if (isCompleted) return;

    let newStart = startTime;
    if (!startTime && value.length > 0) {
      newStart = Date.now();
      setStartTime(newStart);
    }

    setInputValue(value);

    if (value.length >= targetText.length) {
      finishTyping(value, currentPhrase, newStart);
    }
  };

  const handleSkip = () => {
    if (!isCompleted) {
      finishTyping(inputValue, currentPhrase, startTime);
    }
  };

  const handleConfirm = () => {
    if (result) {
      completeService(activeService.catId, activeService.serviceType as ServiceType, {
        wpm: result.wpm,
        accuracy: result.accuracy,
        quality: result.quality,
        recovery: result.recovery,
        timeSpentMs: result.timeMs,
      });
    }
  };

  const handleClose = () => {
    clearTimer();
    setActiveService(null);
  };

  const renderTargetText = () => {
    return targetText.split('').map((char, idx) => {
      let className = 'typing-char ';
      if (idx < inputValue.length) {
        className += inputValue[idx] === char ? 'typing-char-correct' : 'typing-char-wrong';
      } else if (idx === inputValue.length) {
        className += 'typing-char-current typing-char-pending';
      } else {
        className += 'typing-char-pending';
      }
      return (
        <span key={idx} className={className}>
          {char}
        </span>
      );
    });
  };

  return (
    <div className="modal-overlay z-[60]">
      <div className="modal-content max-w-xl animate-pop-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <span className="text-5xl">{serviceConfig.icon}</span>
            <div>
              <h2 className="font-display text-3xl text-orange-dark">{serviceConfig.label}服务</h2>
              {cat && (
                <p className="text-sm text-gray-500">为 {cat.avatar} {cat.name} 服务中</p>
              )}
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-cream-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="bg-gradient-to-br from-cream-100 to-orange-50 rounded-cat p-6 mb-6 border-2 border-orange-light/40">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs bg-orange-light/50 text-orange-dark px-3 py-1 rounded-pill font-bold">
              难度 {'⭐'.repeat(currentPhrase.difficulty)}
            </span>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{elapsed}s</span>
            </div>
          </div>

          <div className="text-center py-4">
            <p className="text-sm text-gray-500 mb-2">请输入以下词条：</p>
            <p className="font-display text-3xl md:text-4xl tracking-wider leading-relaxed">
              {renderTargetText()}
              {!isCompleted && inputValue.length < targetText.length && (
                <span className="inline-block w-1 h-10 bg-orange ml-1 align-middle cat-paw-cursor rounded" />
              )}
            </p>
            <p className="text-xs text-gray-400 mt-2">主题：{currentPhrase.theme}</p>
          </div>
        </div>

        <div className="mb-4">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => handleInputChange(e.target.value)}
            disabled={isCompleted}
            placeholder="在此输入..."
            className="w-full text-2xl font-body text-center py-4 bg-transparent border-b-4 border-orange-light focus:border-orange focus:outline-none transition-colors placeholder-gray-300"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />
        </div>

        {!isCompleted && (
          <div className="mb-4 text-right">
            <button
              onClick={handleSkip}
              className="text-xs text-gray-400 hover:text-orange transition-colors flex items-center gap-1 ml-auto"
            >
              <SkipForward className="w-3 h-3" />
              提前结算
            </button>
          </div>
        )}

        {isCompleted && result && (
          <div className="animate-slide-up">
            <div className={`rounded-cat p-6 border-2 mb-4 ${
              result.accuracy >= 0.75
                ? 'bg-gradient-to-br from-mint/20 to-orange-light/30 border-mint/40'
                : result.accuracy >= 0.4
                ? 'bg-gradient-to-br from-yellow-100 to-orange-50 border-orange-light/60'
                : 'bg-gradient-to-br from-red-50 to-orange-50 border-red-200/60'
            }`}>
              <div className="text-center mb-4">
                <p className="text-4xl mb-2">{getQualityStars(result.quality)}</p>
                <p className={`font-display text-2xl ${
                  result.accuracy >= 0.75 ? 'text-mint-dark' : result.accuracy >= 0.4 ? 'text-orange-dark' : 'text-red-500'
                }`}>
                  {result.accuracy >= 0.95 ? '完美服务！' :
                   result.accuracy >= 0.75 ? '做得不错！' :
                   result.accuracy >= 0.4 ? '还需加油～' : '很糟糕...'}
                </p>
                {result.accuracy < 0.4 && (
                  <p className="text-xs text-red-400 mt-1">准确率太低，状态恢复很少哦</p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-white/70 rounded-cat p-3">
                  <Zap className="w-5 h-5 mx-auto text-orange mb-1" />
                  <p className="font-display text-xl text-orange-dark">{result.wpm}</p>
                  <p className="text-xs text-gray-500">字/分钟</p>
                </div>
                <div className="bg-white/70 rounded-cat p-3">
                  <Target className="w-5 h-5 mx-auto text-mint-dark mb-1" />
                  <p className="font-display text-xl text-mint-dark">{Math.round(result.accuracy * 100)}%</p>
                  <p className="text-xs text-gray-500">准确率</p>
                </div>
                <div className="bg-white/70 rounded-cat p-3">
                  <Star className="w-5 h-5 mx-auto text-pink-dark mb-1" />
                  <p className="font-display text-xl text-pink-dark">+{result.recovery}</p>
                  <p className="text-xs text-gray-500">状态恢复</p>
                </div>
              </div>
            </div>

            <button onClick={handleConfirm} className="w-full btn-primary text-lg">
              确认完成 🎉
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
