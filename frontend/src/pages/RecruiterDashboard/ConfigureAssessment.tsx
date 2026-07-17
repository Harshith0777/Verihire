import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  ArrowLeft,
  Plus,
  Trash2,
  Code,
  Zap,
  MessageSquare,
  Bug,
  Layout,
  Save,
  CheckCircle2,
  FileSearch,
  Brain,
  ShieldAlert,
  EyeOff,
  Keyboard,
  MonitorOff,
  Wand2
} from "lucide-react";

type BlockType = "resume_checker" | "technical_round" | "code_review" | "rapid_fire" | "three_whys" | "live_debugging" | "custom";

interface AssessmentBlock {
  id: string;
  type: BlockType;
  title: string;
  config: any;
}

const BLOCK_DEFINITIONS = [
  { type: "resume_checker", icon: FileSearch, label: "AI Resume Genuity Checker", desc: "Cross-checks resume claims with assessment performance." },
  { type: "technical_round", icon: Brain, label: "Technical Round", desc: "Manual or AI-generated technical questions." },
  { type: "code_review", icon: Code, label: "Code Review / PR", desc: "Upload bad code for candidates to critique." },
  { type: "rapid_fire", icon: Zap, label: "Rapid-Fire Concept", desc: "60-second high-pressure tech quiz." },
  { type: "three_whys", icon: MessageSquare, label: "Three-Whys Chatbot", desc: "AI drills down into a specific core skill." },
  { type: "live_debugging", icon: Bug, label: "Live Debugging", desc: "Strict timer sandbox to fix broken code." },
  { type: "custom", icon: Layout, label: "Custom Section", desc: "Open-ended prompt and requirements." }
];

export default function ConfigureAssessment() {
  const navigate = useNavigate();
  // Using a mock job_id if none provided (for UI dev purposes)
  const [blocks, setBlocks] = useState<AssessmentBlock[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const addBlock = (type: BlockType, label: string) => {
    const newBlock: AssessmentBlock = {
      id: crypto.randomUUID(),
      type,
      title: label,
      config: {}
    };
    setBlocks([...blocks, newBlock]);
  };

  const removeBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  const updateConfig = (id: string, key: string, value: any) => {
    setBlocks(blocks.map(b => {
      if (b.id === id) {
        return { ...b, config: { ...b.config, [key]: value } };
      }
      return b;
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call to POST /api/assessment/config
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => navigate('/recruiter/candidates'), 1500);
    }, 1500);
  };

  return (
    <div className="min-h-full bg-[#FAFAFA] font-sans text-slate-900 pb-32">
      {/* Top Navigation */}
      <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/60 flex items-center px-8 sticky top-0 z-50">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mr-8">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back</span>
        </button>
        <span className="font-bold tracking-tight">Assessment Builder</span>
      </header>

      <main className="max-w-4xl mx-auto pt-12 px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Configure Interview Pipeline</h1>
          <p className="text-slate-500 text-lg">Build a customized, multi-stage assessment with advanced anti-cheating measures.</p>
        </div>

        {/* Global Security Settings Panel */}
        <div className="mb-8 bg-slate-900 rounded-[24px] p-6 text-white shadow-xl flex flex-col md:flex-row gap-6 items-center">
          <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-8 h-8 text-blue-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-1">Strict Anti-Cheat Proctoring Enabled</h3>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              All blocks are automatically secured by our proprietary AI integrity engine.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                <p className="font-semibold text-sm flex items-center gap-2 mb-1"><EyeOff className="w-4 h-4 text-purple-400"/> Invisible Text Honeypot</p>
                <p className="text-xs text-slate-400">Catches copy-paste to ChatGPT using hidden prompt injections.</p>
              </div>
              <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                <p className="font-semibold text-sm flex items-center gap-2 mb-1"><Keyboard className="w-4 h-4 text-green-400"/> Keystroke Dynamics</p>
                <p className="text-xs text-slate-400">Monitors typing cadence and explicitly blocks pasting.</p>
              </div>
              <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                <p className="font-semibold text-sm flex items-center gap-2 mb-1"><MonitorOff className="w-4 h-4 text-amber-400"/> Focus-Loss Tracking</p>
                <p className="text-xs text-slate-400">Locks assessment after 3 tab switches using Visibility API.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <AnimatePresence>
            {blocks.map((block, index) => (
              <motion.div
                key={block.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white rounded-[24px] border border-slate-200/60 p-6 shadow-sm relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#2563EB]"></div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#2563EB]">
                      {BLOCK_DEFINITIONS.find(d => d.type === block.type)?.icon({ className: "w-4 h-4" })}
                    </div>
                    <h3 className="font-bold text-lg">{index + 1}. {block.title}</h3>
                  </div>
                  <button 
                    onClick={() => removeBlock(block.id)}
                    className="text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="pl-11 space-y-4">
                  {block.type === "resume_checker" && (
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <p className="text-sm font-semibold text-slate-800 mb-1">AI Genuity Checker is Active</p>
                        <p className="text-xs text-slate-600">The candidate's resume claims will be automatically cross-referenced against their performance in the technical blocks below to verify authenticity.</p>
                      </div>
                    </div>
                  )}

                  {block.type === "technical_round" && (
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-sm font-semibold text-slate-700">Technical Questions</label>
                          <Button variant="outline" size="sm" className="h-7 text-xs font-semibold text-[#2563EB] bg-blue-50 border-blue-200 hover:bg-blue-100">
                            <Wand2 className="w-3 h-3 mr-1" /> Generate using AI
                          </Button>
                        </div>
                        <textarea 
                          className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                          placeholder="Type your questions manually or use the AI generator..."
                          value={block.config.questions || ""}
                          onChange={(e) => updateConfig(block.id, "questions", e.target.value)}
                        />
                        <p className="text-xs text-slate-500 mt-1">Provide the job context to the AI generator to automatically build scenario-based questions.</p>
                      </div>
                    </div>
                  )}

                  {block.type === "code_review" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-semibold text-slate-700 block mb-1">Target Language</label>
                        <Input 
                          placeholder="e.g. Python, React" 
                          value={block.config.language || ""}
                          onChange={(e) => updateConfig(block.id, "language", e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-slate-700 block mb-1">Broken Code Snippet (To be reviewed)</label>
                        <textarea 
                          className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono"
                          placeholder="Paste vulnerable or poorly written code here..."
                          value={block.config.bad_code || ""}
                          onChange={(e) => updateConfig(block.id, "bad_code", e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {block.type === "rapid_fire" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-semibold text-slate-700 block mb-1">Tech Stack</label>
                        <Input 
                          placeholder="e.g. FastAPI, SQLAlchemy, Pydantic" 
                          value={block.config.tech_stack || ""}
                          onChange={(e) => updateConfig(block.id, "tech_stack", e.target.value)}
                        />
                        <p className="text-xs text-slate-500 mt-1">AI will generate rapid questions for these technologies with a 10s timer per question.</p>
                      </div>
                    </div>
                  )}

                  {block.type === "three_whys" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-semibold text-slate-700 block mb-1">Core Skill to Drill</label>
                        <Input 
                          placeholder="e.g. Full-Stack Deployment, System Design" 
                          value={block.config.core_skill || ""}
                          onChange={(e) => updateConfig(block.id, "core_skill", e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {block.type === "live_debugging" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-semibold text-slate-700 block mb-1">Target Language</label>
                        <Input 
                          placeholder="e.g. Python" 
                          value={block.config.language || ""}
                          onChange={(e) => updateConfig(block.id, "language", e.target.value)}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-semibold text-slate-700 block mb-1">Broken Code Snippet</label>
                          <textarea 
                            className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono"
                            placeholder="def divide(a, b):\n    return a / b"
                            value={block.config.bad_code || ""}
                            onChange={(e) => updateConfig(block.id, "bad_code", e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-semibold text-slate-700 block mb-1">Expected Correct Output or Behavior</label>
                          <textarea 
                            className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono"
                            placeholder="Must handle division by zero gracefully and return None."
                            value={block.config.expected_output || ""}
                            onChange={(e) => updateConfig(block.id, "expected_output", e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {block.type === "custom" && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-semibold text-slate-700 block mb-1">Custom Prompt</label>
                        <textarea 
                          className="w-full h-32 p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                          placeholder="Describe exactly what the candidate should do..."
                          value={block.config.prompt || ""}
                          onChange={(e) => updateConfig(block.id, "prompt", e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Add Block Menu */}
          <div className="bg-white rounded-[24px] border border-slate-200/60 p-8 shadow-sm text-center border-dashed">
            <h3 className="font-bold text-slate-700 mb-4">Add Assessment Block</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {BLOCK_DEFINITIONS.map(def => (
                <button
                  key={def.type}
                  onClick={() => addBlock(def.type as BlockType, def.label)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-sm font-medium transition-colors"
                >
                  <def.icon className="w-4 h-4 text-[#2563EB]" />
                  {def.label}
                  <Plus className="w-3 h-3 text-slate-400 ml-1" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl border-t border-slate-200 p-6 flex justify-center gap-4 z-50 lg:pl-[260px] transition-all">
          <Button 
            onClick={handleSave}
            disabled={blocks.length === 0 || isSaving || saved}
            className={`rounded-full h-12 px-10 font-bold shadow-lg transition-all ${
              saved 
                ? "bg-green-500 hover:bg-green-600 text-white shadow-green-500/25" 
                : "bg-[#2563EB] hover:bg-[#1d4ed8] shadow-[#2563EB]/25"
            }`}
          >
            {saved ? (
              <><CheckCircle2 className="w-4 h-4 mr-2" /> Saved!</>
            ) : isSaving ? (
              "Saving..."
            ) : (
              <><Save className="w-4 h-4 mr-2" /> Save Assessment Configuration</>
            )}
          </Button>
        </div>
        <div className="h-20"></div>

      </main>
    </div>
  );
}
