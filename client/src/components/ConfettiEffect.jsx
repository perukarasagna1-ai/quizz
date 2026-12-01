import { useEffect } from 'react';
import confetti from 'canvas-confetti';

const ConfettiEffect = ({ show }) => {
  useEffect(() => {
    if (!show) return;

    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#7c3aed', '#3b82f6', '#8b5cf6', '#6366f1', '#a78bfa'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#7c3aed', '#3b82f6', '#8b5cf6', '#6366f1', '#a78bfa'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    // Initial burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#7c3aed', '#3b82f6', '#8b5cf6', '#6366f1', '#a78bfa', '#fbbf24', '#34d399'],
    });

    frame();
  }, [show]);

  return null;
};

export default ConfettiEffect;
