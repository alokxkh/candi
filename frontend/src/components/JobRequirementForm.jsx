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

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Job Requirements</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Required Skills</label>
          <input type="text" name="requiredSkills" value={formData.requiredSkills} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" placeholder="React, Node.js" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Min Experience (Years)</label>
          <input type="number" name="minExperience" value={formData.minExperience} onChange={handleChange} min="0" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
        </div>
        <button onClick={handleMatch} disabled={loading} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
          {loading ? 'Matching...' : 'Find Matches'}
        </button>
      </div>
    </div>
  );
};

export default JobRequirementForm;
