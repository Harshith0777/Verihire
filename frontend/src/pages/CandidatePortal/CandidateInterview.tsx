import { useState, useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Send, Bot, User, CheckCircle2, Loader2 } from "lucide-react";

interface Message {
  id: string;
  sender: "ai" | "candidate";
  text: string;
}

export default function CandidateInterview() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [interviewId, setInterviewId] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [searchParams] = useSearchParams();

  // In a real app, these would come from Auth/Context or URL
  const mockJobId = searchParams.get("job_id") || "demo-job-id";
  const mockCandidateId = searchParams.get("candidate_id") || "demo-candidate-id";

  useEffect(() => {
    // Start interview on mount
    const startInterview = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/interview/start", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            job_id: mockJobId,
            candidate_id: mockCandidateId,
          }),
        });
        const data = await response.json();
        
        setInterviewId(data.interview_id);
        setMessages([
          { id: "1", sender: "ai", text: data.question }
        ]);
      } catch (err) {
        console.error("Failed to start interview", err);
        setMessages([{ id: "err", sender: "ai", text: "Failed to connect to AI Interviewer. Please try again later." }]);
      } finally {
        setLoading(false);
      }
    };

    startInterview();
  }, []);

  useEffect(() => {
    // Scroll to bottom whenever messages change
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || !interviewId) return;

    const userMessage: Message = { id: Date.now().toString(), sender: "candidate", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/interview/respond", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interview_id: interviewId,
          answer: userMessage.text,
        }),
      });
      const data = await response.json();

      if (data.is_complete || data.next_question === "INTERVIEW_COMPLETE") {
        setIsComplete(true);
      } else {
        setMessages((prev) => [
          ...prev,
          { id: Date.now().toString(), sender: "ai", text: data.next_question }
        ]);
      }
    } catch (err) {
      console.error("Failed to send response", err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-slate-200/60 text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Interview Complete</h2>
          <p className="text-slate-500 mb-8">
            Thank you for participating. The AI has gathered all the necessary evidence to finalize your application. The recruiting team will reach out soon.
          </p>
          <Button 
            onClick={() => navigate("/")}
            className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-xl"
          >
            Return Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-8 flex justify-between items-center shrink-0 shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#2563EB]/10 rounded-lg flex items-center justify-center">
            <Bot className="w-5 h-5 text-[#2563EB]" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900">Adaptive AI Interview</h1>
            <p className="text-xs text-slate-500 font-medium">VeriHire Intelligence</p>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-6 md:p-12 space-y-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${msg.sender === "candidate" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${msg.sender === "ai" ? "bg-[#2563EB]/10" : "bg-slate-900"}`}>
                  {msg.sender === "ai" ? <Bot className="w-5 h-5 text-[#2563EB]" /> : <User className="w-5 h-5 text-white" />}
                </div>
                <div 
                  className={`px-6 py-4 rounded-2xl max-w-[85%] shadow-sm ${
                    msg.sender === "ai" 
                      ? "bg-white border border-slate-200/60 text-slate-800 rounded-tl-none" 
                      : "bg-[#2563EB] text-white rounded-tr-none"
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
              <div className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-[#2563EB]/10">
                <Bot className="w-5 h-5 text-[#2563EB]" />
              </div>
              <div className="px-6 py-4 rounded-2xl bg-white border border-slate-200/60 text-slate-500 rounded-tl-none flex items-center gap-2 shadow-sm">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm font-medium">AI is thinking...</span>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <div className="bg-white border-t border-slate-200 p-6 shrink-0 z-10 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
        <div className="max-w-3xl mx-auto relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your response... (Press Enter to send, Shift+Enter for new line)"
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-6 pr-16 py-4 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] resize-none h-32 transition-all shadow-inner text-slate-800"
            disabled={loading || isComplete}
          />
          <Button 
            onClick={handleSend}
            disabled={!input.trim() || loading || isComplete}
            size="icon"
            className="absolute bottom-4 right-4 w-10 h-10 bg-[#2563EB] hover:bg-[#1d4ed8] text-white rounded-xl shadow-md transition-transform hover:-translate-y-0.5"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
