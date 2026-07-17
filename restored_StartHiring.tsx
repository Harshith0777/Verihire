import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, Bot, FileText, Brain, ShieldCheck, 
  ArrowRight, CheckCircle2, Terminal, ShieldAlert, ShieldX
} from "lucide-react";

export default function StartHiring() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"idle" | "analyzing" | "results">("idle");
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);

  const loadingSteps = [
    "Analyzing Job Description...",
    "Extracting Required Skills...",
    "Understanding Role Complexity...",
    "Generating Personalized Technical Assessment...",
    "Designing Adaptive AI Interview...",
    "Preparing Hiring Pipeline..."
  ];

  useEffect(() => {
    if (step === "analyzing") {
      const interval = setInterval(() => {
        setLoadingStepIndex((prev) => {
          if (prev < loadingSteps.length - 1) return prev + 1;
          clearInterval(interval);
          setTimeout(() => setStep("results"), 800);
          return prev;
        });
      }, 700);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleAnalyze = () => {
    setStep("analyzing");
    setLoadingStepIndex(0);
  };

  const handlePublish = () => {
    navigate("/recruiter/dashboard");
  };

  const stagger = {
    animate: { transition: { staggerChildren: 0.1 } }
  };
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900 pb-24">
      {/* SECTION 1: HERO CARD (IDLE STATE) */}
      {step === "idle" && (
        <main className="max-w-4xl mx-auto pt-16 px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[32px] p-10 text-white shadow-2xl relative overflow-hidden border border-slate-700/50">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay"></div>
              <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-[100px] pointer-events-none"></div>
              
              <div className="relative z-10 max-w-2xl">
                <Badge className="bg-white/10 text-white hover:bg-white/20 border-none mb-6 px-3 py-1 rounded-full text-xs font-medium tracking-wide">VeriHire AI Pipeline</Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-tight">Create an AI Hiring Pipeline</h1>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                  Paste your job description and VeriHire automatically builds a complete AI-powered hiring pipeline that verifies candidate skills instead of relying only on resumes.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-200/60 p-8 md:p-10 shadow-xl shadow-slate-200/40 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2.5">
                  <label className="text-sm font-semibold text-slate-700">Job Title</label>
                  <Input placeholder="e.g. Senior Full Stack Engineer" className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4 focus-visible:ring-[#2563EB]/20" defaultValue="Senior React Engineer" />
                </div>
                <div className="space-y-2.5">
                  <label className="text-sm font-semibold text-slate-700">Company</label>
                  <Input placeholder="e.g. Acme Corp" className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4 focus-visible:ring-[#2563EB]/20" defaultValue="TechFlow Inc." />
                </div>
                <div className="space-y-2.5">
                  <label className="text-sm font-semibold text-slate-700">Experience</label>
                  <Input placeholder="e.g. 5+ Years" className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4 focus-visible:ring-[#2563EB]/20" defaultValue="5+ Years" />
                </div>
              </div>
              
              <div className="space-y-2.5">
                <label className="text-sm font-semibold text-slate-700">Job Description</label>
                <textarea 
                  className="w-full h-[240px] p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-[#2563EB]/10 focus:border-[#2563EB]/40 resize-none transition-all placeholder:text-slate-400"
                  placeholder="Paste the full job description here..."
                  defaultValue="We are seeking an experienced React developer to join our core product team. You will be responsible for architecting high-performance components, mentoring junior developers, and ensuring scalable state management across the application."
                />
              </div>

              <Button 
                onClick={handleAnalyze}
                size="lg" 
                className="w-full h-14 rounded-xl text-base font-semibold bg-[#2563EB] hover:bg-[#1d4ed8] text-white shadow-lg shadow-[#2563EB]/25 transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" /> Analyze with AI
              </Button>
            </div>
          </motion.div>
        </main>
      )}

      {/* LOADING STATE */}
      {step === "analyzing" && (
        <main className="min-h-screen flex items-center justify-center -mt-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="flex flex-col items-center justify-center max-w-md text-center"
          >
            <div className="relative w-32 h-32 mb-10">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#2563EB] to-[#7C3AED] rounded-[24px] blur-2xl opacity-40 animate-pulse"></div>
              <div className="relative w-full h-full bg-white rounded-[24px] flex items-center justify-center shadow-2xl border border-slate-100 rotate-3 transition-transform hover:rotate-0">
                <Sparkles className="w-12 h-12 text-[#2563EB] animate-bounce" />
              </div>
            </div>
            
            <div className="h-16 relative w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={loadingStepIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 flex flex-col items-center justify-center"
                >
                  <p className="text-sm font-bold text-slate-400 tracking-widest uppercase mb-2">Step {loadingStepIndex + 1} of {loadingSteps.length}</p>
                  <h2 className="text-xl font-semibold text-slate-800">{loadingSteps[loadingStepIndex]}</h2>
                </motion.div>
              </AnimatePresence>
            </div>
            
            <div className="w-full max-w-[240px] h-1.5 bg-slate-100 rounded-full mt-8 overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${((loadingStepIndex + 1) / loadingSteps.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>
        </main>
      )}

      {/* RESULTS STATE */}
      {step === "results" && (
        <main className="max-w-4xl mx-auto pt-16 px-6 space-y-16">
          
          <motion.div initial="initial" animate="animate" variants={stagger} className="text-center max-w-2xl mx-auto mb-16">
            <motion.div variants={fadeIn} className="w-16 h-16 mx-auto bg-green-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm rotate-3">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-4xl font-bold tracking-tight mb-4">Hiring Pipeline Ready</motion.h1>
            <motion.p variants={fadeIn} className="text-slate-500 text-lg">VeriHire AI has successfully analyzed the role and constructed a comprehensive assessment and interview pipeline.</motion.p>
          </motion.div>

          {/* AI Job Intelligence */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-xl font-bold flex items-center gap-2 mb-6">
              <Brain className="w-5 h-5 text-[#2563EB]" /> AI Job Intelligence
            </motion.h2>
            <div className="bg-white rounded-[32px] border border-slate-200/60 p-8 shadow-sm space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Role Level</p>
                  <p className="font-bold text-slate-900">Senior</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Experience</p>
                  <p className="font-bold text-slate-900">5+ Years</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Difficulty</p>
                  <p className="font-bold text-slate-900">Advanced</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Est. Time</p>
                  <p className="font-bold text-slate-900">45 Mins</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">AI Confidence</p>
                  <p className="font-bold text-[#2563EB]">98%</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6 space-y-6">
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-3">Required Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {["React", "TypeScript", "Node.js", "REST APIs", "State Management"].map(skill => (
                      <Badge key={skill} className="bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100 rounded-lg px-3 py-1.5 text-sm font-medium">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-3">Preferred Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {["Docker", "AWS", "Next.js", "Testing"].map(skill => (
                      <Badge key={skill} variant="secondary" className="bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100 rounded-lg px-3 py-1.5 text-sm font-medium">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* AI GENERATED ASSESSMENT */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-xl font-bold flex items-center gap-2 mb-6">
              <Terminal className="w-5 h-5 text-[#2563EB]" /> Personalized Technical Assessment
            </motion.h2>
            <div className="bg-white rounded-[32px] border border-slate-200/60 p-8 shadow-sm space-y-6">
              <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 border border-blue-100 px-3 py-1 rounded-lg font-medium mb-2">Generated specifically for this Job Description</Badge>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Coding Challenge", diff: "Advanced", time: "15 min", topics: "React Render Cycle, State" },
                  { title: "Debugging Challenge", diff: "Hard", time: "10 min", topics: "Race Conditions, Async" },
                  { title: "Technical MCQs", diff: "Medium", time: "5 min", topics: "TypeScript, Node.js basics" },
                  { title: "Scenario Based Question", diff: "Advanced", time: "15 min", topics: "Architecture, Scalability" }
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeIn} className="p-5 border border-slate-100 bg-slate-50/50 rounded-[20px] flex flex-col justify-between">
                    <p className="font-bold text-slate-900 mb-4">{item.title}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Difficulty</span>
                        <span className="font-semibold text-slate-700">{item.diff}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Estimated Time</span>
                        <span className="font-semibold text-slate-700">{item.time}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Topics</span>
                        <span className="font-semibold text-slate-700 text-right">{item.topics}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* ADAPTIVE AI INTERVIEW */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-xl font-bold flex items-center gap-2 mb-6">
              <Bot className="w-5 h-5 text-[#2563EB]" /> Adaptive AI Interview
            </motion.h2>
            <div className="bg-white rounded-[32px] border border-slate-200/60 p-8 shadow-sm">
              <div className="mb-8">
                <p className="text-slate-900 font-medium text-sm mb-1">The interview automatically changes depending on candidate answers.</p>
                <p className="text-slate-500 text-sm">No two interviews are identical.</p>
              </div>
              
              <div className="space-y-0 pl-4">
                {[
                  "Resume Analysis",
                  "Interview Starts",
                  "AI Detects Weak Areas",
                  "Follow-up Questions Generated",
                  "Reasoning Validation",
                  "Final Interview Score"
                ].map((stepText, i) => (
                  <motion.div key={i} variants={fadeIn} className="flex gap-6 relative">
                    {i !== 5 && <div className="absolute left-[7px] top-6 bottom-[-8px] w-0.5 bg-blue-100"></div>}
                    <div className="w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-sm shrink-0 relative z-10 mt-1"></div>
                    <div className="pb-8">
                      <p className="font-semibold text-slate-700">{stepText}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* NEW: SECTION 1 — AI RESUME CLAIM EXTRACTION */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-xl font-bold flex items-center gap-2 mb-6">
              <FileText className="w-5 h-5 text-[#2563EB]" /> AI Resume Claim Extraction
            </motion.h2>
            <div className="bg-white rounded-[32px] border border-slate-200/60 p-8 shadow-sm">
              <p className="text-slate-500 text-sm mb-6">VeriHire automatically extracts important claims from a candidate's resume to be challenged and verified during the assessment.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "5 Years React Experience", "Built Scalable Applications", 
                  "Node.js Backend", "AWS Deployment", 
                  "Team Leadership", "System Design"
                ].map((claim, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{claim}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* NEW: SECTION 2 — EVIDENCE VERIFICATION ENGINE (MAIN FEATURE) */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-xl font-bold flex items-center gap-2 mb-6">
              <ShieldCheck className="w-5 h-5 text-[#2563EB]" /> Evidence Verification Engine
            </motion.h2>
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[32px] p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05] mix-blend-overlay"></div>
              
              <div className="relative z-10">
                <p className="text-blue-200 text-sm font-medium mb-8 bg-blue-500/10 border border-blue-400/20 px-4 py-3 rounded-xl inline-block">
                  VeriHire never trusts resume claims. Every claim must be supported by technical or behavioral evidence.
                </p>

                <div className="space-y-6">
                  {/* Claim 1 */}
                  <div className="bg-white/5 border border-white/10 rounded-[20px] p-6 space-y-4">
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Claim</p>
                      <p className="font-bold text-lg">"5 Years React Experience"</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">Evidence Found</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /> Solved React optimization challenge
                        </li>
                        <li className="flex items-start gap-2 text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /> Explained React rendering during interview
                        </li>
                        <li className="flex items-start gap-2 text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /> Built scalable architecture in assessment
                        </li>
                      </ul>
                    </div>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-400">Status</span>
                      <Badge className="bg-green-500/20 text-green-400 border border-green-500/30 px-3 py-1">Verified</Badge>
                    </div>
                  </div>

                  {/* Claim 2 */}
                  <div className="bg-white/5 border border-white/10 rounded-[20px] p-6 space-y-4">
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Claim</p>
                      <p className="font-bold text-lg">"AWS Experience"</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">Evidence Found</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-sm text-slate-300">
                          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" /> Partial understanding during interview
                        </li>
                      </ul>
                    </div>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-400">Status</span>
                      <Badge className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-3 py-1">Partially Verified</Badge>
                    </div>
                  </div>

                  {/* Claim 3 */}
                  <div className="bg-white/5 border border-white/10 rounded-[20px] p-6 space-y-4">
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Claim</p>
                      <p className="font-bold text-lg">"Team Leadership"</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">Evidence Found</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-sm text-slate-300">
                          <ShieldX className="w-4 h-4 text-red-400 shrink-0 mt-0.5" /> No supporting evidence
                        </li>
                      </ul>
                    </div>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-400">Status</span>
                      <Badge className="bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1">Not Verified</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* NEW: SECTION 3 — EVIDENCE REPORT */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-xl font-bold flex items-center gap-2 mb-6">
              <FileText className="w-5 h-5 text-[#2563EB]" /> Evidence Report
            </motion.h2>
            <div className="bg-white rounded-[32px] border border-slate-200/60 p-8 shadow-sm space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Resume Claims</p>
                  <p className="font-bold text-2xl text-slate-900">12</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Verified</p>
                  <p className="font-bold text-2xl text-green-600">9</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Partial</p>
                  <p className="font-bold text-2xl text-amber-500">2</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Unverified</p>
                  <p className="font-bold text-2xl text-red-500">1</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Confidence</p>
                  <p className="font-bold text-2xl text-[#2563EB]">94%</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <p className="text-sm font-semibold text-slate-700 mb-4">Evidence Sources Used</p>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="px-3 py-1.5 bg-slate-50 text-slate-700">Coding Assessment</Badge>
                  <Badge variant="outline" className="px-3 py-1.5 bg-slate-50 text-slate-700">AI Interview</Badge>
                  <Badge variant="outline" className="px-3 py-1.5 bg-slate-50 text-slate-700">Behavioral Questions</Badge>
                  <Badge variant="outline" className="px-3 py-1.5 bg-slate-50 text-slate-700">Resume Analysis</Badge>
                </div>
              </div>
            </div>
          </motion.section>

          {/* NEW: SECTION 4 — AI HIRING RECOMMENDATION */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-xl font-bold flex items-center gap-2 mb-6">
              <Brain className="w-5 h-5 text-[#2563EB]" /> AI Hiring Recommendation
            </motion.h2>
            <div className="bg-gradient-to-br from-[#2563EB]/5 to-[#7C3AED]/5 rounded-[32px] border border-[#2563EB]/20 p-8 shadow-sm">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-4 py-1.5 rounded-full font-semibold text-sm">Strong Hire</Badge>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Verified Evidence Conclusion</h3>
                  <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
                    <p><strong>94% of resume claims were verified</strong> through technical assessments and adaptive interview responses.</p>
                    <p>✓ Strong reasoning ability demonstrated during architecture questions.</p>
                    <p>✓ Excellent coding performance under time constraints.</p>
                    <p>✓ No suspicious behavior or inconsistencies detected.</p>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 max-w-sm">
                  <p className="text-slate-800 font-medium text-sm italic border-l-4 border-[#2563EB] pl-4">
                    "We do not hire based on resumes. We hire based on evidence. This recommendation is generated exclusively from verified evidence and technical execution, rather than resume keywords."
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* BOTTOM CTA */}
          <motion.div initial="initial" animate="animate" variants={stagger} className="pt-8 pb-12 flex justify-center">
            <motion.div variants={fadeIn} className="w-full max-w-md">
              <Button 
                onClick={handlePublish}
                size="lg" 
                className="w-full h-16 rounded-2xl text-lg font-bold bg-[#2563EB] hover:bg-[#1d4ed8] text-white shadow-xl shadow-[#2563EB]/25 transition-transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Publish Hiring Pipeline <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <p className="text-center text-sm text-slate-500 mt-4">
                This will activate the pipeline and open the Candidate Portal.
              </p>
            </motion.div>
          </motion.div>

        </main>
      )}
    </div>
  );
}
