'use client';

import { RotateCcw, Shuffle } from 'lucide-react';
import Button from '../ui/Button';
import { useSneakerStore } from '../../hooks/useSneakerStore';

export interface ControlsProps {
  className?: string;
}

/**
 * Quick-action buttons for resetting or randomizing the active product configuration.
 */
export default function Controls({ className = '' }: ControlsProps) {
  const { resetToDefaults, randomizeDesign } = useSneakerStore();

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Button
        type="button"
        onClick={resetToDefaults}
        aria-label="Reset Design"
        title="Reset Design"
      >
        <RotateCcw size={18} />
      </Button>
      <Button
        type="button"
        onClick={randomizeDesign}
        aria-label="Randomize Design"
        title="Randomize Design"
      >
        <Shuffle size={18} />
      </Button>
    </div>
  );
}
