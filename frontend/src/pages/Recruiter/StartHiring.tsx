import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, Bot, Brain, ShieldCheck, 
  ArrowRight, CheckCircle2, Terminal,
  Code2, FileQuestion, ClipboardList,
  GitCommit, Layers, FileSearch, 
  Settings2, Lightbulb, UserCheck, ShieldAlert,
  Clock, CheckCircle, PieChart, Activity, Target
} from "lucide-react";

const DEMO_JOB_DESCRIPTION = `About NovaTech Solutions
At NovaTech Solutions, we are pioneering the intersection of artificial intelligence and enterprise web applications. Our mission is to build intelligent platforms that empower businesses to automate complex workflows and make data-driven decisions seamlessly. We are a fast-growing, innovative team driven by the desire to push the boundaries of what's possible.

Role Overview
We are looking for a highly skilled Senior Full Stack AI Engineer to join our core engineering team. In this role, you will be responsible for designing and developing robust web applications and integrating advanced AI models into our platform. You will work across the entire stack, from building intuitive user interfaces to architecting scalable backend systems. 

Key Responsibilities
• Architect, design, and implement scalable full-stack web applications from the ground up.
• Develop responsive and highly interactive user interfaces using React and TypeScript.
• Build and maintain robust backend REST APIs and microservices using Node.js and Python (FastAPI).
• Integrate machine learning models and AI services into the application seamlessly.
• Design and optimize database schemas using PostgreSQL for high-performance data retrieval.
• Containerize applications using Docker and orchestrate deployments for continuous integration and delivery.
• Take ownership of complex System Design challenges to ensure application scalability and reliability.
• Mentor junior engineers and conduct rigorous code reviews to maintain high code quality standards.

Required Qualifications
• 3-5 years of professional experience in full-stack web development.
• Strong proficiency in building modern frontends with React and TypeScript.
• Deep understanding of backend development using Node.js and Python (specifically FastAPI).
• Solid experience with relational databases, particularly PostgreSQL, and optimizing SQL queries.
• Proven track record in designing and implementing secure, performant REST APIs.
• Excellent Problem Solving skills with a methodical approach to debugging and troubleshooting complex systems.
• Exceptional Communication skills, with the ability to explain technical concepts to non-technical stakeholders clearly.

Preferred Qualifications
• Experience with containerization using Docker and container orchestration tools.
• Background in integrating AI/ML models into production systems.
• Familiarity with cloud platforms such as AWS or Google Cloud.
• Experience with advanced system design and scalable architectures.

What We Offer
• Competitive salary and equity packages.
• Comprehensive health, dental, and vision insurance.
• Flexible working hours and a remote-friendly environment.
• An inclusive, collaborative culture that encourages continuous learning and professional growth.

If you are a passionate engineer who thrives in a fast-paced environment and wants to shape the future of AI-driven applications, we would love to hear from you.`;

const loadingSteps = [
  "Analyzing Job Description...",
  "Extracting Required Skills...",
  "Understanding Role Complexity...",
  "Generating Personalized Technical Assessment...",
  "Designing Adaptive AI Interview...",
  "Creating Evidence Verification Plan...",
  "Preparing Hiring Pipeline..."
];

export default function StartHiring() {
  const [step, setStep] = useState<"idle" | "analyzing" | "results">("idle");
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);

  const [jobTitle, setJobTitle] = useState("Senior Full Stack AI Engineer");
  const [companyName, setCompanyName] = useState("NovaTech Solutions");
  const [experience, setExperience] = useState("3–5 Years");
  const [location, setLocation] = useState("Hyderabad, India");
  const [employmentType, setEmploymentType] = useState("Full Time");
  const [jobDescription, setJobDescription] = useState(DEMO_JOB_DESCRIPTION);

  useEffect(() => {
    if (step === "analyzing") {
      const interval = setInterval(() => {
        setLoadingStepIndex((prev) => {
          if (prev < loadingSteps.length - 1) return prev + 1;
          return prev;
        });
      }, 700);
      return () => clearInterval(interval);
    }
  }, [step]);

  const [analysisData, setAnalysisData] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) return;
    
    setStep("analyzing");
    setLoadingStepIndex(0);

    try {
      const response = await api.post("/jobs/analyze", {
        job_title: jobTitle,
        company: companyName,
        experience: experience,
        job_description: jobDescription
      });
      setAnalysisData(response.data);
      setStep("results");
    } catch (err) {
      console.error(err);
      alert("Failed to analyze job description. Make sure the backend and GROQ_API_KEY are configured.");
      setStep("idle");
    }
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
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900 pb-32">
      
      {/* SECTION 1: HERO CARD (IDLE STATE) */}
      {step === "idle" && (
        <main className="max-w-4xl mx-auto pt-16 px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[32px] p-10 text-white shadow-2xl relative overflow-hidden border border-slate-700/50">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay"></div>
              <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-[100px] pointer-events-none"></div>
              <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-[100px] pointer-events-none"></div>
              
              <div className="relative z-10 max-w-2xl">
                <Badge className="bg-white/10 text-white hover:bg-white/10 border-white/20 px-3 py-1 mb-6 backdrop-blur-md">AI Pipeline Builder</Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-tight">Create an AI Hiring Pipeline</h1>
                <p className="text-slate-300 text-lg leading-relaxed mb-8 font-medium">
                  Paste a Job Description and VeriHire automatically builds an evidence-based hiring pipeline that verifies candidate skills instead of trusting resumes.
                </p>
              </div>
            </div>

            {/* DEMO MODE INFO CARD */}
            <div className="bg-blue-50/80 border border-blue-200 rounded-[24px] p-6 flex items-start gap-5 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#2563EB]"></div>
              <div className="bg-white p-3 rounded-2xl shadow-sm shrink-0 mt-0.5">
                <Lightbulb className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-slate-900">Demo Mode</h3>
                  <Badge className="bg-[#2563EB]/10 text-[#2563EB] hover:bg-[#2563EB]/20 border-none px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide">
                    Demo Job Loaded
                  </Badge>
                </div>
                <p className="text-slate-700 font-medium leading-relaxed">
                  This page is pre-filled with a realistic job description so you can instantly experience how VeriHire builds an evidence-based hiring pipeline. You can edit any field before clicking Analyze with AI.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-200/60 p-8 md:p-10 shadow-xl shadow-slate-200/40 space-y-8 relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="space-y-2.5">
                  <label className="text-sm font-semibold text-slate-700">Job Title</label>
                  <Input 
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Senior Frontend Engineer" 
                    className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4 focus-visible:ring-[#2563EB]/20" 
                  />
                </div>
                <div className="space-y-2.5">
                  <label className="text-sm font-semibold text-slate-700">Company</label>
                  <Input 
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Acme Corp" 
                    className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4 focus-visible:ring-[#2563EB]/20" 
                  />
                </div>
                <div className="space-y-2.5">
                  <label className="text-sm font-semibold text-slate-700">Experience</label>
                  <Input 
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g. 5+ Years" 
                    className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4 focus-visible:ring-[#2563EB]/20" 
                  />
                </div>
                <div className="space-y-2.5">
                  <label className="text-sm font-semibold text-slate-700">Location</label>
                  <Input 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Remote" 
                    className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4 focus-visible:ring-[#2563EB]/20" 
                  />
                </div>
                <div className="space-y-2.5 lg:col-span-2">
                  <label className="text-sm font-semibold text-slate-700">Employment Type</label>
                  <Input 
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value)}
                    placeholder="e.g. Full-Time" 
                    className="h-12 bg-slate-50 border-slate-200 rounded-xl px-4 focus-visible:ring-[#2563EB]/20" 
                  />
                </div>
              </div>
              
              <div className="space-y-2.5">
                <label className="text-sm font-semibold text-slate-700">Job Description</label>
                <textarea 
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full h-[240px] p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-[#2563EB]/10 focus:border-[#2563EB]/40 resize-none transition-all placeholder:text-slate-400"
                  placeholder="Paste the full job description here..."
                />
              </div>

              <Button 
                onClick={handleAnalyze}
                size="lg" 
                className="w-full h-14 rounded-xl text-base font-semibold bg-[#2563EB] hover:bg-[#1d4ed8] text-white shadow-lg shadow-[#2563EB]/25 transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                disabled={!jobDescription.trim()}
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
                <Brain className="w-12 h-12 text-[#2563EB] animate-bounce" />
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
        <main className="max-w-5xl mx-auto pt-16 px-6 space-y-20">
          
          {/* HEADER */}
          <motion.div initial="initial" animate="animate" variants={stagger} className="text-center max-w-2xl mx-auto mb-12">
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full font-semibold text-sm mb-6 border border-emerald-200">
              <CheckCircle2 className="w-4 h-4" /> Pipeline Successfully Generated
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl font-black tracking-tight mb-4">AI Hiring Pipeline</motion.h1>
            <motion.p variants={fadeIn} className="text-slate-500 text-lg font-medium leading-relaxed">
              Traditional ATS filters resumes. VeriHire designs an evidence-based hiring pipeline that proves whether resume claims are actually true before recommending a candidate.
            </motion.p>
          </motion.div>

          {/* SECTION 2: AI Job Intelligence */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-2xl font-bold flex items-center gap-3 mb-6 text-slate-900">
              <Brain className="w-6 h-6 text-[#2563EB]" /> AI Job Intelligence
            </motion.h2>
            <div className="bg-white rounded-[32px] border border-slate-200/60 p-8 md:p-10 shadow-sm space-y-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Role Seniority</p>
                  <p className="font-bold text-slate-900 text-lg">{(analysisData?.experience || experience).split(' ')[0]}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Experience</p>
                  <p className="font-bold text-slate-900 text-lg">{analysisData?.experience || experience || "5+ Years"}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Difficulty</p>
                  <p className="font-bold text-amber-600 text-lg">{analysisData?.difficulty || "Advanced"}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tech Stack Detected</p>
                  <p className="font-bold text-slate-900 text-lg">{analysisData?.skills?.slice(0, 3).join(", ") || "React, Node, TS"}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wide">AI Summary</p>
                <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6">
                  <p className="text-slate-700 leading-relaxed font-medium">
                    Based on the job description, this role focuses on {analysisData?.skills?.slice(0, 2).join(" and ") || "core frontend and backend"} development. The candidate will need to handle {analysisData?.responsibilities?.slice(0, 1) || "complex architectures"} and possess strong problem-solving abilities.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wide">Required Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {(analysisData?.skills || ["React.js", "TypeScript", "Node.js", "System Design"]).slice(0, 5).map((skill: string, i: number) => (
                      <Badge key={i} className="bg-[#2563EB]/10 text-[#2563EB] hover:bg-[#2563EB]/20 border-none px-3 py-1.5 text-sm font-semibold">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wide">Preferred Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {(analysisData?.skills || ["GraphQL", "AWS", "Docker"]).slice(5, 10).map((skill: string, i: number) => (
                      <Badge key={i} variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-slate-200 border-none px-3 py-1.5 text-sm font-semibold">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-100 pt-8">
                <div>
                  <p className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wide flex items-center gap-2">
                    <Target className="w-4 h-4 text-slate-500" /> Core Responsibilities
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-slate-600 font-medium">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0"></div>
                      Architect complex frontend features from scratch.
                    </li>
                    <li className="flex items-start gap-3 text-slate-600 font-medium">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0"></div>
                      Optimize application rendering performance.
                    </li>
                    <li className="flex items-start gap-3 text-slate-600 font-medium">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0"></div>
                      Provide technical mentorship to the team.
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wide flex items-center gap-2">
                    <Activity className="w-4 h-4 text-slate-500" /> Success Metrics
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-slate-600 font-medium">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></div>
                      Decrease page load times by 30%.
                    </li>
                    <li className="flex items-start gap-3 text-slate-600 font-medium">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></div>
                      Successfully migrate legacy state to Redux/Zustand.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.section>

          {/* SECTION 3: AI Hiring Strategy */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-2xl font-bold flex items-center gap-3 mb-6 text-slate-900">
              <Lightbulb className="w-6 h-6 text-amber-500" /> AI Hiring Strategy
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { text: "This role requires deep React optimization skills based on the JD.", icon: Code2, color: "text-blue-500", bg: "bg-blue-50" },
                { text: "Problem solving should carry higher weight due to senior title.", icon: Brain, color: "text-purple-500", bg: "bg-purple-50" },
                { text: "Communication is important because mentoring is explicitly expected.", icon: UserCheck, color: "text-emerald-500", bg: "bg-emerald-50" },
                { text: "Architecture knowledge should be heavily validated via interview.", icon: Layers, color: "text-amber-500", bg: "bg-amber-50" },
              ].map((strategy, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200/60 flex items-start gap-4 shadow-sm">
                  <div className={`p-2.5 rounded-xl ${strategy.bg} shrink-0`}>
                    <strategy.icon className={`w-5 h-5 ${strategy.color}`} />
                  </div>
                  <p className="text-slate-700 font-semibold leading-relaxed pt-1">{strategy.text}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* SECTION 4: Personalized Technical Assessment Blueprint */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-2xl font-bold flex items-center gap-3 mb-6 text-slate-900">
              <Terminal className="w-6 h-6 text-[#2563EB]" /> Personalized Technical Assessment Blueprint
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {(analysisData?.assessmentBlueprint || []).map((block: any, idx: number) => {
                let badgeColor = "bg-slate-50 text-slate-600";
                let diffBadge = "bg-amber-50 text-amber-700";
                let reasonColor = "bg-blue-50/50 border-blue-100";
                let reasonText = "text-[#2563EB]";
                
                if (block.type === "coding") {
                  diffBadge = "bg-red-50 text-red-700";
                  reasonColor = "bg-blue-50/50 border-blue-100";
                  reasonText = "text-[#2563EB]";
                } else if (block.type === "code_review" || block.type === "live_debugging") {
                  diffBadge = "bg-amber-50 text-amber-700";
                  reasonColor = "bg-purple-50/50 border-purple-100";
                  reasonText = "text-[#7C3AED]";
                } else if (block.type === "rapid_fire") {
                  diffBadge = "bg-slate-100 text-slate-700";
                  reasonColor = "bg-emerald-50/50 border-emerald-100";
                  reasonText = "text-emerald-600";
                } else {
                   diffBadge = "bg-amber-50 text-amber-700";
                   reasonColor = "bg-pink-50/50 border-pink-100";
                   reasonText = "text-pink-600";
                }

                return (
                  <div key={idx} className="bg-white rounded-[24px] border border-slate-200/60 p-6 shadow-sm hover:shadow-md transition-all relative overflow-hidden flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-bold text-slate-900 text-xl">{block.title}</h3>
                      <Badge variant="outline" className={`${badgeColor} border-slate-200`}><Clock className="w-3 h-3 mr-1"/> {block.type === "coding" ? "45" : (block.type === "rapid_fire" ? "5" : "20")} Mins</Badge>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className={`${diffBadge} hover:${diffBadge} border-transparent`}>{block.type === "coding" ? "Hard" : (block.type === "rapid_fire" ? "Easy" : "Medium")}</Badge>
                      <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-emerald-200"><ShieldAlert className="w-3 h-3 mr-1"/> Anti-Cheating</Badge>
                    </div>
                    <div className="space-y-4 grow">
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Objective</p>
                        <p className="text-sm font-semibold text-slate-700">{block.config.problem || block.config.prompt || block.type.replace('_', ' ')}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Skills Evaluated</p>
                        <p className="text-sm font-medium text-slate-600">{block.config.tech_stack || block.config.core_skill || block.config.language || "General Skills"}</p>
                      </div>
                      <div className={`${reasonColor} p-4 rounded-xl border mt-auto`}>
                        <p className={`text-xs font-bold ${reasonText} uppercase tracking-wider mb-1`}>Reason AI Generated It</p>
                        <p className="text-sm font-medium text-slate-700">Dynamically generated to validate requirements found in the Job Description.</p>
                      </div>
                    </div>
                  </div>
                );
              })}

            </div>
          </motion.section>

          {/* SECTION 5: Adaptive AI Interview Blueprint */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-2xl font-bold flex items-center gap-3 mb-6 text-slate-900">
              <Bot className="w-6 h-6 text-[#2563EB]" /> Adaptive AI Interview Blueprint
            </motion.h2>
            <div className="bg-white rounded-[32px] border border-slate-200/60 p-10 shadow-sm relative overflow-hidden">
              <div className="bg-blue-50/80 border border-blue-100 rounded-2xl p-6 mb-10 flex gap-4 items-start">
                <Settings2 className="w-6 h-6 text-[#2563EB] shrink-0 mt-0.5" />
                <p className="text-slate-800 font-semibold leading-relaxed">
                  The interview automatically changes according to candidate responses. Every follow-up question is generated dynamically.
                </p>
              </div>

              <div className="space-y-0 relative">
                {[
                  { title: "Resume Understanding", purpose: "Establish Baseline", behavior: "AI scans resume claims.", evidence: "Verified prior experience." },
                  { title: "Technical Questions", purpose: "Validate Basics", behavior: "Questions based on coding assessment.", evidence: "Knowledge depth." },
                  { title: "Adaptive Follow-ups", purpose: "Probe Weaknesses", behavior: "AI probes deeper into weak areas.", evidence: "True understanding vs memorization." },
                  { title: "Deep Reasoning", purpose: "Test Architecture", behavior: "Poses hypothetical scaling constraints.", evidence: "System design capability." },
                  { title: "Behavior Assessment", purpose: "Culture Fit", behavior: "Evaluates mentoring ability.", evidence: "Communication skills." },
                  { title: "Final Validation", purpose: "Compile Intelligence", behavior: "Aggregates conversational signals.", evidence: "Final structured report." }
                ].map((item, i, arr) => (
                  <motion.div key={i} variants={fadeIn} className="flex gap-8 relative group">
                    {i !== arr.length - 1 && <div className="absolute left-[15px] top-[30px] bottom-[-20px] w-0.5 bg-slate-200 group-hover:bg-[#2563EB]/50 transition-colors"></div>}
                    
                    <div className="relative mt-1 shrink-0">
                      <div className="w-8 h-8 rounded-full bg-white border-4 border-slate-200 group-hover:border-[#2563EB] transition-colors flex items-center justify-center relative z-10 shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-[#2563EB] transition-colors"></div>
                      </div>
                    </div>
                    
                    <div className="pb-12 pt-1 flex-1">
                      <h3 className="font-bold text-xl text-slate-900 mb-4 group-hover:text-[#2563EB] transition-colors">{item.title}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Purpose</p>
                          <p className="text-sm font-semibold text-slate-700">{item.purpose}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">AI Behaviour</p>
                          <p className="text-sm font-semibold text-slate-700">{item.behavior}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Evidence Collected</p>
                          <p className="text-sm font-semibold text-slate-700">{item.evidence}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* SECTION 6 (CORE FEATURE): Evidence Verification Plan */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[40px] p-1.5 shadow-2xl relative overflow-hidden">
              <div className="bg-slate-900 rounded-[36px] p-8 md:p-14 h-full relative border border-slate-700/50">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2563EB]/15 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#7C3AED]/15 blur-[120px] rounded-full pointer-events-none"></div>
                
                <div className="relative z-10">
                  <motion.div variants={fadeIn} className="text-center mb-14">
                    <Badge className="bg-blue-500/20 text-blue-300 hover:bg-blue-500/20 border-blue-500/30 px-5 py-2 rounded-full font-bold mb-6 tracking-widest uppercase">Hero Feature</Badge>
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Evidence Verification Plan</h2>
                    <p className="text-slate-300 text-xl max-w-3xl mx-auto font-medium leading-relaxed">
                      VeriHire does not trust resumes. Every important claim is verified using real evidence collected during assessments and interviews.
                    </p>
                  </motion.div>

                  <motion.div variants={fadeIn} className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md mb-10 shadow-2xl">
                    <table className="w-full text-left">
                      <thead className="bg-white/[0.03] border-b border-white/10">
                        <tr>
                          <th className="px-8 py-6 text-sm font-bold text-slate-300 uppercase tracking-widest w-[40%]">Resume Claim</th>
                          <th className="px-4 py-6 text-sm font-bold text-slate-300 uppercase tracking-widest w-16 text-center"></th>
                          <th className="px-8 py-6 text-sm font-bold text-slate-300 uppercase tracking-widest">Evidence Collection Method</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {[
                          { claim: "React Experience", method: "Coding Challenge + Live Technical Interview" },
                          { claim: "Problem Solving", method: "Scenario Question + Coding Task" },
                          { claim: "Leadership", method: "Behaviour Questions" },
                          { claim: "System Design", method: "Architecture Discussion" },
                          { claim: "Communication", method: "Adaptive Interview" },
                          { claim: "Node.js", method: "Backend Scenario" },
                          { claim: "Testing", method: "Debugging Exercise" }
                        ].map((row, i) => (
                          <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                            <td className="px-8 py-5 font-bold text-white text-lg">{row.claim}</td>
                            <td className="px-4 py-5 text-center">
                              <ArrowRight className="w-5 h-5 text-blue-400 mx-auto" />
                            </td>
                            <td className="px-8 py-5 font-semibold text-blue-200 text-lg">{row.method}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>

                  <motion.div variants={fadeIn} className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-3xl p-8 flex items-center gap-6 shadow-xl">
                    <div className="bg-blue-500/20 p-4 rounded-2xl shrink-0">
                      <ShieldCheck className="w-10 h-10 text-blue-400" />
                    </div>
                    <p className="text-slate-200 text-xl leading-relaxed font-semibold">
                      "The hiring recommendation is generated only after every important resume claim has been validated using collected evidence."
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* SECTION 7: Candidate Journey Preview */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-2xl font-bold flex items-center gap-3 mb-10 text-slate-900 justify-center">
              <GitCommit className="w-6 h-6 text-[#2563EB]" /> Candidate Journey Preview
            </motion.h2>
            
            <div className="flex flex-col md:flex-row items-start justify-between gap-4 max-w-5xl mx-auto pb-8 overflow-x-auto px-4">
              {[
                { title: "Recruiter creates pipeline", icon: Settings2, color: "text-slate-500" },
                { title: "Candidate uploads resume", icon: ClipboardList, color: "text-slate-600" },
                { title: "Resume analysed", icon: FileSearch, color: "text-[#2563EB]" },
                { title: "Assessment", icon: Terminal, color: "text-[#7C3AED]" },
                { title: "Adaptive Interview", icon: Bot, color: "text-pink-600" },
                { title: "Evidence collected", icon: ShieldCheck, color: "text-emerald-600" },
                { title: "Evidence Report", icon: FileQuestion, color: "text-amber-600" },
                { title: "Recruiter Recommendation", icon: CheckCircle2, color: "text-slate-900" }
              ].map((step, i, arr) => (
                <div key={i} className="flex items-center shrink-0">
                  <div className="flex flex-col items-center group w-24">
                    <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-4 group-hover:shadow-md group-hover:border-[#2563EB]/40 group-hover:scale-110 transition-all duration-300">
                      <step.icon className={`w-6 h-6 ${step.color}`} />
                    </div>
                    <p className="text-xs font-bold text-slate-700 text-center leading-relaxed">{step.title}</p>
                  </div>
                  {i !== arr.length - 1 && (
                    <div className="w-8 md:w-10 h-0.5 bg-slate-200 mx-2 -mt-10 relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-slate-300 rotate-45"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.section>

          {/* SECTION 8: Evaluation Criteria */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-2xl font-bold flex items-center gap-3 mb-6 text-slate-900">
              <PieChart className="w-6 h-6 text-[#2563EB]" /> Evaluation Criteria Weights
            </motion.h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(analysisData?.evaluationCriteria || [
                { name: "Technical Skills", weight: 25 },
                { name: "Problem Solving", weight: 20 },
                { name: "Reasoning", weight: 15 },
                { name: "Architecture", weight: 15 },
                { name: "Communication", weight: 10 },
                { name: "Behaviour", weight: 10 },
                { name: "Learning Ability", weight: 5 }
              ]).map((item: any, idx: number) => {
                const colors = [
                  { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-100" },
                  { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-100" },
                  { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-100" },
                  { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-100" },
                  { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-100" },
                  { bg: "bg-pink-50", text: "text-pink-700", border: "border-pink-100" },
                  { bg: "bg-slate-100", text: "text-slate-700", border: "border-slate-200" }
                ];
                const color = colors[idx % colors.length];
                return (
                  <div key={idx} className={`rounded-2xl p-5 border ${color.border} bg-white shadow-sm flex flex-col justify-between h-28`}>
                    <p className="font-bold text-slate-800 text-sm">{item.name || item.skill}</p>
                    <div className="flex justify-end">
                      <span className={`text-xl font-black ${color.text}`}>{item.weight}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>

          {/* SECTION 9: Pipeline Summary */}
          <motion.section initial="initial" animate="animate" variants={stagger}>
            <div className="bg-slate-900 rounded-[32px] p-8 md:p-10 shadow-xl border border-slate-800 text-white flex flex-col md:flex-row gap-8 justify-between items-center">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Pipeline Summary</h3>
                <p className="text-slate-400 font-medium">All components have been configured and locked by AI.</p>
              </div>
              <div className="flex flex-wrap gap-6 shrink-0">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold text-slate-200">Assessment Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold text-slate-200">Interview Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold text-slate-200">Verification Rules Ready</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <span className="font-bold text-white">~ 1h 45m Duration</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* BOTTOM CTA */}
          <motion.div initial="initial" animate="animate" variants={stagger} className="pt-16 flex flex-col items-center text-center">
            <motion.div variants={fadeIn} className="w-full max-w-xl">
              <Button 
                size="lg" 
                onClick={async () => {
                  try {
                    await api.post("/jobs", {
                      title: jobTitle,
                      company: companyName,
                      location: location,
                      employment_type: employmentType,
                      experience_level: experience,
                      description: jobDescription,
                      skills: analysisData?.skills || [],
                      difficulty: analysisData?.difficulty || "Advanced",
                      responsibilities: analysisData?.responsibilities || [],
                      assessmentBlueprint: analysisData?.assessmentBlueprint || [],
                      status: "published" // set directly to published
                    });
                    
                    window.location.href = "/recruiter/jobs"; // simple redirect to jobs
                  } catch (err) {
                    console.error(err);
                    alert("Failed to create job.");
                  }
                }}
                className="w-full h-20 rounded-[24px] text-2xl font-black bg-[#2563EB] hover:bg-[#1d4ed8] text-white shadow-2xl shadow-[#2563EB]/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-3"
              >
                Publish Hiring Pipeline <Sparkles className="w-7 h-7" />
              </Button>
              <p className="text-slate-500 font-semibold mt-6 text-lg">Candidates can now begin the evidence-based hiring process.</p>
            </motion.div>
          </motion.div>

        </main>
      )}
    </div>
  );
}
