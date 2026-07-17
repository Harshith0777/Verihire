import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function CandidateLogin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      navigate("/candidate/portal");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col justify-center items-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[24px] shadow-xl shadow-slate-200/40 p-8 border border-slate-100"
      >
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </div>
        
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Candidate Login</h1>
          <p className="text-slate-500 mt-2 text-sm">Access your secure AI-proctored assessment portal.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Email Address</label>
            <Input 
              type="email" 
              placeholder="jane@example.com" 
              className="h-12 bg-slate-50 border-slate-200 rounded-xl"
              required
              defaultValue="candidate@example.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Access Code</label>
            <Input 
              type="password" 
              placeholder="Enter your invitation code" 
              className="h-12 bg-slate-50 border-slate-200 rounded-xl"
              required
              defaultValue="veri-12345"
            />
          </div>

          <Button 
            type="submit" 
            disabled={loading}
            className="w-full h-12 rounded-xl bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-semibold transition-all shadow-md shadow-[#2563EB]/20 mt-4"
          >
            {loading ? "Verifying..." : "Enter Portal"} <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </form>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
          <ShieldCheck className="w-4 h-4" />
          <span>Secured by VeriHire AI Integrity</span>
        </div>
      </motion.div>
    </div>
  );
}
