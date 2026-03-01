'use client';
import { useEffect, useState } from 'react';
import { getPublicBlogs } from '@/lib/api';
import BlogCard from '@/components/BlogCard';
import Link from 'next/link';

export default function HomePage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await getPublicBlogs();
        setBlogs(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #6d28d9 0%, #8b5cf6 50%, #a78bfa 100%)',
        borderRadius: '28px',
        padding: '72px 48px',
        marginBottom: '56px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            padding: '6px 18px',
            borderRadius: '100px',
            fontSize: '0.85rem',
            fontWeight: 500,
            display: 'inline-block',
            marginBottom: '20px',
            border: '1px solid rgba(255,255,255,0.3)',
          }}>Smart-Blog-Platform</span>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 700,
            color: 'white',
            margin: '0 0 16px',
            lineHeight: 1.2,
          }}>Write Smarter with AI</h1>

          <p style={{
            color: 'rgba(255,255,255,0.85)',
            fontSize: '1.15rem',
            marginBottom: '36px',
            maxWidth: '500px',
            margin: '0 auto 36px',
            lineHeight: 1.6,
          }}>
            Generate, summarize, and publish beautiful blog posts in seconds using the power of generative AI.
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/register" style={{
              background: 'white',
              color: '#6d28d9',
              padding: '14px 32px',
              borderRadius: '100px',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '1rem',
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
              transition: 'transform 0.2s',
            }}>Start Writing Free →</Link>
            <a href="#blogs" style={{
              background: 'rgba(255,255,255,0.15)',
              color: 'white',
              padding: '14px 32px',
              borderRadius: '100px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '1rem',
              border: '1px solid rgba(255,255,255,0.4)',
            }}>Browse Posts</a>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '56px',
      }}>
        {[
          { icon: '🤖', title: 'AI Generation', desc: 'Full blog posts from just a topic in seconds', color: '#ede9fe', accent: '#7c3aed' },
          { icon: '📝', title: 'Smart Summary', desc: 'Auto-summarize any content instantly', color: '#e0f2fe', accent: '#0369a1' },
          { icon: '🏷️', title: 'Tag Suggestions', desc: 'AI picks the most relevant tags for you', color: '#d1fae5', accent: '#065f46' },
          { icon: '🚀', title: 'Publish Instantly', desc: 'Go from idea to published post in minutes', color: '#fef3c7', accent: '#92400e' },
        ].map((f) => (
          <div key={f.title} style={{
            background: 'white',
            borderRadius: '20px',
            padding: '28px 24px',
            border: '1px solid #ede9fe',
            textAlign: 'center',
          }}>
            <div style={{
              width: '52px', height: '52px',
              background: f.color,
              borderRadius: '14px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.5rem',
              margin: '0 auto 14px',
            }}>{f.icon}</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#2d1b69', margin: '0 0 8px', fontSize: '1.05rem' }}>{f.title}</h3>
            <p style={{ color: '#7c6b9e', fontSize: '0.85rem', margin: 0, lineHeight: 1.5 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Blog List */}
      <div id="blogs">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: '#2d1b69', margin: 0 }}>
            Latest Posts
          </h2>
          <span style={{ color: '#a78bfa', fontSize: '0.9rem' }}>{blogs.length} posts</span>
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '60px', color: '#a78bfa' }}>
            <div style={{ fontSize: '2rem', marginBottom: '12px' }}>⏳</div>
            Loading posts...
          </div>
        )}

        {!loading && blogs.length === 0 && (
          <div style={{
            textAlign: 'center', padding: '80px 40px',
            background: 'white', borderRadius: '24px',
            border: '2px dashed #ddd6fe',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>✍️</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#2d1b69', marginBottom: '8px' }}>No posts yet</h3>
            <p style={{ color: '#a78bfa', marginBottom: '24px' }}>Be the first to write an AI-powered blog!</p>
            <Link href="/register" style={{
              background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
              color: 'white', padding: '12px 28px',
              borderRadius: '100px', textDecoration: 'none', fontWeight: 600,
            }}>Get Started</Link>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
          {blogs.map((blog) => <BlogCard key={blog._id || blog.id} blog={blog} />)}
        </div>
      </div>
    </div>
  );
}
