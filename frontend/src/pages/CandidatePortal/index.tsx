import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  FileText,
  ClipboardList,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Lock,
  LogOut,
  ChevronRight
} from "lucide-react";

// Mock candidate state — in a real app this comes from the backend
const candidateState = {
  name: "Jane Doe",
  role: "Senior React Engineer",
  company: "TechFlow Inc.",
  steps: [
    { id: "resume", label: "Resume Upload", desc: "Submit your resume for AI analysis.", done: true, path: "/candidate/onboarding" },
    { id: "assessment", label: "Technical Assessment", desc: "Complete the AI-proctored coding assessment.", done: true, path: "/candidate/assessment" },
    { id: "interview", label: "Adaptive AI Interview", desc: "Dynamic follow-up interview based on your assessment.", done: false, path: "/candidate/interview" },
    { id: "complete", label: "Submission Complete", desc: "All stages done. Recruiter review in progress.", done: false, path: null }
  ]
};

export default function CandidatePortal() {
  const navigate = useNavigate();

  const completedCount = candidateState.steps.filter(s => s.done).length;
  const totalCount = candidateState.steps.length;
  const progress = Math.round((completedCount / totalCount) * 100);
  const nextStep = candidateState.steps.find(s => !s.done);

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900">

      {/* Sidebar + Main Layout */}
      <div className="flex h-screen">

        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">VeriHire</span>
            </div>
            <p className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase pl-9">Candidate Portal</p>
          </div>

          <div className="flex-1 p-4 space-y-1">
            {[
              { icon: Sparkles, label: "Dashboard", active: true },
              { icon: FileText, label: "Resume Upload", active: false, path: "/candidate/onboarding" },
              { icon: ClipboardList, label: "Assessment", active: false, path: "/candidate/assessment" },
              { icon: MessageSquare, label: "AI Interview", active: false, path: "/candidate/interview" },
            ].map((item, i) => (
              <button
                key={i}
                onClick={() => item.path && navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  item.active
                    ? "bg-blue-50 text-[#2563EB]"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <item.icon className={`h-5 w-5 ${item.active ? "text-[#2563EB]" : "text-slate-400"}`} />
                {item.label}
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-slate-200 to-slate-300 border border-slate-200 shrink-0 flex items-center justify-center font-bold text-slate-600 text-sm">
                {candidateState.name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-slate-900 truncate">{candidateState.name}</p>
                <p className="text-xs text-slate-500 truncate">{candidateState.role}</p>
              </div>
            </div>
            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="max-w-3xl mx-auto space-y-8">

            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-1">Welcome back, {candidateState.name.split(" ")[0]} 👋</h1>
              <p className="text-slate-500">You are applying for <span className="font-semibold text-slate-800">{candidateState.role}</span> at <span className="font-semibold text-slate-800">{candidateState.company}</span>.</p>
            </div>

            {/* Progress Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-8 rounded-[24px] shadow-xl relative overflow-hidden"
            >
              <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[#2563EB]/20 to-transparent blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Your Progress</p>
                <div className="flex items-end justify-between mb-4">
                  <span className="text-4xl font-black tracking-tighter">{progress}%</span>
                  <span className="text-slate-400 text-sm">{completedCount} of {totalCount} stages complete</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden mb-6">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-full"
                  />
                </div>
                {nextStep && (
                  <Button
                    onClick={() => nextStep.path && navigate(nextStep.path)}
                    className="bg-white text-slate-900 hover:bg-slate-50 rounded-full font-semibold h-10 px-6 shadow-sm"
                  >
                    Continue: {nextStep.label} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
                {!nextStep && (
                  <div className="flex items-center gap-2 text-green-400 font-semibold">
                    <CheckCircle2 className="w-5 h-5" /> All stages complete — awaiting recruiter review.
                  </div>
                )}
              </div>
            </motion.div>

            {/* Stages List */}
            <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">Your Assessment Journey</h2>
                <p className="text-sm text-slate-500 mt-1">Each stage is designed to verify your skills through explainable AI.</p>
              </div>
              <div className="divide-y divide-slate-100">
                {candidateState.steps.map((step, i) => (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`flex items-center justify-between p-6 ${step.path ? "cursor-pointer hover:bg-slate-50/50 transition-colors group" : ""}`}
                    onClick={() => step.path && !step.done && navigate(step.path)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold border-2 ${
                        step.done
                          ? "bg-green-500 border-green-500 text-white"
                          : step === nextStep
                          ? "bg-[#2563EB] border-[#2563EB] text-white animate-pulse"
                          : "bg-slate-100 border-slate-200 text-slate-400"
                      }`}>
                        {step.done ? <CheckCircle2 className="w-5 h-5" /> : <span>{i + 1}</span>}
                      </div>
                      <div>
                        <p className={`font-semibold ${step.done ? "text-slate-500 line-through" : "text-slate-900"}`}>{step.label}</p>
                        <p className="text-sm text-slate-400 mt-0.5">{step.desc}</p>
                      </div>
                    </div>
                    {step.path && !step.done && (
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#2563EB] transition-colors shrink-0" />
                    )}
                    {step.done && <Badge className="bg-green-100 text-green-700 border-none font-medium hover:bg-green-100">Complete</Badge>}
                    {!step.path && !step.done && <Lock className="w-5 h-5 text-slate-300 shrink-0" />}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Anti-Cheat Notice */}
            <div className="flex items-start gap-4 p-5 bg-blue-50 rounded-[20px] border border-blue-100">
              <ShieldCheck className="w-6 h-6 text-[#2563EB] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-900 text-sm">AI Integrity Monitoring Active</p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  All stages use keystroke dynamics, focus-loss tracking, and invisible honeypots to verify authenticity. Results are explainable and reviewable by your recruiter.
                </p>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
