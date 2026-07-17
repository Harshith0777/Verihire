import { Link, Outlet, useLocation } from "react-router-dom";
import { Sparkles, Users, Briefcase } from "lucide-react";

export default function RecruiterWorkspace() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900 flex flex-col">
      <header className="h-16 bg-white border-b border-slate-200/60 flex items-center px-6 sticky top-0 z-50">
        <div className="flex items-center gap-2 mr-8">
          <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">VeriHire</span>
        </div>
        
        <nav className="flex items-center gap-6">
          <Link 
            to="/recruiter/start" 
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${location.pathname.includes('/start') ? 'text-[#2563EB]' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <Briefcase className="w-4 h-4" /> Start Hiring
          </Link>
          <Link 
            to="/recruiter/candidates" 
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${location.pathname.includes('/candidates') ? 'text-[#2563EB]' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <Users className="w-4 h-4" /> Candidates
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
