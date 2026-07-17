import { BrainCircuit, ShieldAlert } from "lucide-react";

export default function Settings() {
  return (
    <div className="p-8 pb-32 max-w-[1000px] mx-auto space-y-8">
      
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">AI Engine Settings</h1>
        <p className="text-slate-500 mt-1">Configure how VeriHire's AI analyzes and scores candidates.</p>
      </div>

      <div className="space-y-6">
        
        {/* Core Settings */}
        <div className="bg-white p-6 rounded-[24px] border border-slate-200/60 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-[#7C3AED]">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Evaluation Strictness</h2>
              <p className="text-sm text-slate-500">Adjust the leniency of technical grading.</p>
            </div>
          </div>
          
          <div className="space-y-4 pt-2">
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div>
                <p className="font-semibold text-slate-900 text-sm">Code Quality Weight</p>
                <p className="text-xs text-slate-500">How much emphasis is placed on clean architecture.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500">Low</span>
                <input type="range" className="w-32 accent-[#2563EB]" defaultValue={80} />
                <span className="text-xs font-bold text-slate-900">High</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div>
                <p className="font-semibold text-slate-900 text-sm">Algorithm Efficiency</p>
                <p className="text-xs text-slate-500">How much emphasis is placed on Big-O performance.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500">Low</span>
                <input type="range" className="w-32 accent-[#2563EB]" defaultValue={50} />
                <span className="text-xs font-bold text-slate-900">High</span>
              </div>
            </div>
          </div>
        </div>

        {/* Anti-Cheating Settings */}
        <div className="bg-white p-6 rounded-[24px] border border-slate-200/60 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Integrity & Anti-Cheating</h2>
              <p className="text-sm text-slate-500">Configure thresholds for automated lockouts.</p>
            </div>
          </div>
          
          <div className="space-y-4 pt-2">
            <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 cursor-pointer">
              <div>
                <p className="font-semibold text-slate-900 text-sm">Invisible Honeypot Enabled</p>
                <p className="text-xs text-slate-500">Injects invisible prompt traps to catch LLM copy-pasting.</p>
              </div>
              <div className="relative inline-flex items-center">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:bg-[#2563EB] peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
              </div>
            </label>
            
            <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 cursor-pointer">
              <div>
                <p className="font-semibold text-slate-900 text-sm">Max Tab Switches (Focus Loss)</p>
                <p className="text-xs text-slate-500">Number of times candidate can leave browser before lockout.</p>
              </div>
              <select className="bg-white border border-slate-200 text-sm rounded-lg px-3 py-1 outline-none focus:border-[#2563EB]">
                <option>1 Warning</option>
                <option>3 Warnings</option>
                <option selected>5 Warnings</option>
                <option>Disabled</option>
              </select>
            </label>
          </div>
        </div>

      </div>
    </div>
  );
}
