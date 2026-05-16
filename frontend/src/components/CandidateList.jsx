import React from 'react';

const CandidateList = ({ candidates }) => {
  if (!candidates || candidates.length === 0) {
    return (
      <div className="glass p-10 rounded-2xl flex flex-col items-center justify-center text-center">
        <span className="text-4xl mb-4 opacity-50">📂</span>
        <h3 className="text-xl font-bold text-gray-700">No Candidates Yet</h3>
        <p className="text-gray-500 mt-2">Add some candidates to get started.</p>
      </div>
    );
  }

  return (
    <div className="glass p-6 rounded-2xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="bg-blue-100 text-blue-600 p-2 rounded-lg text-lg">👥</span>
        Candidate Database
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {candidates.map(candidate => (
          <div key={candidate._id} className="bg-white/60 p-5 border border-white/40 rounded-xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
            <h3 className="font-bold text-lg text-gray-900">{candidate.name}</h3>
            <p className="text-sm text-gray-500 font-medium mb-3">{candidate.email}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {candidate.skills.map((skill, idx) => (
                <span key={idx} className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
            <p className="text-sm text-gray-700">
              <span className="font-semibold">{candidate.experience}</span> years experience
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CandidateList;
