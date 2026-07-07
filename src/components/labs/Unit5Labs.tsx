import React from 'react';
import { PhotosynthesisElodeaLab } from './unit5/PhotosynthesisElodeaLab';
import { PhotosynthesisVsRespirationLab } from './unit5/PhotosynthesisVsRespirationLab';
import { XylemWaterTransportLab } from './unit5/XylemWaterTransportLab';
import { PhloemFoodTransportLab } from './unit5/PhloemFoodTransportLab';
import { CellStainingLab } from './unit5/CellStainingLab';

interface LabProps {
  lessonIndex: number;
  onComplete: () => void;
}

export const Unit5Labs: React.FC<LabProps> = ({ lessonIndex, onComplete }) => {
  switch (lessonIndex) {
    case 0:
      // 5-1: البناء الضوئي في النبات
      return <PhotosynthesisElodeaLab onComplete={onComplete} showExtendedFactors={false} />;
    case 1:
      // 5-2: العلاقة بين التمثيل الضوئي والتنفس
      return <PhotosynthesisVsRespirationLab onComplete={onComplete} />;
    case 2:
      // 5-3: العوامل المؤثرة على عملية التمثيل الضوئي
      return <PhotosynthesisElodeaLab onComplete={onComplete} showExtendedFactors={true} />;
    case 3:
      // 5-4: نقل الماء والأملاح في النبات
      return <XylemWaterTransportLab onComplete={onComplete} />;
    case 4:
      // 5-5: نقل الغذاء في النبات
      return <PhloemFoodTransportLab onComplete={onComplete} />;
    case 5:
      // 5-6: تركيب أجزاء النقل في النبات (الفحص المجهري الملون لأجزاء النبات)
      return <CellStainingLab onComplete={onComplete} />;
    default:
      return <div className="text-center p-6 text-slate-400">مختبر البناء الضوئي والنقل تحت التطوير</div>;
  }
};
