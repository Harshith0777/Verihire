import { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import api from "../../services/api";
import { 
  ArrowLeft, 
  Target, 
  Brain, 
  ShieldAlert, 
  ShieldCheck, 
  ThumbsUp,
  ThumbsDown,
  Loader2,
  CheckCircle,
  XCircle
} from "lucide-react";

export default function CandidateReport() {
  const { id } = useParams(); // candidate_id
  const [searchParams] = useSearchParams();
  const jobId = searchParams.get("job_id");
  const navigate = useNavigate();
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let url = `/report/${id}`;
    if (jobId) {
      url += `?job_id=${jobId}`;
    }
    
    api.get(url)
      .then(res => {
        setReport(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.response?.data?.detail || err.message);
        setLoading(false);
      });
  }, [id, jobId]);

  const handleUpdateStatus = async (status: string) => {
    try {
       // Using api since we need auth token for backend
       await api.put(`/applications/candidate/${id}/job/${jobId}/status`, { status });
       alert(`Candidate ${status}! Application status updated.`);
       navigate("/recruiter/candidates");
    } catch (err: any) {
       console.error(err);
       alert(err.response?.data?.detail || "Failed to update status");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center flex-col text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin mb-4" />
        <p>Loading Hiring Report...</p>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] p-10">
        <Button variant="ghost" onClick={() => navigate("/recruiter/candidates")} className="mb-6 -ml-4 text-slate-500">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Candidates
        </Button>
        <div className="bg-white p-10 rounded-[24px] border border-slate-200 text-center shadow-sm">
          <h2 className="text-xl font-bold mb-2">Report Unavailable</h2>
          <p className="text-slate-500">{error || "No report data found."}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900 pb-32">
      <div className="max-w-5xl mx-auto px-8 pt-10">
        
        <Button variant="ghost" onClick={() => navigate("/recruiter/candidates")} className="mb-6 -ml-4 text-slate-500 hover:text-slate-900">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Candidates
        </Button>

        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Hiring Intelligence Report</h1>
            <p className="text-slate-500">Evidence-based AI evaluation for candidate {id}</p>
          </div>
          <div className="flex gap-4 items-center">
            <Badge className={`px-4 py-1.5 rounded-full font-bold text-sm shadow-sm ${
              report.hiring_recommendation === 'HIRE' 
                ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                : report.hiring_recommendation === 'STRONG_HIRE'
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                  : report.hiring_recommendation === 'NO_HIRE'
                    ? 'bg-red-100 text-red-700 hover:bg-red-200'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}>
              {report.hiring_recommendation.replace('_', ' ')}
            </Badge>
            {jobId && (
              <div className="flex gap-2">
                <Button 
                  onClick={() => handleUpdateStatus('hired')} 
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" /> Hire
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => handleUpdateStatus('rejected')} 
                  className="text-red-600 border-red-200 hover:bg-red-50"
                >
                  <XCircle className="w-4 h-4 mr-2" /> Reject
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Technical Score */}
          <div className="bg-white p-6 rounded-[24px] border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                <Brain className="w-5 h-5 text-[#2563EB]" />
              </div>
              <h3 className="font-semibold text-slate-700">Technical Score</h3>
            </div>
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-1">{report.technical_score}/100</div>
              <p className="text-sm text-slate-500">Based on code execution & reasoning</p>
            </div>
          </div>

          {/* Integrity Score */}
          <div className="bg-white p-6 rounded-[24px] border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${report.integrity_score < 70 ? 'bg-red-50' : 'bg-green-50'}`}>
                {report.integrity_score < 70 
                  ? <ShieldAlert className="w-5 h-5 text-red-500" /> 
                  : <ShieldCheck className="w-5 h-5 text-green-500" />}
              </div>
              <h3 className="font-semibold text-slate-700">Integrity Score</h3>
            </div>
            <div>
              <div className={`text-4xl font-bold mb-1 ${report.integrity_score < 70 ? 'text-red-500' : 'text-slate-900'}`}>
                {report.integrity_score}/100
              </div>
              <p className="text-sm text-slate-500">Proctoring & anomaly detection</p>
            </div>
          </div>

          {/* Confidence Score */}
          <div className="bg-white p-6 rounded-[24px] border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-semibold text-slate-700">AI Confidence</h3>
            </div>
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-1">{report.confidence}%</div>
              <p className="text-sm text-slate-500">Recommendation certainty</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Strengths */}
          <div className="bg-white p-8 rounded-[24px] border border-green-200/50 shadow-sm">
            <h3 className="font-bold flex items-center gap-2 mb-6 text-green-700">
              <ThumbsUp className="w-5 h-5" /> Demonstrated Strengths
            </h3>
            <ul className="space-y-3">
              {report.strengths.map((s: string, i: number) => (
                <li key={i} className="flex gap-3 text-slate-700 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                  {s}
                </li>
              ))}
              {report.strengths.length === 0 && <p className="text-slate-500 text-sm">No notable strengths identified.</p>}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="bg-white p-8 rounded-[24px] border border-red-200/50 shadow-sm">
            <h3 className="font-bold flex items-center gap-2 mb-6 text-red-700">
              <ThumbsDown className="w-5 h-5" /> Identified Weaknesses
            </h3>
            <ul className="space-y-3">
              {report.weaknesses.map((w: string, i: number) => (
                <li key={i} className="flex gap-3 text-slate-700 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                  {w}
                </li>
              ))}
              {report.weaknesses.length === 0 && <p className="text-slate-500 text-sm">No major weaknesses identified.</p>}
            </ul>
          </div>
        </div>

        {/* Evidence Log */}
        <div className="bg-white p-8 rounded-[24px] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-xl mb-4">Detailed Evidence</h3>
          <div className="bg-slate-50 p-6 rounded-xl text-slate-700 text-sm leading-relaxed whitespace-pre-wrap border border-slate-100">
            {report.evidence}
          </div>
        </div>

      </div>
    </div>
  );
}
