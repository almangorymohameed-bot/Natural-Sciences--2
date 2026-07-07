import React from 'react';
import { WorkMeasurementLab } from './unit2/WorkMeasurementLab';
import { InclinedPlaneLab } from './unit2/InclinedPlaneLab';
import { MachineEfficiencyLab } from './unit2/MachineEfficiencyLab';
import { PulleySystemsLab } from './unit2/PulleySystemsLab';
import { LeverPrinciplesLab } from './unit2/LeverPrinciplesLab';
import { WheelAndAxleLab } from './unit2/WheelAndAxleLab';
import { WedgeForceLab } from './unit2/WedgeForceLab';
import { ScrewHoldingLab } from './unit2/ScrewHoldingLab';

interface LabProps {
  lessonIndex: number;
  onComplete: () => void;
}

export const Unit2Labs: React.FC<LabProps> = ({ lessonIndex, onComplete }) => {
  switch (lessonIndex) {
    case 0:
      return <WorkMeasurementLab onComplete={onComplete} />;
    case 1:
      return <InclinedPlaneLab onComplete={onComplete} />;
    case 2:
      // Ideal Vs Real
      return <MachineEfficiencyLab onComplete={onComplete} />;
    case 3:
      return <PulleySystemsLab onComplete={onComplete} />;
    case 4:
      return <LeverPrinciplesLab onComplete={onComplete} />;
    case 5:
      return <WheelAndAxleLab onComplete={onComplete} />;
    case 6:
      return <WedgeForceLab onComplete={onComplete} />;
    case 7:
      return <ScrewHoldingLab onComplete={onComplete} />;
    default:
      return <div className="text-center p-6 text-slate-400">مختبر تحت التطوير</div>;
  }
};
