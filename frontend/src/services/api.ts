import axios from 'axios';

export const API_BASE_URL = "http://localhost:8000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true
});

export default api;
export interface AnalyzeJobRequest {
  jobDescription: string;
}

export interface AssessmentBlueprint {
  type: string;
  title: string;
  duration: string;
  difficulty?: string;
  reason?: string;
}

export interface EvaluationCriteria {
  name: string;
  weight: number;
}

export interface JobAnalyzeResponse {
  jobTitle: string;
  experience: string;
  difficulty: string;
  summary: string;
  requiredSkills: string[];
  preferredSkills: string[];
  coreResponsibilities: string[];
  resumeClaimsToVerify: string[];
  assessmentBlueprint: AssessmentBlueprint[];
  interviewBlueprint: string[];
  evaluationCriteria: EvaluationCriteria[];
}

export const analyzeJob = async (jobDescription: string): Promise<JobAnalyzeResponse> => {
  const response = await fetch(`${API_BASE_URL}/analyze-job`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ jobDescription }),
  });

  if (!response.ok) {
    throw new Error('Failed to analyze job description');
  }

  return response.json();
};
