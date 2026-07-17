import { Link, Outlet, useLocation } from "react-router-dom";
import { Sparkles, LayoutDashboard, Briefcase, Users, FileText } from "lucide-react";

export default function RecruiterLayout() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname.includes(path) ? 'text-[#2563EB] font-bold' : 'text-slate-500 hover:text-slate-900';
  };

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
          <Link to="/recruiter/dashboard" className={`flex items-center gap-2 text-sm transition-colors ${isActive('/dashboard')}`}>
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </Link>
          <Link to="/recruiter/jobs" className={`flex items-center gap-2 text-sm transition-colors ${isActive('/jobs')}`}>
            <Briefcase className="w-4 h-4" /> Jobs
          </Link>
          <Link to="/recruiter/applicants" className={`flex items-center gap-2 text-sm transition-colors ${isActive('/applicants')}`}>
            <Users className="w-4 h-4" /> Applicants
          </Link>
          <Link to="/recruiter/report" className={`flex items-center gap-2 text-sm transition-colors ${isActive('/report')}`}>
            <FileText className="w-4 h-4" /> Reports
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}