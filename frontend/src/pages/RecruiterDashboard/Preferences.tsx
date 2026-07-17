import { User, Bell, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Preferences() {
  return (
    <div className="p-8 pb-32 max-w-[1000px] mx-auto space-y-8">
      
      <div className="flex justify-between items-center border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Account Preferences</h1>
          <p className="text-slate-500 mt-1">Manage your recruiter profile and notification settings.</p>
        </div>
        <Button className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white shadow-sm font-semibold rounded-full px-6">
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Navigation Sidebar inside Preferences */}
        <div className="col-span-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-50 text-[#2563EB] font-medium rounded-xl transition-colors">
            <User className="w-5 h-5" /> Profile
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 hover:text-slate-900 font-medium rounded-xl transition-colors">
            <Bell className="w-5 h-5" /> Notifications
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 hover:text-slate-900 font-medium rounded-xl transition-colors">
            <Lock className="w-5 h-5" /> Security
          </button>
        </div>

        {/* Content Area */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-[24px] border border-slate-200/60 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Personal Information</h2>
            
            <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
              <div className="w-20 h-20 rounded-full bg-slate-200 border border-slate-300"></div>
              <Button variant="outline" size="sm" className="rounded-full">Change Avatar</Button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">First Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#2563EB]" defaultValue="Jane" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Last Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#2563EB]" defaultValue="Recruiter" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Email Address</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#2563EB]" defaultValue="jane@techflow.inc" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Company / Organization</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#2563EB]" defaultValue="TechFlow Inc." />
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
