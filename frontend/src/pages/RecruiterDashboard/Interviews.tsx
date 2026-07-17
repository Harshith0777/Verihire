import { Calendar as CalendarIcon, Clock, Video } from "lucide-react";

export default function Interviews() {
  const upcomingInterviews = [
    { candidate: "Alex Rivera", role: "Senior Frontend Engineer", time: "10:00 AM", date: "Today", type: "Technical Sync" },
    { candidate: "Samantha Lee", role: "Product Designer", time: "2:30 PM", date: "Today", type: "Portfolio Review" },
    { candidate: "Marcus Johnson", role: "Data Scientist", time: "11:00 AM", date: "Tomorrow", type: "Culture Fit" }
  ];

  return (
    <div className="p-8 pb-32 max-w-[1400px] mx-auto space-y-8">
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Interviews Schedule</h1>
          <p className="text-slate-500 mt-1">Manage your upcoming candidate interviews.</p>
        </div>
      </div>

      <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden min-h-[500px] flex flex-col md:flex-row">
        
        {/* Placeholder Calendar Sidebar */}
        <div className="w-full md:w-1/3 border-r border-slate-100 p-6 bg-slate-50/30">
          <div className="h-64 bg-white rounded-2xl border border-slate-200 flex flex-col items-center justify-center text-slate-400 mb-6 shadow-sm">
            <CalendarIcon className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm font-medium">Calendar Widget Placeholder</p>
          </div>
          <h3 className="font-bold text-slate-900 mb-4">Filters</h3>
          <div className="space-y-2 text-sm text-slate-600">
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]" />
              Technical Interviews
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]" />
              Culture Fit
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]" />
              Executive Review
            </label>
          </div>
        </div>

        {/* Schedule View */}
        <div className="flex-1 p-6 space-y-6">
          <h3 className="font-bold text-slate-900 text-lg">Upcoming</h3>
          
          <div className="space-y-4">
            {upcomingInterviews.map((interview, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between hover:shadow-md transition-shadow group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex flex-col items-center justify-center text-[#2563EB]">
                    <span className="text-xs font-bold uppercase">{interview.date === "Today" ? "TOD" : "TOM"}</span>
                    <span className="text-[10px] font-medium">{interview.time.split(' ')[0]}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">{interview.candidate}</h4>
                    <p className="text-sm text-slate-500">{interview.type} &bull; {interview.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-slate-500 hidden md:flex items-center gap-1"><Clock className="w-4 h-4"/> 45 min</span>
                  <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                    <Video className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center justify-center h-32 border-2 border-slate-100 text-slate-400 border-dashed rounded-2xl bg-slate-50/50 mt-8">
            <p className="text-sm">No more scheduled interviews for this week.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
