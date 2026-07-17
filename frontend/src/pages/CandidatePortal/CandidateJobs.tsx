import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Briefcase, MapPin, Search } from "lucide-react";
import api from "../../services/api";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  employment_type: string;
  experience_level: string;
  created_at: string;
}

export default function CandidateJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPublicJobs();
  }, []);

  const fetchPublicJobs = async () => {
    try {
      setLoading(true);
      const res = await api.get('/jobs/public');
      setJobs(res.data);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = (jobId: string) => {
    navigate(`/candidate/onboarding?job_id=${jobId}`);
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen bg-[#FAFAFA]"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900">
      <header className="h-16 bg-white border-b border-slate-200/60 flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-xs">VH</span>
          </div>
          <span className="font-bold text-lg tracking-tight">VeriHire Jobs</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/candidate/portal" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            My Applications
          </Link>
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-sm font-medium text-slate-600">
            Me
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-8">
        <div className="text-center py-12 mb-8">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Find Your Next Great Role</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Discover roles tailored to your skills. Apply in seconds and prove your abilities with our AI-driven assessments.
          </p>
          
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by job title, company, or keywords..." 
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-lg"
            />
          </div>
        </div>

        <div className="grid gap-6">
          {jobs.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center">
              <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">No active jobs right now</h3>
              <p className="text-slate-500">Check back soon for new opportunities.</p>
            </div>
          ) : (
            jobs.map(job => (
              <div key={job.id} className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-lg transition-all hover:border-indigo-100 group">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors">
                    <Briefcase className="w-8 h-8 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{job.title}</h2>
                    <div className="text-lg font-medium text-slate-700 mb-3">{job.company}</div>
                    
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-100 text-slate-600 text-sm font-medium">
                        <MapPin className="w-4 h-4" /> {job.location}
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-md bg-slate-100 text-slate-600 text-sm font-medium">
                        {job.employment_type}
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-md bg-slate-100 text-slate-600 text-sm font-medium">
                        {job.experience_level}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-4 shrink-0">
                  <span className="text-sm font-medium text-slate-400">
                    Posted {new Date(job.created_at).toLocaleDateString()}
                  </span>
                  <button 
                    onClick={() => handleApply(job.id)}
                    className="w-full md:w-auto px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 hover:shadow-md hover:shadow-indigo-500/20 transition-all active:scale-[0.98]"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
