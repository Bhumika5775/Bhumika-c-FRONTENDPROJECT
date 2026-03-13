import { Home, Users, Calendar, MessageSquare, CreditCard, Settings, MoreVertical } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white rounded-[70px] px-8 py-4 mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg width="42" height="48" viewBox="0 0 42 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.1459 0.130859L0.305908 10.6909V31.8109L8.72591 36.8009V15.6809L21.0059 8.07086L33.2859 15.6809V36.8009L21.0059 44.4109L13.7159 40.1209V45.1109L21.0059 49.4009L41.6859 36.8009V15.6809L17.1459 0.130859Z" fill="#01F0D0"/>
            <path d="M8.72595 36.801L21.006 44.411L33.286 36.801V15.681L21.006 8.07104L8.72595 15.681V36.801Z" fill="#072635"/>
          </svg>
          <span className="text-xl font-extrabold text-[#072635]">Tech.Care</span>
        </div>

        <nav className="flex items-center gap-6">
          <a href="#" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">
            <Home size={18} />
            <span className="body-emphasized-14pt">Overview</span>
          </a>
          <a href="#" className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#01F0D0] hover:bg-[#00d4b8] transition-colors">
            <Users size={18} />
            <span className="body-emphasized-14pt">Patients</span>
          </a>
          <a href="#" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">
            <Calendar size={18} />
            <span className="body-emphasized-14pt">Schedule</span>
          </a>
          <a href="#" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">
            <MessageSquare size={18} />
            <span className="body-emphasized-14pt">Message</span>
          </a>
          <a href="#" className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">
            <CreditCard size={18} />
            <span className="body-emphasized-14pt">Transactions</span>
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <img
              src="https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=100"
              alt="Dr. Jose Simmons"
              className="w-11 h-11 rounded-full object-cover"
            />
            <div className="text-left">
              <p className="body-emphasized-14pt">Dr. Jose Simmons</p>
              <p className="body-secondary-info-14pt text-xs">General Practitioner</p>
            </div>
          </div>
          <div className="w-px h-10 bg-gray-300"></div>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings size={20} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
