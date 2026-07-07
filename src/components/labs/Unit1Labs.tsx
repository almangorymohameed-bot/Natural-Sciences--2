import React from 'react';
import { GravityFreeFallLab } from './unit1/GravityFreeFallLab';
import { DensityWaterDisplacementLab } from './unit1/DensityWaterDisplacementLab';
import { SugarDissolutionLab } from './unit1/SugarDissolutionLab';
import { SecretBoxLab } from './unit1/BoylesLawLab';
import { OhmsLawLab } from './unit1/OhmsLawLab';
import { PotatoOsmosisLab } from './unit1/PotatoOsmosisLab';
import { UnknownSampleAnalysisLab } from './unit1/UnknownSampleAnalysisLab';
import { SolarCellEfficiencyLab } from './unit1/SolarCellEfficiencyLab';

interface LabProps {
  lessonIndex: number;
  onComplete: () => void;
}

export const Unit1Labs: React.FC<LabProps> = ({ lessonIndex, onComplete }) => {
  switch (lessonIndex) {
    case 0:
      return <GravityFreeFallLab onComplete={onComplete} />;
    case 1:
      return <DensityWaterDisplacementLab onComplete={onComplete} />;
    case 2:
      return <SugarDissolutionLab onComplete={onComplete} />;
    case 3:
      return <SecretBoxLab onComplete={onComplete} />;
    case 4:
      return <OhmsLawLab onComplete={onComplete} />;
    case 5:
      return <PotatoOsmosisLab onComplete={onComplete} />;
    case 6:
      return <UnknownSampleAnalysisLab onComplete={onComplete} />;
    case 7:
      return <SolarCellEfficiencyLab onComplete={onComplete} />;
    default:
      return <div className="text-center p-6 text-slate-400 font-bold">مختبر تحت التطوير أو غير متوفر</div>;
  }
};
