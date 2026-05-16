import React, { useState } from 'react';

const CandidateForm = ({ onCandidateAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    skills: '',
    experience: '',
    bio: '',
    projects: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
        experience: Number(formData.experience)
      };

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiUrl}/api/candidates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        setFormData({ name: '', email: '', skills: '', experience: '', bio: '', projects: '' });
        onCandidateAdded();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "mt-1 block w-full rounded-lg bg-white/50 border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 sm:text-sm p-3 transition-all duration-200 outline-none";

  return (
    <div className="glass p-6 rounded-2xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg text-lg">👨‍💻</span>
        Add Candidate
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700">Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required className={inputClasses} placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700">Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required className={inputClasses} placeholder="john@example.com" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700">Skills (comma separated)</label>
          <input type="text" name="skills" value={formData.skills} onChange={handleChange} required className={inputClasses} placeholder="React, Node.js, MongoDB" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700">Experience (Years)</label>
          <input type="number" name="experience" value={formData.experience} onChange={handleChange} required min="0" className={inputClasses} placeholder="3" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700">Bio</label>
          <textarea name="bio" value={formData.bio} onChange={handleChange} rows="2" className={inputClasses} placeholder="A short bio..."></textarea>
        </div>
        <button type="submit" disabled={loading} className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 hover:scale-[1.02] transition-all duration-200">
          {loading ? 'Adding...' : 'Add Candidate'}
        </button>
      </form>
    </div>
  );
};

export default CandidateForm;
