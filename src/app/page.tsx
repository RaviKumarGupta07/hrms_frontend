"use client";

import DashboardWrapper from "@/components/DashboardWrapper";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* ✅ Sidebar */}
      <Sidebar />

      {/* ✅ Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Page Header */}
        <header className="bg-white/70 backdrop-blur-xl shadow-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent animate-fade-in">
               Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-3 text-lg animate-slide-up">
              Organize, manage, and edit your sections with ease 🚀
            </p>
          </div>
        </header>


        {/* Dashboard Content */}
        <main className="flex-1 max-w-7xl mx-auto px-6 py-10 w-full">
          <DashboardWrapper />
        </main>
      </div>
    </div>
  );
}
