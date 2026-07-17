import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  ArrowRight,
  Sparkles,
  UserPlus,
  Clock,
  ShieldCheck,
  Brain,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

// --- Mock Data aligned with VeriHire's core mission ---

const analyticsData = [
  { title: "Candidates Verified", value: 128, change: "+12 this week", trend: "up" },
  { title: "Avg. AI Confidence", value: 84, suffix: "%", change: "+2% vs last batch", trend: "up" },
  { title: "Resume Claims Verified", value: 67, suffix: "%", change: "67% of claims backed", trend: "up" },
  { title: "Avg. Verification Time", value: 22, suffix: " mins", change: "-4 mins vs last batch", trend: "down" }
];

const verificationPipeline = [
  { stage: "Submitted", count: 248, color: "bg-slate-200" },
  { stage: "Resume Parsed", count: 180, color: "bg-blue-100" },
  { stage: "Assessment", count: 96, color: "bg-purple-100" },
  { stage: "AI Interview", count: 42, color: "bg-indigo-100" },
  { stage: "Verified", count: 18, color: "bg-green-200" },
];

const aiInsights = [
  { type: "warning", message: "3 candidates flagged for potential AI-assisted responses in the coding assessment. Review their keystroke telemetry." },
  { type: "success", message: "Jane Doe received a 96% AI confidence score for the Senior React Engineer role. Strong Hire recommendation." },
  { type: "info", message: "The 'Three Whys' interview block is the highest predictor of hire quality in your pipeline. 88% accuracy." }
];

const topCandidates = [
  { name: "Jane Doe", role: "Senior React Eng.", confidence: 96, verdict: "Strong Hire" },
  { name: "Alex Rivera", role: "Data Scientist", confidence: 88, verdict: "Hire" },
  { name: "Marcus Johnson", role: "Backend Lead", confidence: 71, verdict: "Hold" }
];

const recentActivity = [
  { user: "VeriHire AI", action: "generated Hiring Report for", target: "Jane Doe", time: "10 mins ago", icon: Brain },
  { user: "VeriHire AI", action: "flagged potential AI use by", target: "Marcus J.", time: "1 hour ago", icon: AlertTriangle },
  { user: "Sarah (Recruiter)", action: "extended offer to", target: "Alex Rivera", time: "3 hours ago", icon: UserPlus },
  { user: "VeriHire AI", action: "completed skills verification for", target: "Backend Lead role", time: "5 hours ago", icon: ShieldCheck }
];

const activeJobs = [
  { id: "REQ-042", title: "Senior React Engineer", candidates: 124, verified: 18, status: "Active" },
  { id: "REQ-045", title: "Product Designer", candidates: 85, verified: 11, status: "Active" },
  { id: "REQ-048", title: "Data Scientist", candidates: 42, verified: 6, status: "Closing Soon" },
  { id: "REQ-051", title: "DevOps Engineer", candidates: 18, verified: 0, status: "Draft" }
];

function AnimatedCounter({ value, suffix = "" }: { value: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    let incrementTime = (1000 / end) * 3;
    let timer = setInterval(() => {
      start += Math.ceil(end / 20);
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, incrementTime);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{count}{suffix}</span>;
}

export default function RecruiterDashboard() {
  return (
    <div className="p-8 pb-32">
      <div className="max-w-[1400px] mx-auto space-y-8">

        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative p-8 rounded-[24px] overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-xl"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
          <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[#2563EB]/20 to-transparent blur-3xl" />

          <div className="relative z-10">
            <h1 className="text-2xl md:text-3xl font-bold mb-2 tracking-tight">Good morning, Jane 👋</h1>
            <p className="text-slate-300 max-w-xl">VeriHire's AI verified <strong>48 candidates</strong> overnight. Jane Doe (Senior React Engineer) received a <strong>96% confidence score</strong> — Strong Hire recommendation ready.</p>
            <div className="mt-6 flex gap-3">
              <Button className="bg-white text-slate-900 hover:bg-slate-50 rounded-full text-sm font-medium h-10 px-6 shadow-sm" asChild>
                <Link to="/recruiter/candidates">Review Verified Candidates</Link>
              </Button>
              <Button className="bg-[#2563EB] hover:bg-[#1d4ed8] rounded-full text-sm font-medium h-10 px-6 text-white shadow-sm" asChild>
                <Link to="/recruiter/create-job">+ Create Job</Link>
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {analyticsData.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-[24px] border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-slate-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <p className="text-sm font-medium text-slate-500 mb-4 relative z-10">{stat.title}</p>
              <div className="flex items-end justify-between relative z-10">
                <h3 className="text-3xl font-bold text-slate-900 tracking-tight">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </h3>
                <Badge variant="secondary" className={`${stat.trend === 'up' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'} border-none font-medium px-2 py-0.5 flex items-center gap-1`}>
                  <TrendingUp className={`w-3 h-3 ${stat.trend === 'down' ? 'rotate-180' : ''}`} />
                  {stat.change}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">

            {/* Verification Pipeline */}
            <div className="bg-white p-8 rounded-[24px] border border-slate-200/60 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 tracking-tight">Verification Pipeline</h2>
                  <p className="text-xs text-slate-500 mt-1">Candidates progressing through AI skill verification</p>
                </div>
                <Button variant="ghost" size="sm" className="text-slate-500 text-xs rounded-full h-8 px-3">
                  View Full Report <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
              <div className="flex flex-col md:flex-row gap-2 h-40 md:h-24">
                {verificationPipeline.map((stage, i) => {
                  const width = Math.max(15, 100 - (i * 18));
                  return (
                    <div key={i} className="flex-1 flex flex-col justify-end group">
                      <div className={`w-full rounded-t-lg transition-all duration-500 ${stage.color} group-hover:opacity-80`} style={{ height: `${width}%` }} />
                      <div className="mt-3 text-center">
                        <p className="text-xs font-bold text-slate-900">{stage.count}</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">{stage.stage}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Jobs / Verifications Table */}
            <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">Active Verification Roles</h2>
                <Button variant="outline" size="sm" className="rounded-full h-8 text-xs font-medium" asChild>
                  <Link to="/recruiter/create-job">+ Create Job</Link>
                </Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 bg-slate-50/50 uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-medium">Role</th>
                      <th className="px-6 py-4 font-medium">Total Candidates</th>
                      <th className="px-6 py-4 font-medium">AI Verified</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeJobs.map((job, i) => (
                      <tr key={i} className="bg-white hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-semibold text-slate-900">{job.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{job.id}</p>
                        </td>
                        <td className="px-6 py-4 font-medium">{job.candidates}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            <span className="font-semibold text-green-700">{job.verified}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge className={`font-medium ${
                            job.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-100' :
                            job.status === 'Closing Soon' ? 'bg-amber-100 text-amber-700 hover:bg-amber-100' :
                            'bg-slate-100 text-slate-700 hover:bg-slate-100'
                          } border-none`}>
                            {job.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="ghost" size="sm" className="h-7 text-xs text-[#2563EB] hover:bg-blue-50" asChild>
                            <Link to="/recruiter/candidates">View <ArrowRight className="w-3 h-3 ml-1" /></Link>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">

            {/* AI Insights */}
            <div className="bg-gradient-to-b from-blue-50 to-purple-50 p-[1px] rounded-[24px]">
              <div className="bg-white/80 backdrop-blur-xl p-6 rounded-[23px]">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 tracking-tight">AI Insights</h2>
                </div>
                <div className="space-y-4">
                  {aiInsights.map((insight, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                      <div className={`mt-0.5 shrink-0 w-2 h-2 rounded-full ${
                        insight.type === 'warning' ? 'bg-amber-500' :
                        insight.type === 'success' ? 'bg-green-500' : 'bg-[#2563EB]'
                      }`} />
                      <p className="text-sm text-slate-600 leading-relaxed">{insight.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Verified Candidates */}
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/60 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">Top Verified Candidates</h2>
                <Button variant="ghost" size="sm" className="text-[#2563EB] hover:text-[#1d4ed8] hover:bg-blue-50 text-xs rounded-full h-8" asChild>
                  <Link to="/recruiter/candidates">View All</Link>
                </Button>
              </div>
              <div className="space-y-4">
                {topCandidates.map((cand, i) => (
                  <div key={i} className="flex items-center justify-between p-3 -mx-1 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-500 text-sm">
                        {cand.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-slate-900">{cand.name}</p>
                        <p className="text-xs text-slate-500">{cand.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#2563EB]">{cand.confidence}%</p>
                      <Badge className={`text-[10px] font-semibold border-none ${
                        cand.verdict === 'Strong Hire' ? 'bg-green-100 text-green-700 hover:bg-green-100' :
                        cand.verdict === 'Hire' ? 'bg-blue-100 text-blue-700 hover:bg-blue-100' :
                        'bg-amber-100 text-amber-700 hover:bg-amber-100'
                      }`}>{cand.verdict}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/60 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 tracking-tight mb-6">Recent Activity</h2>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="relative flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center shrink-0 z-10">
                      <activity.icon className="w-4 h-4 text-slate-500" />
                    </div>
                    <div className="pt-1">
                      <p className="text-sm text-slate-900">
                        <span className="font-semibold">{activity.user}</span> {activity.action} <span className="font-medium text-[#2563EB]">{activity.target}</span>
                      </p>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1"><Clock className="w-3 h-3" /> {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
