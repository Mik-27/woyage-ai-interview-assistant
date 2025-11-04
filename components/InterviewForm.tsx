import React, { useState } from 'react';
import type { InterviewData } from '../types';

interface InterviewFormProps {
  initialData: InterviewData;
  onSubmit: (data: InterviewData) => void;
  isLoading: boolean;
}

const FormField: React.FC<{ label: string; id: string; children: React.ReactNode; description?: string }> = ({ label, id, children, description }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-semibold text-slate-700">
            {label}
        </label>
        <div className="mt-1">
            {children}
        </div>
        {description && <p className="mt-2 text-xs text-slate-500">{description}</p>}
    </div>
);

const InterviewForm: React.FC<InterviewFormProps> = ({ initialData, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<InterviewData>(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Role" id="role">
            <input
                type="text"
                name="role"
                id="role"
                value={formData.role}
                onChange={handleChange}
                className="block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-white"
                placeholder="e.g., Senior Software Engineer"
            />
        </FormField>
        <FormField label="Interview Type" id="interviewType">
            <input
                type="text"
                name="interviewType"
                id="interviewType"
                value={formData.interviewType}
                onChange={handleChange}
                className="block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-white"
                placeholder="e.g., Behavioral, Technical"
            />
        </FormField>
      </div>

      <FormField label="Original Interview Question" id="question">
        <textarea
          name="question"
          id="question"
          rows={2}
          value={formData.question}
          onChange={handleChange}
          required
          className="block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm bg-white"
          placeholder="e.g., Tell me about a time..."
        />
      </FormField>

      <FormField label="Candidate's Answer" id="answer">
        <textarea
          name="answer"
          id="answer"
          rows={5}
          value={formData.answer}
          onChange={handleChange}
          required
          className="block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm bg-white"
          placeholder="Enter the candidate's full response here."
        />
      </FormField>

      <div className="pt-2 flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : 'Generate Follow-ups'}
        </button>
      </div>
    </form>
  );
};

export default InterviewForm;