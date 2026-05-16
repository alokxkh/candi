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
    <div className="glass p-6 rounded-2xl mt-6">
      <div className="flex justify-between items-center mb-6 border-b border-white/30 pb-4">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <span className="bg-yellow-100 text-yellow-600 p-2 rounded-lg text-lg">⭐</span>
          Top Matches
        </h2>
        <button 
          onClick={getAiRecommendation} 
          disabled={loadingAi}
          className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl text-sm font-bold hover:from-purple-700 hover:to-pink-600 disabled:opacity-70 disabled:scale-100 transition-all shadow-md shadow-purple-500/30 hover:shadow-lg hover:shadow-purple-500/40 hover:-translate-y-0.5 flex items-center gap-2"
        >
          {loadingAi ? '✨ Analyzing with AI...' : '✨ Ask AI for Insights'}
        </button>
      </div>

      {aiRecommendation && (
        <div className="mb-8 p-6 bg-white/80 rounded-2xl border border-purple-200 shadow-xl shadow-purple-500/10 animate-pulse-glow relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500"></div>
          <h3 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600 mb-3 flex items-center gap-2 text-lg">
            <span className="text-2xl animate-float">🤖</span> AI Talent Insights
          </h3>
          <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed font-medium">
            {aiRecommendation}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {candidates.map((candidate, index) => (
          <div key={candidate._id} className="bg-white/60 p-5 border border-white/50 rounded-xl hover:-translate-y-1 hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-1.5 h-full ${
              candidate.matchScore >= 80 ? 'bg-gradient-to-b from-green-400 to-emerald-600' : 
              candidate.matchScore >= 50 ? 'bg-gradient-to-b from-yellow-400 to-amber-500' : 'bg-gradient-to-b from-red-400 to-rose-600'
            }`}></div>
            
            <div className="flex justify-between items-start pl-2">
              <div>
                <h3 className="font-bold text-xl text-gray-900 group-hover:text-indigo-700 transition-colors">
                  <span className="text-gray-400 mr-2">#{index + 1}</span>
                  {candidate.name}
                </h3>
                <p className="text-sm text-gray-500 font-medium">{candidate.email} &bull; {candidate.experience} years exp.</p>
              </div>
              <div className="text-right">
                <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-extrabold shadow-sm ${
                  candidate.matchScore >= 80 ? 'bg-green-100 text-green-700 border border-green-200' : 
                  candidate.matchScore >= 50 ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' : 'bg-red-100 text-red-700 border border-red-200'
                }`}>
                  {candidate.matchScore}% Match
                </span>
              </div>
            </div>

            <div className="mt-4 pl-2">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Skill Overview</h4>
              <div className="flex flex-wrap gap-2">
                {candidate.matchedSkills?.map((skill, idx) => (
                  <span key={idx} className="bg-green-50 border border-green-200 text-green-700 text-xs font-bold px-2.5 py-1 rounded-md shadow-sm flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    {skill}
                  </span>
                ))}
                {candidate.skills.filter(s => !candidate.matchedSkills?.includes(s)).map((skill, idx) => (
                  <span key={`un-${idx}`} className="bg-gray-100 text-gray-500 text-xs font-semibold px-2.5 py-1 rounded-md border border-gray-200">
                    {skill}
                  </span>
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
