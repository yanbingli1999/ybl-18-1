import type { TypingResult } from '@/types';

export function evaluateTyping(
  inputText: string,
  targetText: string,
  timeSpentMs: number,
  difficulty: 1 | 2 | 3 = 2
): TypingResult {
  let correctChars = 0;
  const compareLen = Math.min(inputText.length, targetText.length);
  const penaltyLen = Math.max(inputText.length, targetText.length);

  for (let i = 0; i < compareLen; i++) {
    if (inputText[i] === targetText[i]) {
      correctChars++;
    }
  }

  const lengthDiff = Math.abs(inputText.length - targetText.length);
  correctChars = Math.max(0, correctChars - Math.floor(lengthDiff * 0.5));

  const accuracy = penaltyLen > 0 ? correctChars / penaltyLen : 0;
  const minutes = timeSpentMs / 60000;
  const wpm = minutes > 0 ? Math.round(correctChars / Math.max(1, minutes)) : 0;

  let quality: 1 | 2 | 3;
  if (accuracy >= 0.95 && wpm >= 30) {
    quality = 3;
  } else if (accuracy >= 0.75 && wpm >= 15) {
    quality = 2;
  } else if (accuracy >= 0.4) {
    quality = 1;
  } else {
    quality = 1;
  }

  let baseRecovery = 0;
  if (quality === 3) {
    baseRecovery = 35;
  } else if (quality === 2) {
    baseRecovery = 22;
  } else if (accuracy >= 0.25) {
    baseRecovery = 10;
  } else {
    baseRecovery = 3;
  }

  const difficultyBonus = quality >= 2 ? (difficulty - 1) * 5 : 0;
  const accuracyBonus = accuracy >= 0.6 ? Math.floor((accuracy - 0.6) * 30) : 0;
  const recovery = Math.max(0, Math.min(50, baseRecovery + difficultyBonus + accuracyBonus));

  return {
    wpm,
    accuracy: Math.round(accuracy * 10000) / 10000,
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
