import React, { useState } from 'react';

const JobRequirementForm = ({ onShortlist }) => {
  const [formData, setFormData] = useState({
    requiredSkills: '',
    minExperience: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMatch = async () => {
    setLoading(true);
    try {
      const payload = {
        requiredSkills: formData.requiredSkills.split(',').map(s => s.trim()).filter(s => s),
        minExperience: Number(formData.minExperience)
      };

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiUrl}/api/match`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        const data = await res.json();
        onShortlist(data, payload);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "mt-1 block w-full rounded-lg bg-white/50 border-gray-200 shadow-sm focus:border-green-500 focus:ring-2 focus:ring-green-500/20 sm:text-sm p-3 transition-all duration-200 outline-none";

  return (
    <div className="glass p-6 rounded-2xl mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="bg-green-100 text-green-600 p-2 rounded-lg text-lg">🎯</span>
        Job Requirements
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700">Required Skills</label>
          <input type="text" name="requiredSkills" value={formData.requiredSkills} onChange={handleChange} className={inputClasses} placeholder="React, Node.js" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700">Min Experience (Years)</label>
          <input type="number" name="minExperience" value={formData.minExperience} onChange={handleChange} min="0" className={inputClasses} placeholder="2" />
        </div>
        <button onClick={handleMatch} disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 hover:scale-[1.02] transition-all duration-200">
          {loading ? 'Analyzing Matches...' : 'Find Top Matches'}
        </button>
      </div>
    </div>
  );
};

export default JobRequirementForm;
