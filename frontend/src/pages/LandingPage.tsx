import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  ArrowRight,
  CheckCircle2, 
  Brain, 
  Code2, 
  Activity, 
  ShieldCheck, 
  Zap,
  ChevronDown,
  LayoutDashboard,
  Search,
  MessageSquare
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden selection:bg-blue-600/20">
      
      {/* Sticky Navigation Bar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/50 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900">VeriHire<span className="text-[#2563EB]">.</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#product" className="hover:text-slate-900 transition-colors">Product</a>
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-slate-900 transition-colors">Customers</a>
            <a href="#faq" className="hover:text-slate-900 transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild className="hidden sm:inline-flex font-semibold text-slate-600 hover:text-slate-900">
              <Link to="/candidate/login">Candidate Login</Link>
            </Button>
            <Button asChild className="rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 shadow-xl shadow-slate-900/10">
              <Link to="/start-hiring">Recruit <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-gradient-to-br from-[#2563EB]/20 to-[#7C3AED]/20 blur-[120px] -z-10 rounded-full opacity-70"></div>
          
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Copy */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <Badge className="bg-blue-50 text-[#2563EB] hover:bg-blue-50 border-blue-100 font-semibold mb-6 px-4 py-1.5 rounded-full">
                VeriHire 2.0 is Live <Sparkles className="w-3 h-3 ml-2" />
              </Badge>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-[1.1]">
                Hire Skills.<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#7C3AED]">Not Just Resumes.</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                The enterprise AI Hiring Intelligence Platform. We analyze job descriptions, evaluate candidates with adaptive coding challenges, and produce evidence-based reports to eliminate hiring guesswork.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-bold h-14 px-8 shadow-xl shadow-blue-500/25 transition-transform hover:-translate-y-1">
                  <Link to="/start-hiring">Recruit <ArrowRight className="w-5 h-5 ml-2" /></Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full h-14 px-8 font-semibold border-slate-200 hover:bg-slate-50 transition-transform hover:-translate-y-1">
                  <Link to="/candidate/login">View Candidate Portal</Link>
                </Button>
              </div>
              <p className="text-sm text-slate-500 font-medium mt-6 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> No credit card required to start
              </p>
            </motion.div>

            {/* Right Dashboard Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 50, rotateY: 20 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="relative perspective-1000"
            >
              <div className="bg-white rounded-[32px] border border-slate-200 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] p-4 relative z-10 rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-2 mb-4 px-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <div className="ml-4 h-6 w-48 bg-slate-100 rounded-md"></div>
                </div>
                <div className="bg-slate-50 rounded-[20px] p-6 border border-slate-100">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Jane Doe</h3>
                      <p className="text-xs text-slate-500 font-medium">Senior React Engineer</p>
                    </div>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none font-bold">Strong Hire</Badge>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-semibold text-slate-700">AI Confidence Meter</span>
                      <span className="font-bold text-[#2563EB]">96%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] w-[96%]"></div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">React Architecture</p>
                        <p className="text-[10px] text-slate-500 mt-1">Excellent component isolation and memoization.</p>
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">Edge Case Handling</p>
                        <p className="text-[10px] text-slate-500 mt-1">Strong defensive programming in AI Interview.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative background elements */}
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gradient-to-tr from-[#7C3AED] to-purple-400 rounded-full blur-3xl opacity-30 -z-10"></div>
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-gradient-to-bl from-[#2563EB] to-blue-400 rounded-full blur-3xl opacity-30 -z-10"></div>
            </motion.div>
          </div>
        </section>

        {/* Trusted Companies */}
        <section className="py-12 border-y border-slate-100 bg-slate-50/50">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Trusted by engineering teams at</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale">
              {/* Placeholder SVGs mimicking logos */}
              <div className="flex items-center gap-2 font-black text-2xl"><div className="w-6 h-6 bg-slate-900 rounded-sm"></div> ACME Corp</div>
              <div className="flex items-center gap-2 font-black text-2xl italic"><Zap className="w-6 h-6 fill-slate-900" /> Bolt</div>
              <div className="flex items-center gap-2 font-black text-2xl tracking-tighter"><div className="w-6 h-6 rounded-full border-4 border-slate-900"></div> GLOBEX</div>
              <div className="flex items-center gap-2 font-black text-2xl"><div className="w-6 h-6 bg-slate-900 rounded-full"></div> Initech</div>
            </div>
          </div>
        </section>

        {/* Hiring is Broken */}
        <section id="product" className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6">Hiring in the AI Era is Broken</h2>
              <p className="text-lg text-slate-600 font-medium">Traditional methods rely on static resumes and easily-gamed take-home tests. It's time for a system that evaluates real reasoning.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Search, title: "Resume Noise", desc: "AI-generated resumes make everyone look like an expert." },
                { icon: ShieldCheck, title: "Assessment Fraud", desc: "Traditional coding tests are easily bypassed with ChatGPT." },
                { icon: Activity, title: "Wasted Time", desc: "Engineers spend hundreds of hours interviewing the wrong people." },
                { icon: Brain, title: "Poor Signal", desc: "Standard tests evaluate syntax memory, not architectural thinking." }
              ].map((item, i) => (
                <div key={i} className="p-8 rounded-[24px] bg-slate-50 border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#2563EB]/50 transition-transform">
                    <item.icon className="w-6 h-6 text-slate-600 group-hover:text-[#2563EB]" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Timeline */}
        <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#2563EB]/20 to-transparent rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="mb-20">
              <Badge className="bg-white/10 text-white hover:bg-white/20 border-white/20 mb-6">How it Works</Badge>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight">The Evidence-First Workflow</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-blue-500/50"></div>
              
              {[
                { step: "1", title: "AI Copilot Setup", desc: "Collaborate with VeriHire AI to define your ideal candidate, required skills, and assessment strategy in minutes." },
                { step: "2", title: "Adaptive Assessment", desc: "Candidates solve realistic engineering problems while our AI analyzes their logic, keystrokes, and architectural tradeoffs." },
                { step: "3", title: "Evidence Extraction", desc: "VeriHire conducts a dynamic, automated interview specifically targeting missing evidence from the assessment." }
              ].map((item, i) => (
                <div key={i} className="relative z-10">
                  <div className="w-24 h-24 bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl flex items-center justify-center mb-8 mx-auto md:mx-0">
                    <span className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-br from-blue-400 to-purple-400">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section id="features" className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">The VeriHire Engine</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">Powered by advanced LLMs designed specifically for engineering evaluation.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Brain, title: "Reasoning Evaluation", desc: "We evaluate how a candidate thinks and debugs, not just if their code compiles." },
                { icon: LayoutDashboard, title: "Executive Dashboards", desc: "Clean, actionable reports that give hiring managers absolute confidence." },
                { icon: MessageSquare, title: "Adaptive Q&A", desc: "AI-generated interview questions dynamically created based on the candidate's code." },
                { icon: Code2, title: "Realistic IDE", desc: "A premium coding environment that feels like VS Code, not a generic text box." },
                { icon: ShieldCheck, title: "Integrity Tracking", desc: "Advanced heuristics detect pasted code, AI assistance, and unusual behavior." },
                { icon: Activity, title: "Live Observations", desc: "Real-time AI notes during the assessment showing exact moments of brilliance." }
              ].map((feat, i) => (
                <div key={i} className="p-8 rounded-[32px] bg-white border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(37,99,235,0.08)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center mb-6">
                    <feat.icon className="w-6 h-6 text-[#2563EB]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{feat.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-32 bg-slate-50 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-center mb-20">Why Recruiters Choose VeriHire</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { quote: "VeriHire completely eliminated our technical screen bottlenecks. We now only interview candidates who are guaranteed to pass.", author: "Sarah Jenkins", role: "VP of Engineering, ACME", img: "https://i.pravatar.cc/150?u=1" },
                { quote: "The evidence extraction is mind-blowing. It's like having a Staff Engineer pair-program with every single applicant simultaneously.", author: "David Chen", role: "Technical Recruiter, Bolt", img: "https://i.pravatar.cc/150?u=2" },
                { quote: "Candidates love the UI. It feels like a premium experience rather than a stressful exam. Our offer acceptance rate went up 40%.", author: "Emily Rodriguez", role: "Head of Talent, Initech", img: "https://i.pravatar.cc/150?u=3" }
              ].map((test, i) => (
                <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-200/60 shadow-sm relative">
                  <div className="absolute -top-4 -left-4 text-6xl text-slate-200 font-serif">"</div>
                  <p className="text-slate-700 font-medium leading-relaxed mb-8 relative z-10">{test.quote}</p>
                  <div className="flex items-center gap-4">
                    <img src={test.img} alt={test.author} className="w-12 h-12 rounded-full shadow-sm" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{test.author}</p>
                      <p className="text-xs text-slate-500 font-medium">{test.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-32 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-center mb-16">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                { q: "How does the AI prevent cheating?", a: "We use a multi-layered approach including keystroke biometrics, tab-focus tracking, and our proprietary 'Adaptive Evidence' interview which tests their deep understanding of the exact code they submitted." },
                { q: "Can candidates use AI assistants?", a: "By default, external AI tools are blocked. However, we evaluate reasoning, so you can choose to enable our built-in AI copilot and see how effectively candidates prompt and collaborate with it." },
                { q: "Does this replace human interviews?", a: "No. VeriHire is designed to replace the initial technical screen and take-home assignments, delivering a highly vetted shortlist of candidates to your engineering managers." },
                { q: "What roles do you support?", a: "Currently, we support Frontend, Backend, Fullstack, DevOps, and Data Science roles across all modern tech stacks." }
              ].map((faq, i) => (
                <div key={i} className="border border-slate-200 rounded-[24px] p-6 hover:border-[#2563EB]/30 transition-colors">
                  <h3 className="font-bold text-slate-900 mb-2 flex justify-between items-center">
                    {faq.q} <ChevronDown className="w-5 h-5 text-slate-400" />
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Modern Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-black tracking-tighter text-white">VeriHire<span className="text-[#2563EB]">.</span></span>
            </div>
            <p className="text-sm text-slate-500 mb-6 max-w-sm leading-relaxed">
              The AI Hiring Intelligence Platform. Stop filtering resumes. Start hiring verified skills.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer border border-slate-800"></div>
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer border border-slate-800"></div>
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer border border-slate-800"></div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-900 text-sm text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; 2026 VeriHire Inc. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>All systems operational</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
