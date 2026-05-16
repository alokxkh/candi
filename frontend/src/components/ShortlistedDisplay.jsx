import React, { useState } from 'react';

const ShortlistedDisplay = ({ candidates, jobRequirements }) => {
  const [aiRecommendation, setAiRecommendation] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);

  if (!candidates || candidates.length === 0) {
    return null;
  }

  const getAiRecommendation = async () => {
    setLoadingAi(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiUrl}/api/match/ai/shortlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requiredSkills: jobRequirements.requiredSkills,
          minExperience: jobRequirements.minExperience,
          candidates: candidates.slice(0, 5) // Send top 5 to AI
        })
      });
      if (res.ok) {
        const data = await res.json();
        setAiRecommendation(data.aiRecommendation);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Shortlisted Candidates</h2>
        <button 
          onClick={getAiRecommendation} 
          disabled={loadingAi}
          className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700 disabled:bg-purple-300 transition-colors shadow-sm"
        >
          {loadingAi ? 'Asking AI...' : 'Get AI Recommendation'}
        </button>
      </div>

      {aiRecommendation && (
        <div className="mb-6 p-4 bg-purple-50 rounded-lg border border-purple-100 shadow-sm">
          <h3 className="font-semibold text-purple-800 mb-2 flex items-center gap-2">
            <span className="text-xl">🤖</span> AI Recommendation
          </h3>
          <p className="text-sm text-purple-900 whitespace-pre-line leading-relaxed">{aiRecommendation}</p>
        </div>
      )}

      <div className="space-y-4">
        {candidates.map((candidate, index) => (
          <div key={candidate._id} className="p-4 border border-gray-200 rounded-lg relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-1 h-full ${
              candidate.matchScore >= 80 ? 'bg-green-500' : 
              candidate.matchScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
            }`}></div>
            
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  <span className="text-gray-500 mr-2">#{index + 1}</span>
                  {candidate.name}
                </h3>
                <p className="text-sm text-gray-600">{candidate.email} | {candidate.experience} years exp.</p>
              </div>
              <div className="text-right">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                  candidate.matchScore >= 80 ? 'bg-green-100 text-green-800' : 
                  candidate.matchScore >= 50 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                }`}>
                  {candidate.matchScore}% Match
                </span>
              </div>
            </div>

            <div className="mt-3">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Matched Skills</h4>
              <div className="flex flex-wrap gap-2">
                {candidate.matchedSkills?.map((skill, idx) => (
                  <span key={idx} className="bg-green-50 border border-green-200 text-green-700 text-xs px-2 py-1 rounded-full">✓ {skill}</span>
                ))}
                {candidate.skills.filter(s => !candidate.matchedSkills?.includes(s)).map((skill, idx) => (
                  <span key={`un-${idx}`} className="bg-gray-50 text-gray-500 text-xs px-2 py-1 rounded-full border border-gray-200">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShortlistedDisplay;
