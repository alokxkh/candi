const express = require('express');
const router = express.Router();
const Candidate = require('../models/Candidate');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args)); // Dynamic import for node-fetch if using commonjs, or native fetch in node 18+

// Basic Matching Logic
router.post('/', async (req, res) => {
  try {
    const { requiredSkills, minExperience } = req.body;
    
    if (!requiredSkills || !Array.isArray(requiredSkills)) {
      return res.status(400).json({ error: 'requiredSkills array is mandatory' });
    }

    const minExp = minExperience || 0;
    const candidates = await Candidate.find({ experience: { $gte: minExp } });

    const matchedCandidates = candidates.map(candidate => {
      // Create case-insensitive matching
      const reqSkillsLower = requiredSkills.map(s => s.toLowerCase());
      const matchedSkills = candidate.skills.filter(skill =>
        reqSkillsLower.includes(skill.toLowerCase())
      );
      
      const score = requiredSkills.length > 0 
        ? matchedSkills.length / requiredSkills.length 
        : 0;

      return {
        ...candidate.toObject(),
        matchScore: parseFloat((score * 100).toFixed(2)),
        matchedSkills
      };
    }).sort((a, b) => b.matchScore - a.matchScore);

    res.json(matchedCandidates);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server Error' });
  }
});

// AI-Based Candidate Suggestion
router.post('/ai/shortlist', async (req, res) => {
  try {
    const { requiredSkills, minExperience, candidates } = req.body;

    if (!candidates || candidates.length === 0) {
      return res.status(400).json({ error: 'Provide candidates to shortlist' });
    }

    const candidatesListString = candidates.map((c, i) => {
      return `${i + 1}. ${c.name} - Skills: ${c.skills.join(', ')} - Experience: ${c.experience} years`;
    }).join('\n');

    const prompt = `
    Job requires: ${requiredSkills.join(', ')} (Min ${minExperience || 0} years experience)
    
    Candidates:
    ${candidatesListString}
    
    Rank the top 3 candidates and explain why each is suitable. Be concise and provide the response in a structured text format.
    `;

    // Native Node 18+ fetch
    const response = await globalThis.fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo", // Using a reliable available model fallback
        messages: [
          { role: "system", content: "You are an expert HR recruiter." },
          { role: "user", content: prompt }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`OpenRouter API error: ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    const aiSuggestion = data.choices[0].message.content;

    res.json({ aiRecommendation: aiSuggestion });
  } catch (err) {
    console.error("AI matching error:", err);
    res.status(500).json({ error: 'Failed to connect to AI' });
  }
});

module.exports = router;
