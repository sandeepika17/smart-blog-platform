'use client';
import { useState, useEffect } from 'react';
import { getMyBlogs, updateBlog, suggestTags, summarizeContent } from '@/lib/api';
import { useRouter, useParams } from 'next/navigation';
import Cookies from 'js-cookie';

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
};

export default function EditBlogPage() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState({ title: '', content: '', summary: '', tags: '', published: false });
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!Cookies.get('token')) { router.push('/login'); return; }
    const fetchBlog = async () => {
      try {
        const { data } = await getMyBlogs();
        const blog = data.find(b => (b._id || b.id) === id);
        if (!blog) { router.push('/dashboard'); return; }
        setForm({
          title: blog.title || '',
          content: blog.content || '',
          summary: blog.summary || '',
          tags: blog.tags?.join(', ') || '',
          published: blog.isPublished || blog.published || false,
        });
      } catch { router.push('/dashboard'); }
      finally { setFetching(false); }
    };
    fetchBlog();
  }, [id]);

  const handleAISummarize = async () => {
    if (!form.content) return alert('Add content first');
    setAiLoading('summarizing');
    try {
      const { data } = await summarizeContent({ content: form.content });
      setForm(f => ({ ...f, summary: data.summary }));
      setSuccess('✅ Summary generated!');
    } catch (err) {
      setError(`Summarization failed: ${err.response?.data?.message || err.message}`);
    } finally { setAiLoading(''); }
  };

  const handleAISuggestTags = async () => {
    if (!form.title) return alert('Add a title first');
    setAiLoading('tagging');
    try {
      const { data } = await suggestTags({ title: form.title, content: form.content });
      setForm(f => ({ ...f, tags: data.tags.join(', ') }));
      setSuccess('✅ Tags suggested!');
    } catch (err) {
      setError(`Tag suggestion failed: ${err.response?.data?.message || err.message}`);
    } finally { setAiLoading(''); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    setLoading(true);
    try {
      await updateBlog(id, {
        ...form,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        isPublished: form.published,
      });
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally { setLoading(false); }
  };

  if (fetching) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#a78bfa', fontSize: '1.1rem' }}>
      ⏳ Loading blog...
    </div>
  );

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '2.5rem', color: '#2d1b69', margin: '0 0 6px',
        }}>✏️ Edit Blog</h1>
        <p style={{ color: '#a78bfa', margin: 0 }}>Make changes to your blog post</p>
      </div>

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

      {/* AI Tools */}
      <div style={{
        background: 'linear-gradient(135deg, #f5f3ff, #ede9fe)',
        border: '1.5px solid #ddd6fe',
        borderRadius: '24px', padding: '24px', marginBottom: '32px',
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          color: '#4c1d95', margin: '0 0 16px', fontSize: '1.2rem',
        }}>🤖 AI Tools</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {[
            { key: 'summarizing', emoji: '📝', label: 'Auto-Summarize', fn: handleAISummarize },
            { key: 'tagging', emoji: '🏷️', label: 'Suggest Tags', fn: handleAISuggestTags },
          ].map(btn => (
            <button key={btn.key} type="button" onClick={btn.fn} disabled={!!aiLoading} style={{
              background: aiLoading === btn.key ? '#e9d5ff' : 'white',
              border: '1.5px solid #ddd6fe', color: '#6d28d9',
              padding: '10px 20px', borderRadius: '100px',
              cursor: aiLoading ? 'not-allowed' : 'pointer',
              fontSize: '0.88rem', fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
            }}>
              {aiLoading === btn.key ? '⏳ Working...' : `${btn.emoji} ${btn.label}`}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#6d28d9', marginBottom: '8px' }}>
            Title *
          </label>
          <input type="text" value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            style={{ ...inputStyle, fontSize: '1.1rem' }} required />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#6d28d9', marginBottom: '8px' }}>
            Content *
          </label>
          <textarea value={form.content} rows={18}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.7 }} required />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#6d28d9', marginBottom: '8px' }}>
            Summary
          </label>
          <textarea value={form.summary} rows={3}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            style={{ ...inputStyle, resize: 'vertical' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#6d28d9', marginBottom: '8px' }}>
            Tags (comma separated)
          </label>
          <input type="text" value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            style={inputStyle} />
        </div>

        {/* Publish toggle */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          background: 'white', padding: '16px 20px',
          borderRadius: '14px', border: '1.5px solid #ddd6fe',
          cursor: 'pointer',
        }} onClick={() => setForm(f => ({ ...f, published: !f.published }))}>
          <div style={{
            width: '44px', height: '24px',
            background: form.published ? '#7c3aed' : '#ddd6fe',
            borderRadius: '100px', position: 'relative',
            transition: 'background 0.2s', flexShrink: 0,
          }}>
            <div style={{
              width: '18px', height: '18px', background: 'white',
              borderRadius: '50%', position: 'absolute', top: '3px',
              transition: 'left 0.2s',
              left: form.published ? '23px' : '3px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            }} />
          </div>
          <div>
            <div style={{ fontWeight: 600, color: '#2d1b69', fontSize: '0.95rem' }}>
              {form.published ? ' Published' : '💾 Draft'}
            </div>
            <div style={{ color: '#a78bfa', fontSize: '0.8rem' }}>
              {form.published ? 'Visible to everyone' : 'Only visible to you'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', paddingTop: '8px' }}>
          <button type="submit" disabled={loading} style={{
            background: loading ? '#c4b5fd' : 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            color: 'white', border: 'none',
            padding: '14px 36px', borderRadius: '100px',
            fontSize: '1rem', fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: loading ? 'none' : '0 8px 24px rgba(139,92,246,0.35)',
            fontFamily: "'DM Sans', sans-serif",
          }}>
            {loading ? '⏳ Saving...' : ' Save Changes'}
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
