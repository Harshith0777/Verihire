import { useState, useEffect } from "react";
import { Users, Filter, Search, ChevronRight } from "lucide-react";
import api from "../../services/api";

interface Candidate {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
}

interface Job {
  id: string;
  title: string;
  company: string;
}

interface Application {
  id: string;
  job_id: string;
  candidate_id: string;
  status: string;
  created_at: string;
  job: Job;
  candidate: Candidate;
}

export default function RecruiterApplicants() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await api.get('/applications');
      setApplications(res.data);
    } catch (error) {
      console.error("Failed to fetch applications:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'applied': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'assessment_pending': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'assessment_completed': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'interviewing': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'evaluated': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'hired': return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-full pt-20"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Applicants Pipeline</h1>
          <p className="text-slate-500">Track candidates across all your job postings.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search candidates..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="py-4 px-6 font-semibold text-slate-600 text-sm">Candidate</th>
              <th className="py-4 px-6 font-semibold text-slate-600 text-sm">Applied For</th>
              <th className="py-4 px-6 font-semibold text-slate-600 text-sm">Date Applied</th>
              <th className="py-4 px-6 font-semibold text-slate-600 text-sm">Stage</th>
              <th className="py-4 px-6 font-semibold text-slate-600 text-sm text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-slate-500">
                  <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p>No applicants found yet.</p>
                </td>
              </tr>
            ) : (
              applications.map((app) => (
                <tr key={app.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                        {app.candidate.full_name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{app.candidate.full_name}</div>
                        <div className="text-sm text-slate-500">{app.candidate.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-medium text-slate-700">{app.job.title}</div>
                  </td>
                  <td className="py-4 px-6 text-slate-500 text-sm">
                    {new Date(app.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border uppercase tracking-wider ${getStatusColor(app.status)}`}>
                      {app.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-medium text-sm transition-colors">
                      View Profile <ChevronRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
