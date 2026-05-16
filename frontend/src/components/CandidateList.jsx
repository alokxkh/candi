import React from 'react';

const CandidateList = ({ candidates }) => {
  if (!candidates || candidates.length === 0) {
    return <p className="text-gray-500 text-sm">No candidates available.</p>;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-4">All Candidates</h2>
      <div className="space-y-4">
        {candidates.map(candidate => (
          <div key={candidate._id} className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-lg text-gray-900">{candidate.name}</h3>
            <p className="text-sm text-gray-600">{candidate.email}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {candidate.skills.map((skill, idx) => (
                <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{skill}</span>
              ))}
            </div>
            <p className="text-sm mt-2 text-gray-700">Experience: <span className="font-medium">{candidate.experience} years</span></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CandidateList;
