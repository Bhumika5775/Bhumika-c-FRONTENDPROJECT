import { Search, MoreHorizontal } from 'lucide-react';
import type { Patient } from '../types/patient';

interface PatientListProps {
  patients: Patient[];
  selectedPatient: Patient | null;
  onSelectPatient: (patient: Patient) => void;
}

export default function PatientList({ patients, selectedPatient, onSelectPatient }: PatientListProps) {
  return (
    <div className="bg-white rounded-2xl p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="card-title-24pt">Patients</h2>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Search size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2">
        {patients.map((patient) => {
          const isSelected = selectedPatient?.name === patient.name;
          return (
            <button
              key={patient.name}
              onClick={() => onSelectPatient(patient)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${
                isSelected ? 'bg-[#D8FCF7]' : 'hover:bg-gray-50'
              }`}
            >
              <img
                src={patient.profile_picture}
                alt={patient.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1 text-left">
                <p className="body-emphasized-14pt">{patient.name}</p>
                <p className="body-secondary-info-14pt text-xs">
                  {patient.gender}, {patient.age}
                </p>
              </div>
              <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                <MoreHorizontal size={18} />
              </button>
            </button>
          );
        })}
      </div>
    </div>
  );
}
