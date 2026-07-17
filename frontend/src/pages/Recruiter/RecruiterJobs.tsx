import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Briefcase, Calendar, MapPin, MoreVertical, CheckCircle, Clock } from "lucide-react";
import api from "../../services/api";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  employment_type: string;
  status: string;
  created_at: string;
}

export default function RecruiterJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await api.get('/jobs');
      setJobs(res.data);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const publishJob = async (id: string) => {
    try {
      await api.put(`/jobs/${id}/status`, { status: "published" });
      fetchJobs();
    } catch (error) {
      console.error("Failed to publish job:", error);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-full pt-20"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Job Openings</h1>
          <p className="text-slate-500">Manage your active listings and drafts.</p>
        </div>
        <Link to="/start-hiring" className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          Create New Job
        </Link>
      </div>

      <div className="grid gap-6">
        {jobs.length === 0 ? (
          <div className="bg-white rounded-xl p-12 border border-slate-200 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No jobs created yet</h3>
            <p className="text-slate-500 mb-6">Create your first job opening to start hiring candidates.</p>
            <Link to="/start-hiring" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium inline-block">
              Create Job
            </Link>
          </div>
        ) : (
          jobs.map(job => (
            <div key={job.id} className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${job.status === 'published' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{job.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(job.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  {job.status === 'published' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
                      <CheckCircle className="w-4 h-4" />
                      Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      Draft
                    </span>
                  )}
                </div>
                
                {job.status === 'draft' && (
                  <button 
                    onClick={() => publishJob(job.id)}
                    className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 text-sm font-medium transition-colors"
                  >
                    Publish
                  </button>
                )}
                
                <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
