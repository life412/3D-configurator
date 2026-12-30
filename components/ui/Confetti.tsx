import confetti from 'canvas-confetti';
import { useEffect } from 'react';
import { useSneakerStore } from '../../hooks/useSneakerStore';

export default function Confetti() {
  const { achievements } = useSneakerStore();

  useEffect(() => {
    if (achievements.length > 0) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [achievements]);

  return null;
}
