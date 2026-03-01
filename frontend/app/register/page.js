'use client';
import { useState } from 'react';
import { register } from '@/lib/api';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const inputStyle = {
  width: '100%',
  border: '1.5px solid #ddd6fe',
  borderRadius: '12px',
  padding: '13px 16px',
  fontSize: '0.95rem',
  color: '#2d1b69',
  backgroundColor: '#ffffff',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  fontFamily: "'DM Sans', sans-serif",
};

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await register(form);
      Cookies.set('token', data.token, { expires: 7 });
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '80vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        width: '100%', maxWidth: '440px',
        background: 'white',
        borderRadius: '28px',
        padding: '48px 40px',
        boxShadow: '0 20px 60px rgba(139,92,246,0.12)',
        border: '1px solid #ede9fe',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{
            width: '60px', height: '60px',
            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            borderRadius: '18px',
            display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '1.6rem',
            margin: '0 auto 20px',
            boxShadow: '0 8px 24px rgba(139,92,246,0.3)',
          }}>✍️</div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2rem', fontWeight: 700,
            color: '#2d1b69', margin: '0 0 8px',
          }}>Create Account</h1>
          <p style={{ color: '#a78bfa', margin: 0, fontSize: '0.95rem' }}>
            Join SmartBlog and start writing with AI
          </p>
        </div>

        {error && (
          <div style={{
            background: '#fef2f2', border: '1px solid #fecaca',
            color: '#dc2626', padding: '12px 16px',
            borderRadius: '12px', marginBottom: '20px',
            fontSize: '0.9rem',
          }}>{error}</div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { name: 'name', type: 'text', placeholder: 'Your full name', label: 'Name' },
            { name: 'email', type: 'email', placeholder: 'you@example.com', label: 'Email' },
            { name: 'password', type: 'password', placeholder: 'Min. 6 characters', label: 'Password' },
          ].map((field) => (
            <div key={field.name}>
              <label style={{
                display: 'block', fontSize: '0.85rem',
                fontWeight: 600, color: '#6d28d9',
                marginBottom: '6px', letterSpacing: '0.3px',
              }}>{field.label}</label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                style={inputStyle}
                required
              />
            </div>
          ))}

          <button type="submit" disabled={loading} style={{
            background: loading ? '#c4b5fd' : 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            color: 'white', border: 'none',
            padding: '14px', borderRadius: '12px',
            fontSize: '1rem', fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '8px',
            boxShadow: loading ? 'none' : '0 8px 24px rgba(139,92,246,0.35)',
            transition: 'all 0.2s',
            fontFamily: "'DM Sans', sans-serif",
          }}>
            {loading ? '⏳ Creating account...' : 'Create Account →'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '24px', color: '#7c6b9e', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: '#7c3aed', fontWeight: 600, textDecoration: 'none' }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
