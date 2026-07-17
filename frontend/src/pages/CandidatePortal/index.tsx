import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CandidatePortal() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">VeriHire Candidate Portal</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium">Jane Doe</span>
            <Button variant="outline" size="sm">Logout</Button>
          </div>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Apply for Senior Frontend Engineer</CardTitle>
            <CardDescription>Upload your resume to begin the AI assessment process.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Resume (PDF)</label>
              <Input type="file" accept=".pdf" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">GitHub URL (Optional)</label>
              <Input type="url" placeholder="https://github.com/username" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Portfolio URL (Optional)</label>
              <Input type="url" placeholder="https://yourportfolio.com" />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Analyze Resume & Continue</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
