import React from 'react';

const WoyageLogo: React.FC = () => (
    <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-inner">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
            Woyage <span className="font-light text-indigo-300">AI</span>
        </h1>
    </div>
);

const Header: React.FC = () => {
    return (
        <header className="relative bg-indigo-700 shadow-md overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-800 opacity-75"></div>
            <div className="relative container mx-auto px-4 py-10 flex flex-col sm:flex-row justify-between items-center">
                <WoyageLogo />
                <p className="mt-2 sm:mt-0 text-indigo-200">Simplifying Your Job Search</p>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-16">
                <svg className="w-full h-full text-slate-50" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0,100 C20,0 80,0 100,100 Z"></path>
                </svg>
            </div>
        </header>
    );
};

export default Header;