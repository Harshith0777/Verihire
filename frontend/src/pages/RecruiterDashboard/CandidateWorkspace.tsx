import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";
import ResumeTab from "./ResumeTab";
import CandidateAssessment from "../CandidatePortal/CandidateAssessment";


export default function CandidateWorkspace() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("resume");

  // In a real app, fetch candidate data based on candidateId.
  // Using dummy data for MVP.
  const candidate = {
    name: "Jane Doe",
    role: "Senior Frontend Engineer",
    avatar: "https://i.pravatar.cc/150?u=jane"
  };

  const tabs = [
    { id: "resume", label: "Resume Analysis" },
    { id: "assessment", label: "Assessment Results" },
    { id: "evidence", label: "Evidence Engine" },
    { id: "interview", label: "Adaptive Interview" },
    { id: "report", label: "Hiring Intelligence Report" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "resume":
        return <ResumeTab />;
      case "assessment":
        return <CandidateAssessment isEmbedded={true} />;
      case "evidence":
      case "interview":
      case "report":
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 bg-slate-50/50">
            <div className="text-center p-8 bg-white rounded-2xl border border-slate-200 shadow-sm max-w-sm">
              <p className="font-semibold text-slate-900 mb-2">Content Not Available</p>
              <p className="text-sm text-slate-500">This section is currently under development.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#FAFAFA]">
      
      {/* Workspace Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-6">
          <Button variant="ghost" size="sm" onClick={() => navigate("/recruiter/candidates")} className="text-slate-500 hover:text-slate-900 -ml-2">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          
          <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
            <img src={candidate.avatar} alt={candidate.name} className="w-10 h-10 rounded-full bg-slate-200 border border-slate-200 object-cover" />
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">{candidate.name}</h1>
              <p className="text-sm text-slate-500 font-medium">{candidate.role}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" className="text-slate-600 bg-white border-slate-300 gap-2 shadow-sm hidden md:flex cursor-not-allowed opacity-50" disabled title="Sharing is currently disabled in the demo environment">
            <ExternalLink className="w-4 h-4" /> Share Profile
          </Button>
          <Button className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white shadow-sm font-semibold cursor-not-allowed opacity-50" disabled title="Offer extension requires HR approval in the demo environment">
            Extend Offer
          </Button>
        </div>
      </header>

      {/* Tabs Navigation */}
      <div className="bg-white border-b border-slate-200 px-8 shrink-0">
        <div className="flex gap-8 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors duration-200 ${
                activeTab === tab.id 
                  ? "border-[#2563EB] text-[#2563EB]" 
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content Container */}
      <div className="flex-1 overflow-hidden bg-[#FAFAFA]">
        {renderTabContent()}
      </div>

    </div>
  );
}
