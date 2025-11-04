
import React from 'react';
import type { FollowUpQuestion } from '../types';

interface ResultsDisplayProps {
  questions: FollowUpQuestion[];
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
    <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 animate-pulse">
                <div className="h-4 bg-slate-200 rounded w-3/4 mb-4"></div>
                <div className="h-3 bg-slate-200 rounded w-1/2"></div>
            </div>
        ))}
    </div>
);

const InitialState: React.FC = () => (
    <div className="text-center py-12 px-6 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300">
        <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-slate-800">Ready to start?</h3>
        <p className="mt-1 text-sm text-slate-500">
            Fill out the form above and click "Generate Follow-ups" to see AI-powered questions here.
        </p>
    </div>
);

const QuestionCard: React.FC<{ question: FollowUpQuestion, index: number }> = ({ question, index }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 transform hover:scale-[1.02] transition-transform duration-200">
        <h3 className="text-lg font-semibold text-indigo-700 mb-2">
            <span className="text-slate-400 font-normal mr-2">{index + 1}.</span>
            {question.followup_question}
        </h3>
        <div className="pl-6 border-l-2 border-indigo-100">
            <p className="text-sm text-slate-600 italic">
                <span className="font-semibold not-italic text-slate-700">Rationale:</span> {question.rationale}
            </p>
        </div>
    </div>
);

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ questions, isLoading, error }) => {
    if (isLoading) {
        return <LoadingSkeleton />;
    }
    if (error) {
        return (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
                <p className="font-bold">Error</p>
                <p>{error}</p>
            </div>
        );
    }
    if (questions.length === 0) {
        return <InitialState />;
    }

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 text-slate-800">Generated Follow-up Questions</h2>
            <div className="space-y-4">
                {questions.map((q, index) => (
                    <QuestionCard key={index} question={q} index={index} />
                ))}
            </div>
        </div>
    );
};

export default ResultsDisplay;
