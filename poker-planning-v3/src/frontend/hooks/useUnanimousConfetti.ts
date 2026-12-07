import confetti from "canvas-confetti";
import { useEffect, useRef } from "react";
import type { playerType } from "@/shared/poker-types";

export function isUnanimousVote(players: playerType[] | undefined): boolean {
  if (!players || players.length < 2) {
    return false;
  }

  const allCardsOpen = players.every((player) => player.isOpen);
  if (!allCardsOpen) {
    return false;
  }

  const votedCards = players
    .map((player) => player.card.trim())
    .filter((card) => card !== "");

  if (votedCards.length < 2) {
    return false;
  }

  return new Set(votedCards).size === 1;
}

function fireUnanimousConfetti() {
  const sharedOptions: confetti.Options = {
    disableForReducedMotion: true,
    zIndex: 9999,
  };

  confetti({
    ...sharedOptions,
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
  });

  const timeoutId = window.setTimeout(() => {
    confetti({
      ...sharedOptions,
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.65 },
    });
    confetti({
      ...sharedOptions,
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.65 },
    });
  }, 180);

  return () => window.clearTimeout(timeoutId);
}

export function useUnanimousConfetti(players: playerType[] | undefined) {
  const wasUnanimousRef = useRef(false);
  const isUnanimous = isUnanimousVote(players);

  useEffect(() => {
    let cancelFollowUp: (() => void) | undefined;

    if (isUnanimous && !wasUnanimousRef.current) {
      cancelFollowUp = fireUnanimousConfetti();
    }

    wasUnanimousRef.current = isUnanimous;

    return () => {
      cancelFollowUp?.();
    };
  }, [isUnanimous]);

  return isUnanimous;
}
