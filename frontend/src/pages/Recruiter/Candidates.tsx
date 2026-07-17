import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, ChevronRight } from "lucide-react";

export default function CandidatesDirectory() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/applications", {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const mapped = data.map(app => ({
            id: app.candidate_id, // we might want candidate_id or application_id, let's use candidate_id for report
            name: app.candidate.full_name,
            role: app.job.title,
            match_score: 85, // mock for now, or fetch from resume match
            status: app.status,
            applied: new Date(app.created_at).toLocaleDateString(),
            avatar: "https://i.pravatar.cc/150?u=" + app.candidate.user_id,
            job_id: app.job_id
          }));
          setCandidates(mapped);
        } else {
          console.error("API did not return an array", data);
          setCandidates([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch candidates", err);
        setLoading(false);
      });
  }, []);

  const filteredCandidates = candidates.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-full bg-[#FAFAFA] font-sans text-slate-900 pb-32">
      <div className="max-w-7xl mx-auto px-8 pt-10">
        
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Candidates Directory</h1>
            <p className="text-slate-500">Manage and review all your applicants across roles.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          
          {/* Toolbar */}
          <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
            <div className="relative w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search candidates by name or role..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all"
              />
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" className="text-slate-600 bg-white border-slate-300 gap-2">
                <Filter className="w-4 h-4" /> Filter
              </Button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <th className="px-6 py-4 font-semibold">Candidate</th>
                  <th className="px-6 py-4 font-semibold">Role</th>
                  <th className="px-6 py-4 font-semibold">Match Score</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Applied</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCandidates.map((candidate) => (
                  <tr 
                    key={candidate.id + candidate.job_id} 
                    onClick={() => navigate(`/recruiter/candidates/${candidate.id}?job_id=${candidate.job_id}`)}
                    className="hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={candidate.avatar} alt={candidate.name} className="w-10 h-10 rounded-full bg-slate-200 object-cover border border-slate-200" />
                        <span className="font-semibold text-slate-900 group-hover:text-[#2563EB] transition-colors">{candidate.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{candidate.role}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${candidate.match_score >= 90 ? 'text-green-600' : candidate.match_score >= 80 ? 'text-blue-600' : 'text-slate-600'}`}>
                          {candidate.match_score}%
                        </span>
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${candidate.match_score >= 90 ? 'bg-green-500' : candidate.match_score >= 80 ? 'bg-[#2563EB]' : 'bg-slate-400'}`} 
                            style={{ width: `${candidate.match_score}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className={`
                        ${candidate.status === 'Action Required' ? 'border-amber-200 bg-amber-50 text-amber-700' : ''}
                        ${candidate.status === 'Under Review' ? 'border-blue-200 bg-blue-50 text-blue-700' : ''}
                        ${candidate.status === 'Assessment pending' ? 'border-slate-200 bg-slate-50 text-slate-600' : ''}
                      `}>
                        {candidate.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">{candidate.applied}</td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-700">
                        <ChevronRight className="w-5 h-5" />
                      </Button>
                    </td>
                  </tr>
                ))}
                
                {loading && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                      Loading candidates...
                    </td>
                  </tr>
                )}
                
                {!loading && filteredCandidates.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                      No candidates found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
        </div>
      </div>
    </div>
  );
}
