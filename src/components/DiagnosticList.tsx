import type { Patient } from '../types/patient';

interface DiagnosticListProps {
  patient: Patient;
}

export default function DiagnosticList({ patient }: DiagnosticListProps) {
  return (
    <div className="bg-white rounded-2xl p-5 mt-5">
      <h3 className="card-title-24pt mb-6">Diagnostic List</h3>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 rounded-lg">
              <th className="text-left py-3 px-4 body-emphasized-14pt">Problem/Diagnosis</th>
              <th className="text-left py-3 px-4 body-emphasized-14pt">Description</th>
              <th className="text-left py-3 px-4 body-emphasized-14pt">Status</th>
            </tr>
          </thead>
          <tbody>
            {patient.diagnostic_list.map((item, index) => (
              <tr key={index} className="border-b border-gray-100 last:border-0">
                <td className="py-4 px-4 body-regular-14">{item.name}</td>
                <td className="py-4 px-4 body-regular-14">{item.description}</td>
                <td className="py-4 px-4 body-regular-14">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
