import React from 'react';
import { VertebrateIntroductionLab } from './unit4/VertebrateIntroductionLab';
import { FishBuoyancyLab } from './unit4/FishBuoyancyLab';
import { AmphibianMetamorphosisLab } from './unit4/AmphibianMetamorphosisLab';
import { ReptileAdaptationLab } from './unit4/ReptileAdaptationLab';
import { BirdAviationLab } from './unit4/BirdAviationLab';
import { MammalClassificationLab } from './unit4/MammalClassificationLab';

interface LabProps {
  lessonIndex: number;
  onComplete: () => void;
}

export const Unit4Labs: React.FC<LabProps> = ({ lessonIndex, onComplete }) => {
  switch (lessonIndex) {
    case 0:
      return <VertebrateIntroductionLab onComplete={onComplete} />;
    case 1:
      return <FishBuoyancyLab onComplete={onComplete} />;
    case 2:
      return <AmphibianMetamorphosisLab onComplete={onComplete} />;
    case 3:
      return <ReptileAdaptationLab onComplete={onComplete} />;
    case 4:
      return <BirdAviationLab onComplete={onComplete} />;
    case 5:
      return <MammalClassificationLab onComplete={onComplete} />;
    default:
      return <div className="text-center p-6 text-slate-400">مختبر تحت التطوير للفقاريات</div>;
  }
};
