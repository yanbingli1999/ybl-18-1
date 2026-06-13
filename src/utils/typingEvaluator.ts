import type { TypingResult } from '@/types';

export function evaluateTyping(
  inputText: string,
  targetText: string,
  timeSpentMs: number,
  difficulty: 1 | 2 | 3 = 2
): TypingResult {
  let correctChars = 0;
  const maxLen = Math.max(inputText.length, targetText.length);

  for (let i = 0; i < maxLen; i++) {
    if (i < inputText.length && i < targetText.length && inputText[i] === targetText[i]) {
      correctChars++;
    }
  }

  const accuracy = targetText.length > 0 ? correctChars / targetText.length : 0;
  const minutes = timeSpentMs / 60000;
  const wpm = minutes > 0 ? Math.round(correctChars / Math.max(1, minutes)) : 0;

  let quality: 1 | 2 | 3;
  if (accuracy >= 0.95 && wpm >= 40) {
    quality = 3;
  } else if (accuracy >= 0.8 && wpm >= 20) {
    quality = 2;
  } else {
    quality = 1;
  }

  const baseRecovery = 15 + quality * 10;
  const difficultyBonus = (difficulty - 1) * 5;
  const accuracyBonus = Math.floor(accuracy * 15);
  const recovery = Math.min(50, baseRecovery + difficultyBonus + accuracyBonus);

  return {
    wpm,
    accuracy: Math.round(accuracy * 100) / 100,
    quality,
    recovery,
    timeSpentMs,
  };
}

export function getQualityStars(quality: 1 | 2 | 3): string {
  return '⭐'.repeat(quality);
}

export function formatTime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  return `${seconds}s`;
}
