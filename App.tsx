
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import InterviewForm from './components/InterviewForm';
import ResultsDisplay from './components/ResultsDisplay';
import { generateFollowUps } from './services/geminiService';
import type { InterviewData, FollowUpQuestion } from './types';

const App: React.FC = () => {
  const [interviewData, setInterviewData] = useState<InterviewData>({
    question: "Tell me about a time you handled conflicting priorities.",
    answer: "In my last role, we had two urgent client requests. I triaged by impact, aligned stakeholders, and delivered the highest priority item first, while communicating a revised timeline for the second. Both clients were satisfied with the outcome.",
    role: "Senior Backend Engineer",
    interviewType: "Behavioral"
  });
  const [followUpQuestions, setFollowUpQuestions] = useState<FollowUpQuestion[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = useCallback(async (data: InterviewData) => {
    setIsLoading(true);
    setError(null);
    setFollowUpQuestions([]);
    try {
      const result = await generateFollowUps(data);
      setFollowUpQuestions(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-slate-600 mb-8 text-lg">
            Generate high-quality, contextual follow-up questions to dive deeper into candidate responses and identify the best talent.
          </p>
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200">
            <InterviewForm 
              initialData={interviewData}
              onSubmit={handleFormSubmit} 
              isLoading={isLoading} 
            />
          </div>
          <div className="mt-10">
            <ResultsDisplay 
              questions={followUpQuestions}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
