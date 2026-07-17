import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../../services/api";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { UploadCloud, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";

export default function CandidateOnboarding() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const [searchParams] = useSearchParams();
  const jobId = searchParams.get("job_id");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    if (!jobId) {
      alert("No job selected. Please apply from the jobs board.");
      return;
    }
    
    setUploading(true);
    
    try {
      // 1. Create Application
      await api.post('/applications', { job_id: jobId });

      // 2. Upload Resume
      const formData = new FormData();
      formData.append("file", file);
      formData.append("job_id", jobId);
      
      // Assume CandidateOnboarding is rendered by a logged in user in this context,
      // wait, resume upload might not use `api` wrapper if it's direct fetch.
      // Let's use `api.post` for the form data to ensure auth headers are included.
      await api.post("/resume/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      
      setUploading(false);
      setUploaded(true);
    } catch (err) {
      console.error(err);
      alert("Upload or application failed. Please try again.");
      setUploading(false);
    }
  };

  if (!jobId) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 text-center">
         <h1 className="text-2xl font-bold text-slate-800">Invalid Application Link</h1>
         <p className="text-slate-500 mt-2">Missing job ID. Please go back to the Jobs Board.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl bg-white rounded-[32px] p-10 shadow-xl border border-slate-200/60"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Upload Your Resume</h1>
          <p className="text-slate-500 text-lg">VeriHire uses AI to verify your skills. Let's start with your resume to build a baseline.</p>
        </div>

        {!uploaded ? (
          <div className="space-y-8">
            <div className="border-2 border-dashed border-slate-300 rounded-3xl p-12 flex flex-col items-center justify-center bg-slate-50 relative transition-colors hover:bg-slate-100 hover:border-slate-400">
              <input 
                type="file" 
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <UploadCloud className="w-16 h-16 text-slate-400 mb-6" />
              <p className="text-slate-700 font-semibold text-lg mb-2">
                {file ? file.name : "Drag and drop your resume here"}
              </p>
              <p className="text-slate-500 text-sm">
                {file ? "Click to change file" : "or click to browse from your computer (PDF, DOCX)"}
              </p>
            </div>

            <Button 
              onClick={handleUpload}
              disabled={!file || uploading}
              className="w-full h-14 text-lg font-bold bg-[#2563EB] hover:bg-[#1d4ed8] text-white rounded-xl shadow-lg shadow-[#2563EB]/20 flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
            >
              {uploading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing Resume...
                </>
              ) : "Upload & Continue"}
            </Button>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-8"
          >
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Resume Uploaded Successfully!</h2>
              <p className="text-slate-500">We've extracted your skills and generated your personalized assessment.</p>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-2xl flex items-start gap-4 text-left border border-blue-100">
              <ShieldCheck className="w-8 h-8 text-[#2563EB] shrink-0" />
              <div>
                <h4 className="font-semibold text-slate-900">Next Step: Technical Assessment</h4>
                <p className="text-sm text-slate-600 mt-1">This is an AI-proctored environment. Please ensure you are in a quiet place before starting.</p>
              </div>
            </div>

            <Button 
              onClick={() => navigate(`/candidate/assessment${jobId ? `?job_id=${jobId}` : ''}`)}
              className="w-full h-14 text-lg font-bold bg-[#2563EB] hover:bg-[#1d4ed8] text-white rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
            >
              Take Assessment <ArrowRight className="w-5 h-5" />
            </Button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
