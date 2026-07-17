import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function RecruiterDashboard() {
  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-900">
      {/* Sidebar Placeholder */}
      <div className="w-64 bg-white dark:bg-slate-800 border-r p-6 space-y-4">
        <h2 className="text-xl font-bold text-primary mb-8">VeriHire Recruiter</h2>
        <nav className="space-y-2">
          <a href="#" className="block px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-md font-medium">Dashboard</a>
          <a href="#" className="block px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-md">Jobs</a>
          <a href="#" className="block px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-md">Candidates</a>
          <a href="#" className="block px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-md">Reports</a>
        </nav>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h1>
          <Button>+ Create New Job</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Total Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">12</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Candidates</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">148</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Interviews</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">34</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
