'use client';
import { useEffect, useState } from 'react';
import { getMyBlogs, deleteBlog } from '@/lib/api';
import BlogCard from '@/components/BlogCard';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

export default function DashboardPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!Cookies.get('token')) { router.push('/login'); return; }
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const { data } = await getMyBlogs();
      setBlogs(data);
    } catch {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this blog post?')) return;
    try {
      await deleteBlog(id);
      setBlogs(blogs.filter((b) => (b._id || b.id) !== id));
    } catch {
      alert('Failed to delete. Try again.');
    }
  };

  const published = blogs.filter(b => b.isPublished || b.published);
  const drafts = blogs.filter(b => !b.isPublished && !b.published);

  return (
    <div>
      {/* Header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start', marginBottom: '36px',
        flexWrap: 'wrap', gap: '16px',
      }}>
        <div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2.5rem', color: '#2d1b69', margin: '0 0 6px',
          }}>My Dashboard</h1>
          <p style={{ color: '#a78bfa', margin: 0 }}>
            Manage all your blog posts
          </p>
        </div>
        <Link href="/blog/new" style={{
          background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
          color: 'white', padding: '13px 28px',
          borderRadius: '100px', textDecoration: 'none',
          fontWeight: 700, fontSize: '0.95rem',
          boxShadow: '0 8px 24px rgba(139,92,246,0.3)',
          display: 'inline-flex', alignItems: 'center', gap: '6px',
        }}>+ New Blog</Link>
      </div>

      {/* Stats Row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '16px', marginBottom: '40px',
      }}>
        {[
          { label: 'Total Posts', value: blogs.length, color: '#ede9fe', accent: '#7c3aed', icon: '📝' },
          { label: 'Published', value: published.length, color: '#d1fae5', accent: '#065f46', icon: '🚀' },
          { label: 'Drafts', value: drafts.length, color: '#fef3c7', accent: '#92400e', icon: '📋' },
        ].map(stat => (
          <div key={stat.label} style={{
            background: 'white', borderRadius: '20px',
            padding: '24px', border: '1px solid #ede9fe',
            display: 'flex', alignItems: 'center', gap: '16px',
          }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '14px',
              background: stat.color, display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem',
            }}>{stat.icon}</div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 700, color: stat.accent, lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: '0.82rem', color: '#7c6b9e', marginTop: '2px' }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '60px', color: '#a78bfa' }}>
          ⏳ Loading your blogs...
        </div>
      )}

      {!loading && blogs.length === 0 && (
        <div style={{
          textAlign: 'center', padding: '80px 40px',
          background: 'white', borderRadius: '24px',
          border: '2px dashed #ddd6fe',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>✍️</div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#2d1b69', marginBottom: '8px' }}>
            No blogs yet
          </h3>
          <p style={{ color: '#a78bfa', marginBottom: '28px' }}>
            Create your first AI-powered blog post!
          </p>
          <Link href="/blog/new" style={{
            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            color: 'white', padding: '13px 28px',
            borderRadius: '100px', textDecoration: 'none', fontWeight: 700,
          }}>Write Your First Blog</Link>
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
        gap: '24px',
      }}>
        {blogs.map((blog) => (
          <BlogCard
            key={blog._id || blog.id}
            blog={blog}
            onDelete={handleDelete}
            showActions={true}
          />
        ))}
      </div>
    </div>
  );
}
