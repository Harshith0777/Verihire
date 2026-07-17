import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MoreHorizontal, Plus } from "lucide-react";

export default function JobsList() {
  const activeJobs = [
    { id: "REQ-042", title: "Senior Frontend Engineer", department: "Engineering", candidates: 124, status: "Active", daysOpen: 14 },
    { id: "REQ-045", title: "Product Designer", department: "Design", candidates: 85, status: "Active", daysOpen: 21 },
    { id: "REQ-048", title: "Data Scientist", department: "Data", candidates: 42, status: "Closing Soon", daysOpen: 45 },
    { id: "REQ-051", title: "DevOps Engineer", department: "Engineering", candidates: 18, status: "Draft", daysOpen: 0 }
  ];

  return (
    <div className="p-8 pb-32 max-w-[1400px] mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Active Requisitions</h1>
          <p className="text-slate-500 mt-1">Manage and track your open job postings.</p>
        </div>
        <Button className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white shadow-sm font-semibold rounded-full px-6" asChild>
          <Link to="/recruiter/jobs/create">
            <Plus className="w-4 h-4 mr-2" />
            Create Job
          </Link>
        </Button>
      </div>

      {/* Placeholder Content Area */}
      <div className="bg-white rounded-[24px] border border-slate-200/60 shadow-sm overflow-hidden min-h-[500px]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 bg-slate-50/50 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Job Title</th>
                <th className="px-6 py-4 font-medium">Candidates</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Days Open</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activeJobs.map((job, i) => (
                <tr key={i} className="bg-white hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-900">{job.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{job.id} &bull; {job.department}</p>
                  </td>
                  <td className="px-6 py-4 font-medium">{job.candidates}</td>
                  <td className="px-6 py-4">
                    <Badge className={`font-medium ${
                      job.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 
                      job.status === 'Closing Soon' ? 'bg-amber-100 text-amber-700 hover:bg-amber-100' : 
                      'bg-slate-100 text-slate-700 hover:bg-slate-100'
                    } border-none`}>
                      {job.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{job.daysOpen}d</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-900 p-2"><MoreHorizontal className="w-4 h-4"/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Placeholder for Empty State or Additional Content */}
        <div className="flex flex-col items-center justify-center h-48 border-t border-slate-100 text-slate-400 border-dashed m-6 rounded-2xl bg-slate-50/50">
          <Briefcase className="w-8 h-8 mb-2 opacity-50" />
          <p className="text-sm">More active requisitions will appear here as they are published.</p>
        </div>
      </div>
    </div>
  );
}
