import { useState, useEffect } from 'react';
import Header from './components/Header';
import PatientList from './components/PatientList';
import BloodPressureChart from './components/BloodPressureChart';
import DiagnosticCards from './components/DiagnosticCards';
import PatientProfile from './components/PatientProfile';
import DiagnosticList from './components/DiagnosticList';
import LabResults from './components/LabResults';
import { fetchPatients } from './services/api';
import type { Patient } from './types/patient';

function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPatients = async () => {
      try {
        setLoading(true);
        const data = await fetchPatients();
        setPatients(data);

        const jessica = data.find(p => p.name === 'Jessica Taylor');
        if (jessica) {
          setSelectedPatient(jessica);
        }
      } catch (err) {
        setError('Failed to load patient data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadPatients();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F6F6F6] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#01F0D0] mx-auto mb-4"></div>
          <p className="body-regular-14">Loading patient data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F6F6F6] flex items-center justify-center">
        <div className="text-center">
          <p className="body-emphasized-14pt text-red-600 mb-2">Error</p>
          <p className="body-regular-14">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F6F6] p-4 md:p-6">
      <Header />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-3">
          <PatientList
            patients={patients}
            selectedPatient={selectedPatient}
            onSelectPatient={setSelectedPatient}
          />
        </aside>

        <main className="lg:col-span-6">
          {selectedPatient && (
            <>
              <BloodPressureChart diagnosisHistory={selectedPatient.diagnosis_history} />
              <DiagnosticCards diagnosisHistory={selectedPatient.diagnosis_history} />
              <DiagnosticList patient={selectedPatient} />
            </>
          )}
        </main>

        <aside className="lg:col-span-3">
          {selectedPatient && (
            <>
              <PatientProfile patient={selectedPatient} />
              <LabResults patient={selectedPatient} />
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

export default App;
