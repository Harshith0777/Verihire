import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, ArrowRight, Loader2, Target } from "lucide-react";

export default function Reports() {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/candidates")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          // Filter only candidates that have completed reports or use demo
          setCandidates(data);
        } else {
          setCandidates([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch reports", err);
        setCandidates([]);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-64px)] text-slate-500">
        <Loader2 className="w-6 h-6 animate-spin mr-2" /> Loading reports...
      </div>
    );
  }

  // Show only action required or completed evaluation for the reports page
  const reportCandidates = candidates.filter(c => 
    c.status === "Action Required" || c.status === "Evaluation Complete"
  );

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Hiring Reports</h1>
          <p className="text-slate-500">Review AI-generated evidence and recommendations</p>
        </div>
      </div>

      <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden">
        {reportCandidates.length === 0 ? (
          <div className="py-20 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-6 h-6 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-1">No reports available yet</h3>
            <p className="text-slate-500 mb-6">Candidates need to complete their AI interviews first.</p>
            <Button asChild className="bg-[#2563EB] hover:bg-[#1d4ed8] rounded-full">
              <Link to="/recruiter/candidates">View All Candidates</Link>
            </Button>
          </div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 bg-slate-50/50 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Candidate</th>
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium">AI Match Score</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reportCandidates.map((candidate, i) => (
                <tr 
                  key={i} 
                  className="bg-white hover:bg-slate-50/50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/recruiter/candidates/${candidate.id}`)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={candidate.avatar} alt={candidate.name} className="w-8 h-8 rounded-full bg-slate-200" />
                      <p className="font-semibold text-slate-900">{candidate.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-700">{candidate.role}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-[#2563EB]" />
                      <span className="font-bold text-slate-900">{candidate.match_score}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={`font-medium ${
                      candidate.status === 'Action Required' ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' :
                      'bg-green-100 text-green-700 hover:bg-green-200'
                    } border-none`}>
                      {candidate.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="h-7 text-xs text-[#2563EB] hover:bg-blue-50">
                      View Report <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
