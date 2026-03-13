import { Download } from 'lucide-react';
import type { Patient } from '../types/patient';

interface LabResultsProps {
  patient: Patient;
}

export default function LabResults({ patient }: LabResultsProps) {
  return (
    <div className="bg-white rounded-2xl p-5 mt-5">
      <h3 className="card-title-24pt mb-6">Lab Results</h3>

      <div className="space-y-3 max-h-[300px] overflow-y-auto">
        {patient.lab_results.map((result, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-3 px-4 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <span className="body-regular-14">{result.test_name}</span>
            <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
              <Download size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
