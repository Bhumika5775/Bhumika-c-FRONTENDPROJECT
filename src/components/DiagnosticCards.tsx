import { Wind, Thermometer, Heart } from 'lucide-react';
import type { DiagnosisHistory } from '../types/patient';

interface DiagnosticCardsProps {
  diagnosisHistory: DiagnosisHistory[];
}

export default function DiagnosticCards({ diagnosisHistory }: DiagnosticCardsProps) {
  const latestDiagnosis = diagnosisHistory[diagnosisHistory.length - 1];

  if (!latestDiagnosis) return null;

  const cards = [
    {
      icon: Wind,
      title: 'Respiratory Rate',
      value: `${latestDiagnosis.respiratory_rate.value} bpm`,
      status: latestDiagnosis.respiratory_rate.levels,
      bgColor: 'bg-[#E0F3FA]',
      iconColor: 'text-[#072635]',
    },
    {
      icon: Thermometer,
      title: 'Temperature',
      value: `${latestDiagnosis.temperature.value}°F`,
      status: latestDiagnosis.temperature.levels,
      bgColor: 'bg-[#FFE6E9]',
      iconColor: 'text-[#072635]',
    },
    {
      icon: Heart,
      title: 'Heart Rate',
      value: `${latestDiagnosis.heart_rate.value} bpm`,
      status: latestDiagnosis.heart_rate.levels,
      bgColor: 'bg-[#FFE6F1]',
      iconColor: 'text-[#072635]',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
      {cards.map((card) => (
        <div key={card.title} className={`${card.bgColor} rounded-xl p-5`}>
          <div className={`${card.iconColor} mb-3`}>
            <card.icon size={80} strokeWidth={1.5} />
          </div>
          <h3 className="body-regular-14 mb-2">{card.title}</h3>
          <p className="text-3xl font-extrabold text-[#072635] mb-2">{card.value}</p>
          <p className="body-secondary-info-14pt">{card.status}</p>
        </div>
      ))}
    </div>
  );
}
