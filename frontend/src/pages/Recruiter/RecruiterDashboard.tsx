import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Briefcase, Users, LayoutDashboard } from "lucide-react";


export default function RecruiterDashboard() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900 pb-24">
      <main className="max-w-5xl mx-auto pt-16 px-6 space-y-12">
        
        <motion.div initial="initial" animate="animate" variants={fadeIn} className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <LayoutDashboard className="w-6 h-6 text-[#2563EB]" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Recruiter Dashboard</h1>
            <p className="text-slate-500">Manage your hiring pipelines and candidates.</p>
          </div>
        </motion.div>

        <motion.div initial="initial" animate="animate" variants={fadeIn} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <Link to="/start-hiring" className="block group">
            <div className="bg-white p-8 rounded-[24px] border border-slate-200/60 shadow-sm group-hover:shadow-md group-hover:border-blue-200 transition-all">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
                <Briefcase className="w-6 h-6 text-[#2563EB]" />
              </div>
              <h2 className="text-xl font-bold mb-2">Start Hiring</h2>
              <p className="text-slate-500 text-sm mb-6">Create a new AI-powered hiring pipeline for a role.</p>
              <span className="text-[#2563EB] font-semibold text-sm">Create Pipeline &rarr;</span>
            </div>
          </Link>

          <Link to="/recruiter/candidates" className="block group">
            <div className="bg-white p-8 rounded-[24px] border border-slate-200/60 shadow-sm group-hover:shadow-md group-hover:purple-200 transition-all">
              <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-purple-100 transition-colors">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h2 className="text-xl font-bold mb-2">Candidates</h2>
              <p className="text-slate-500 text-sm mb-6">View and manage all candidates in your active pipelines.</p>
              <span className="text-purple-600 font-semibold text-sm">View Candidates &rarr;</span>
            </div>
          </Link>

        </motion.div>
      </main>
    </div>
  );
}