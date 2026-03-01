'use client';
import { useState, useEffect } from 'react';
import { createBlog, generateContent, summarizeContent, suggestTags } from '@/lib/api';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

// THE FIX: explicit dark text color on all inputs
const inputStyle = {
  width: '100%',
  border: '1.5px solid #ddd6fe',
  borderRadius: '14px',
  padding: '13px 16px',
  fontSize: '0.95rem',
  color: '#2d1b69',
  backgroundColor: '#ffffff',
  outline: 'none',
  fontFamily: "'DM Sans', sans-serif",
  transition: 'border-color 0.2s, box-shadow 0.2s',
};

const textareaStyle = {
  ...inputStyle,
  resize: 'vertical',
  lineHeight: 1.7,
};

export default function NewBlogPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: '', content: '', summary: '', tags: '', isPublished: false,
  });
  const [aiTopic, setAiTopic] = useState('');
  const [aiTone, setAiTone] = useState('informative');
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!Cookies.get('token')) router.push('/login');
  }, []);

  const clearMessages = () => { setError(''); setSuccess(''); };

  const handleAIGenerate = async () => {
    if (!aiTopic.trim()) return alert('Please enter a topic first');
    clearMessages();
    setAiLoading('generating');
    try {
      const { data } = await generateContent({ topic: aiTopic, tone: aiTone });
      const lines = data.content.split('\n');
      const titleLine = lines.find(l => l.startsWith('#'));
      setForm(f => ({
        ...f,
        content: data.content,
        title: titleLine ? titleLine.replace(/^#+\s*/, '') : f.title,
      }));
      setSuccess(' Content generated! Feel free to edit it below.');
    } catch (err) {
      setError(`AI generation failed: ${err.response?.data?.message || err.message}`);
    } finally {
      setAiLoading('');
    }
  };

  const handleAISummarize = async () => {
    if (!form.content.trim()) return alert('Please add content first');
    clearMessages();
    setAiLoading('summarizing');
    try {
      const { data } = await summarizeContent({ content: form.content });
      setForm(f => ({ ...f, summary: data.summary }));
      setSuccess(' Summary generated!');
    } catch (err) {
      setError(`Summarization failed: ${err.response?.data?.message || err.message}`);
    } finally {
      setAiLoading('');
    }
  };

  const handleAISuggestTags = async () => {
    if (!form.title.trim()) return alert('Please add a title first');
    clearMessages();
    setAiLoading('tagging');
    try {
      const { data } = await suggestTags({ title: form.title, content: form.content });
      setForm(f => ({ ...f, tags: data.tags.join(', ') }));
      setSuccess(' Tags suggested!');
    } catch (err) {
      setError(`Tag suggestion failed: ${err.response?.data?.message || err.message}`);
    } finally {
      setAiLoading('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearMessages();
    setLoading(true);
    try {
      await createBlog({
        ...form,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      });
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save blog');
    } finally {
      setLoading(false);
    }
  };

  const AiBtn = ({ onClick, loadKey, emoji, label }) => (
    <button type="button" onClick={onClick} disabled={!!aiLoading} style={{
      background: aiLoading === loadKey ? '#e9d5ff' : 'white',
      border: '1.5px solid #ddd6fe',
      color: '#6d28d9',
      padding: '10px 18px',
      borderRadius: '100px',
      cursor: aiLoading ? 'not-allowed' : 'pointer',
      fontSize: '0.88rem',
      fontWeight: 600,
      transition: 'all 0.2s',
      whiteSpace: 'nowrap',
      fontFamily: "'DM Sans', sans-serif",
    }}>
      {aiLoading === loadKey ? `⏳ ${label.split(' ')[1] || label}...` : `${emoji} ${label}`}
    </button>
  );

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '2.5rem', color: '#2d1b69', margin: '0 0 6px',
        }}> Write New Blog</h1>
        <p style={{ color: '#a78bfa', margin: 0 }}>Use AI to generate, summarize, and tag your content</p>
      </div>

      {/* Error / Success */}
      {error && (
        <div style={{
          background: '#fef2f2', border: '1px solid #fecaca',
          color: '#dc2626', padding: '14px 18px',
          borderRadius: '14px', marginBottom: '20px', fontSize: '0.9rem',
        }}>{error}</div>
      )}
      {success && (
        <div style={{
          background: '#f0fdf4', border: '1px solid #bbf7d0',
          color: '#15803d', padding: '14px 18px',
          borderRadius: '14px', marginBottom: '20px', fontSize: '0.9rem',
        }}>{success}</div>
      )}

      {/* AI Panel */}
      <div style={{
        background: 'linear-gradient(135deg, #f5f3ff, #ede9fe)',
        border: '1.5px solid #ddd6fe',
        borderRadius: '24px',
        padding: '28px',
        marginBottom: '32px',
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          color: '#4c1d95', margin: '0 0 18px',
          fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '8px',
        }}>🤖 AI Writing Assistant</h2>

        {/* Topic + Tone row */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Enter a topic e.g. 'Benefits of meditation'"
            value={aiTopic}
            onChange={(e) => setAiTopic(e.target.value)}
            style={{ ...inputStyle, flex: '1', minWidth: '220px' }}
          />
          <select
            value={aiTone}
            onChange={(e) => setAiTone(e.target.value)}
            style={{ ...inputStyle, width: 'auto', minWidth: '150px', cursor: 'pointer' }}
          >
            {['informative', 'casual', 'professional', 'humorous', 'persuasive'].map(t => (
              <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleAIGenerate}
            disabled={!!aiLoading}
            style={{
              background: aiLoading === 'generating'
                ? '#c4b5fd'
                : 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
              color: 'white', border: 'none',
              padding: '12px 24px', borderRadius: '100px',
              cursor: aiLoading ? 'not-allowed' : 'pointer',
              fontWeight: 700, fontSize: '0.92rem',
              boxShadow: '0 6px 16px rgba(139,92,246,0.3)',
              whiteSpace: 'nowrap',
              fontFamily: "'DM Sans', sans-serif",
            }}>
            {aiLoading === 'generating' ? '⏳ Generating...' : '✨ Generate Blog'}
          </button>
        </div>

        {/* Quick AI tools */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <AiBtn onClick={handleAISummarize} loadKey="summarizing" emoji="📝" label="Auto-Summarize" />
          <AiBtn onClick={handleAISuggestTags} loadKey="tagging" emoji="🏷️" label="Suggest Tags" />
        </div>
      </div>

      {/* Blog Form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        <Field label="Title *">
          <input
            type="text"
            placeholder="Your blog title..."
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            style={{ ...inputStyle, fontSize: '1.1rem' }}
            required
          />
        </Field>

        <Field label="Content *">
          <textarea
            placeholder="Write your blog content here, or use AI Generate above..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            rows={18}
            style={textareaStyle}
            required
          />
        </Field>

        <Field label="Summary" hint="Shown on blog cards — use Auto-Summarize to fill this">
          <textarea
            placeholder="A short 2-3 sentence summary of your blog..."
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            rows={3}
            style={textareaStyle}
          />
        </Field>

        <Field label="Tags" hint="Comma separated — use Suggest Tags to auto-fill">
          <input
            type="text"
            placeholder="e.g. technology, AI, wellness"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            style={inputStyle}
          />
        </Field>

        {/* Publish toggle */}
<div style={{
  display: 'flex', alignItems: 'center', gap: '12px',
  background: 'white', padding: '16px 20px',
  borderRadius: '14px', border: '1.5px solid #ddd6fe',
  cursor: 'pointer',
}} onClick={() => setForm(f => ({ ...f, isPublished: !f.isPublished }))}>
  <div style={{
    width: '44px', height: '24px',
    background: form.isPublished ? '#7c3aed' : '#ddd6fe',
    borderRadius: '100px', position: 'relative',
    transition: 'background 0.2s', flexShrink: 0,
  }}>
    <div style={{
      width: '18px', height: '18px', background: 'white',
      borderRadius: '50%', position: 'absolute',
      top: '3px', transition: 'left 0.2s',
      left: form.isPublished ? '23px' : '3px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    }} />
  </div>
  <div>
    <div style={{ fontWeight: 600, color: '#2d1b69', fontSize: '0.95rem' }}>
      {form.isPublished ? 'Publish Immediately' : 'Save as Draft'}
    </div>
    <div style={{ color: '#a78bfa', fontSize: '0.8rem' }}>
      {form.isPublished ? 'Visible to everyone' : 'Only visible to you'}
    </div>
  </div>
</div>

{/* Submit buttons */}
<div style={{
  display: 'flex', gap: '12px',
  paddingTop: '8px',
  paddingBottom: '60px', // ← THIS IS THE FIX
}}>
  <button type="submit" disabled={loading} style={{
    background: loading ? '#c4b5fd' : 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    color: 'white', border: 'none',
    padding: '14px 36px', borderRadius: '100px',
    fontSize: '1rem', fontWeight: 700,
    cursor: loading ? 'not-allowed' : 'pointer',
    boxShadow: loading ? 'none' : '0 8px 24px rgba(139,92,246,0.35)',
    fontFamily: "'DM Sans', sans-serif",
  }}>
    {loading ? '⏳ Saving...' : form.isPublished ? 'Publish Blog' : 'Save Draft'}
  </button>
  <button type="button" onClick={() => router.push('/dashboard')} style={{
    background: 'white', border: '1.5px solid #ddd6fe',
    color: '#7c3aed', padding: '14px 28px',
    borderRadius: '100px', cursor: 'pointer',
    fontSize: '1rem', fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
  }}>Cancel</button>
</div>
      </form>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div>
      <div style={{ marginBottom: '8px' }}>
        <label style={{
          fontSize: '0.88rem', fontWeight: 700,
          color: '#6d28d9', letterSpacing: '0.3px',
        }}>{label}</label>
        {hint && <span style={{ color: '#a78bfa', fontSize: '0.8rem', marginLeft: '8px' }}>{hint}</span>}
      </div>
      {children}
    </div>
  );
}
