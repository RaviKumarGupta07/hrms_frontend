import { Bell, Home, User, Mail, Users, DollarSign, Briefcase, MessageSquare, BarChart } from "lucide-react";

const DemoDashboard: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-60 bg-indigo-700 text-white flex flex-col">
        <div className="p-6 font-bold text-xl">MyCompany</div>
        <nav className="flex-1 px-4 space-y-4">
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-600 p-2 rounded">
            <Home size={18} /> <span>Home</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-600 p-2 rounded">
            <User size={18} /> <span>Me</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-600 p-2 rounded">
            <Mail size={18} /> <span>Inbox</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-600 p-2 rounded">
            <Users size={18} /> <span>My Team</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-600 p-2 rounded">
            <DollarSign size={18} /> <span>Finances</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-600 p-2 rounded">
            <Briefcase size={18} /> <span>Org</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-600 p-2 rounded">
            <MessageSquare size={18} /> <span>Engage</span>
          </a>
          <a href="#" className="flex items-center space-x-3 hover:bg-indigo-600 p-2 rounded">
            <BarChart size={18} /> <span>Performance</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="flex justify-between items-center bg-white shadow px-6 py-4">
          <input
            type="text"
            placeholder="Search employees or actions..."
            className="w-1/2 border rounded px-3 py-2 text-sm"
          />
          <div className="flex items-center space-x-6">
            <Bell className="text-gray-600" />
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className="w-8 h-8 rounded-full"
            />
          </div>
        </header>

        {/* Dashboard Cards */}
        <section className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto">
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold">Holidays</h2>
            <p className="text-sm text-gray-500">Gandhi Jayanthi - Oct 2, 2025</p>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold">On Leave Today</h2>
            <p className="text-sm text-gray-500">Surya...</p>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold">Working Remotely</h2>
            <p className="text-sm text-gray-500">Everyone is at office!</p>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold">Time Today</h2>
            <p className="text-lg font-bold text-indigo-600">07:50 PM</p>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold">Birthdays</h2>
            <p className="text-sm text-gray-500">No birthdays today</p>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold">Announcements</h2>
            <p className="text-sm text-gray-500">No announcements</p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DemoDashboard;
