import React from 'react';
import { EnergyPyramidLab } from './unit6/EnergyPyramidLab';
import { TrophicCascadeLab } from './unit6/TrophicCascadeLab';
import { SymbiosisLab } from './unit6/SymbiosisLab';
import { NutrientCyclesLab } from './unit6/NutrientCyclesLab';

interface LabProps {
  lessonIndex: number;
  onComplete: () => void;
}

export const Unit6Labs: React.FC<LabProps> = ({ lessonIndex, onComplete }) => {
  switch (lessonIndex) {
    case 0:
      return <EnergyPyramidLab onComplete={onComplete} />;
    case 1:
      return <TrophicCascadeLab onComplete={onComplete} />;
    case 2:
      return <SymbiosisLab onComplete={onComplete} />;
    case 3:
      return <NutrientCyclesLab onComplete={onComplete} />;
    default:
      return <div className="text-center p-6 text-slate-400">مختبر تحت التطوير</div>;
  }
};
