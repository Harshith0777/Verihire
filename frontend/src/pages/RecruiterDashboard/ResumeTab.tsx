import { Badge } from "@/components/ui/badge";
import { FileText, Briefcase, GraduationCap, Code, CheckCircle2 } from "lucide-react";

export default function ResumeTab() {
  return (
    <div className="h-full bg-[#FAFAFA] flex flex-col md:flex-row gap-6 p-6 overflow-hidden">
      
      {/* Left: Document Preview Mockup */}
      <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-y-auto p-8 relative flex flex-col">
        <div className="absolute top-0 right-0 p-4">
          <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-none font-semibold shadow-none">
            Original Document
          </Badge>
        </div>
        
        <div className="max-w-2xl mx-auto w-full font-serif space-y-8 text-slate-800 flex-1 pb-10">
          <div className="border-b-2 border-slate-800 pb-4 mb-6">
            <h1 className="text-4xl font-bold mb-2">Jane Doe</h1>
            <p className="text-slate-600 font-sans">jane.doe@example.com | (555) 123-4567 | San Francisco, CA | github.com/janedoe</p>
          </div>

          <div>
            <h2 className="text-xl font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5" /> Experience
            </h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-lg">Senior Frontend Engineer</h3>
                  <span className="text-sm font-sans text-slate-500">2021 - Present</span>
                </div>
                <p className="font-semibold text-slate-700 italic mb-2">TechCorp Inc.</p>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  <li>Led the migration of a legacy Angular application to React 18, improving initial load time by 40%.</li>
                  <li>Architected a scalable design system used by 5+ product teams across the organization.</li>
                  <li>Mentored junior engineers and conducted weekly pair-programming sessions.</li>
                </ul>
              </div>
              
              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-lg">Frontend Developer</h3>
                  <span className="text-sm font-sans text-slate-500">2018 - 2021</span>
                </div>
                <p className="font-semibold text-slate-700 italic mb-2">WebSolutions Co.</p>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  <li>Developed responsive user interfaces for e-commerce clients using React and Redux.</li>
                  <li>Implemented complex animations resulting in a 20% increase in user engagement.</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <GraduationCap className="w-5 h-5" /> Education
            </h2>
            <div>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-lg">B.S. Computer Science</h3>
                <span className="text-sm font-sans text-slate-500">2014 - 2018</span>
              </div>
              <p className="font-semibold text-slate-700 italic">University of Technology</p>
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Code className="w-5 h-5" /> Skills
            </h2>
            <p className="text-slate-700 leading-relaxed">
              <strong>Languages:</strong> JavaScript (ES6+), TypeScript, HTML5, CSS3/SASS, Python<br/>
              <strong>Frameworks:</strong> React, Next.js, Node.js, Express, Tailwind CSS<br/>
              <strong>Tools:</strong> Git, Webpack, Vite, Jest, Cypress, Docker, AWS
            </p>
          </div>
        </div>
      </div>

      {/* Right: Extracted Intelligence */}
      <div className="w-full md:w-80 lg:w-96 flex flex-col gap-6 overflow-y-auto pr-2 pb-10">
        
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500" /> Match Analysis
          </h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center border-4 border-green-100 shrink-0">
              <span className="text-xl font-black text-green-600">92%</span>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Excellent Match</p>
              <p className="text-xs text-slate-500">Strong alignment with Senior React Engineer requirements.</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex-1">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#2563EB]" /> Extracted Skills
          </h3>
          
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Frontend Core</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-blue-50 text-blue-700">React 18</Badge>
                <Badge variant="secondary" className="bg-blue-50 text-blue-700">TypeScript</Badge>
                <Badge variant="secondary" className="bg-blue-50 text-blue-700">Next.js</Badge>
                <Badge variant="secondary" className="bg-slate-100 text-slate-600">Tailwind CSS</Badge>
              </div>
            </div>
            
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Architecture</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-purple-50 text-purple-700">Design Systems</Badge>
                <Badge variant="secondary" className="bg-purple-50 text-purple-700">State Management</Badge>
                <Badge variant="secondary" className="bg-purple-50 text-purple-700">Performance Optimization</Badge>
              </div>
            </div>
            
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Experience Level</p>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="font-semibold text-slate-900 text-sm">6 Years Total</p>
                  <p className="text-xs text-slate-500">Exceeds 5 year requirement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
      
    </div>
  );
}
