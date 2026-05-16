import React, { useState, useEffect } from 'react';
import CandidateForm from './components/CandidateForm';
import JobRequirementForm from './components/JobRequirementForm';
import CandidateList from './components/CandidateList';
import ShortlistedDisplay from './components/ShortlistedDisplay';

function App() {
  const [candidates, setCandidates] = useState([]);
  const [shortlisted, setShortlisted] = useState([]);
  const [jobRequirements, setJobRequirements] = useState(null);

  const fetchCandidates = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiUrl}/api/candidates`);
      if (res.ok) {
        const data = await res.json();
        setCandidates(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleShortlist = (matchedCandidates, requirements) => {
    setShortlisted(matchedCandidates);
    setJobRequirements(requirements);
  };

  return (
    <div className="min-h-screen text-gray-900 font-sans pb-12">
      <header className="glass-header sticky top-0 z-50 shadow-lg py-5 mb-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-4xl animate-float block">🤖</span>
            <h1 className="text-3xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-200">
              AI Recruiter
            </h1>
          </div>
          <p className="hidden sm:block text-indigo-100 font-medium tracking-wide bg-indigo-900/30 px-4 py-1.5 rounded-full border border-indigo-400/30">
            Smart Candidate Shortlisting
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Forms */}
          <div className="lg:col-span-4 space-y-6">
            <JobRequirementForm onShortlist={handleShortlist} />
            <CandidateForm onCandidateAdded={fetchCandidates} />
          </div>

          {/* Right Column: Display */}
          <div className="lg:col-span-8">
            {shortlisted.length > 0 ? (
              <ShortlistedDisplay 
                candidates={shortlisted} 
                jobRequirements={jobRequirements} 
              />
            ) : (
              <CandidateList candidates={candidates} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
