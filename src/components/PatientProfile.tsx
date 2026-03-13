import { Calendar, User, Phone, ShieldAlert, Download } from 'lucide-react';
import type { Patient } from '../types/patient';

interface PatientProfileProps {
  patient: Patient;
}

export default function PatientProfile({ patient }: PatientProfileProps) {
  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex flex-col items-center text-center mb-6">
        <img
          src={patient.profile_picture}
          alt={patient.name}
          className="w-48 h-48 rounded-full object-cover mb-4"
        />
        <h2 className="card-title-24pt">{patient.name}</h2>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3 py-3">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <Calendar size={20} />
          </div>
          <div className="flex-1">
            <p className="body-emphasized-14pt">Date Of Birth</p>
            <p className="body-regular-14">{patient.date_of_birth}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 py-3">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <User size={20} />
          </div>
          <div className="flex-1">
            <p className="body-emphasized-14pt">Gender</p>
            <p className="body-regular-14">{patient.gender}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 py-3">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <Phone size={20} />
          </div>
          <div className="flex-1">
            <p className="body-emphasized-14pt">Contact Info.</p>
            <p className="body-regular-14">{patient.phone_number}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 py-3">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <Phone size={20} />
          </div>
          <div className="flex-1">
            <p className="body-emphasized-14pt">Emergency Contacts</p>
            <p className="body-regular-14">{patient.emergency_contact}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 py-3">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <ShieldAlert size={20} />
          </div>
          <div className="flex-1">
            <p className="body-emphasized-14pt">Insurance Provider</p>
            <p className="body-regular-14">{patient.insurance_type}</p>
          </div>
        </div>
      </div>

      <button className="w-full mt-6 bg-[#01F0D0] hover:bg-[#00d4b8] text-[#072635] py-3 px-6 rounded-full body-emphasized-14pt transition-colors flex items-center justify-center gap-2">
        <span>Show All Information</span>
      </button>
    </div>
  );
}
