import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="px-6 py-4 flex justify-between items-center bg-white dark:bg-slate-800 shadow-sm">
        <h1 className="text-2xl font-bold text-primary">VeriHire</h1>
        <div className="space-x-4">
          <Button variant="ghost">Login</Button>
          <Button>Get Started</Button>
        </div>
      </header>
      
      <main className="flex-grow flex flex-col items-center justify-center text-center p-6">
        <h2 className="text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
          The AI Hiring Intelligence Platform
        </h2>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mb-8">
          Identify genuinely skilled candidates with AI-assisted job analysis, adaptive interviews, and evidence-based reports. Say goodbye to hiring guesswork.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link to="/recruiter/dashboard">I'm a Recruiter</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/candidate/portal">I'm a Candidate</Link>
          </Button>
        </div>
      </main>
      
      <footer className="text-center py-6 text-slate-500">
        &copy; 2026 VeriHire. All rights reserved.
      </footer>
    </div>
  );
}
