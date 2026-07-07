import React from 'react';
import { NuclearDecayLab } from './unit3/NuclearDecayLab';
import { AtomicBuilderLab } from './unit3/AtomicBuilderLab';
import { MassSpectrometerLab } from './unit3/MassSpectrometerLab';
import { BohrEmissionLab } from './unit3/BohrEmissionLab';
import { ValenceOctetLab } from './unit3/ValenceOctetLab';

interface LabProps {
  lessonIndex: number;
  onComplete: () => void;
}

export const Unit3Labs: React.FC<LabProps> = ({ lessonIndex, onComplete }) => {
  switch (lessonIndex) {
    case 0:
      return <NuclearDecayLab onComplete={onComplete} />;
    case 1:
      return <AtomicBuilderLab onComplete={onComplete} />;
    case 2:
      return <MassSpectrometerLab onComplete={onComplete} />;
    case 3:
      return <BohrEmissionLab onComplete={onComplete} />;
    case 4:
      return <ValenceOctetLab onComplete={onComplete} />;
    default:
      return <div className="text-center p-6 text-slate-400">مختبر تحت التطوير</div>;
  }
};
