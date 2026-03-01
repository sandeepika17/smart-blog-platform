const express = require('express');
const axios = require('axios');
const { protect } = require('../middleware/auth');

const router = express.Router();

const callGroq = async (prompt) => {
  try {
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1024,
        temperature: 0.8,
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data.choices[0].message.content;
  } catch (error) {
    // Show full error details
    console.error('❌ Groq Full Error:', JSON.stringify(error.response?.data, null, 2));
    console.error('❌ Groq Status:', error.response?.status);
    console.error('❌ Groq Key exists:', process.env.GROQ_API_KEY ? 'YES ✅' : 'NO ❌');
    console.error('❌ Groq Key starts with:', process.env.GROQ_API_KEY?.substring(0, 8));
    throw new Error(error.response?.data?.error?.message || 'Groq API call failed');
  }
};

// POST /api/ai/generate
router.post('/generate', protect, async (req, res) => {
  try {
    const { topic, tone } = req.body;
    if (!topic) return res.status(400).json({ message: 'Topic is required' });

    const prompt = `Write a well-structured blog post about "${topic}".
Tone: ${tone || 'informative and engaging'}.
Format: Include a title line starting with #, an introduction, 3-4 sections with ## headings, and a conclusion.
Length: Around 500-700 words.
Return only the blog content, no extra commentary.`;

    const content = await callGroq(prompt);
    res.json({ content });
  } catch (error) {
    console.error('Generate Error:', error.message);
    res.status(500).json({ message: `AI generation failed: ${error.message}` });
  }
});

// POST /api/ai/summarize
router.post('/summarize', protect, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ message: 'Content is required' });

    const prompt = `Summarize the following blog post in 2-3 concise sentences that capture the key points:\n\n${content}\n\nReturn only the summary, no extra commentary.`;

    const summary = await callGroq(prompt);
    res.json({ summary });
  } catch (error) {
    console.error('Summarize Error:', error.message);
    res.status(500).json({ message: `Summarization failed: ${error.message}` });
  }
});

// POST /api/ai/suggest-tags
router.post('/suggest-tags', protect, async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });

    const prompt = `Based on this blog title and content, suggest 5 relevant tags/keywords.
Title: ${title}
Content: ${content ? content.substring(0, 500) : ''}

Return ONLY a valid JSON array of strings with no extra text, like: ["tag1", "tag2", "tag3", "tag4", "tag5"]`;

    const result = await callGroq(prompt);

    // Safely parse JSON array
    const match = result.match(/\[[\s\S]*?\]/);
    if (!match) throw new Error('Could not parse tags from AI response');
    const tags = JSON.parse(match[0]);
    res.json({ tags });
  } catch (error) {
    console.error('Tags Error:', error.message);
    res.status(500).json({ message: `Tag suggestion failed: ${error.message}` });
  }
});

module.exports = router;