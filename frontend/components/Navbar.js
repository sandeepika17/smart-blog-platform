'use client';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import Cookies from 'js-cookie';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!Cookies.get('token'));
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    Cookies.remove('token');
    setIsLoggedIn(false);
    router.push('/login');
  };

  const isActive = (path) => pathname === path;

  return (
    <nav style={{
      background: scrolled ? 'rgba(245, 243, 255, 0.95)' : '#f5f3ff',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #ddd6fe',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      transition: 'all 0.3s ease',
      boxShadow: scrolled ? '0 4px 20px rgba(139,92,246,0.1)' : 'none',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link href="/" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.6rem',
          fontWeight: 700,
          color: '#6d28d9',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          letterSpacing: '-0.5px',
        }}>
          <span style={{
            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            borderRadius: '10px',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
          }}>✍️</span>
          SmartBlog
        </Link>

        {/* Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <NavLink href="/" active={isActive('/')}>Home</NavLink>

          {isLoggedIn ? (
            <>
              <NavLink href="/dashboard" active={isActive('/dashboard')}>Dashboard</NavLink>
              <Link href="/blog/new" style={{
                background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
                color: 'white',
                padding: '8px 20px',
                borderRadius: '100px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 600,
                transition: 'all 0.2s',
                boxShadow: '0 4px 12px rgba(139,92,246,0.3)',
              }}>+ New Blog</Link>
              <button onClick={handleLogout} style={{
                background: 'transparent',
                border: '1px solid #ddd6fe',
                color: '#7c3aed',
                padding: '8px 16px',
                borderRadius: '100px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 500,
                transition: 'all 0.2s',
              }}>Logout</button>
            </>
          ) : (
            <>
              <NavLink href="/login" active={isActive('/login')}>Login</NavLink>
              <Link href="/register" style={{
                background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
                color: 'white',
                padding: '8px 20px',
                borderRadius: '100px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 600,
                boxShadow: '0 4px 12px rgba(139,92,246,0.3)',
              }}>Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, children, active }) {
  return (
    <Link href={href} style={{
      color: active ? '#6d28d9' : '#7c6b9e',
      textDecoration: 'none',
      padding: '8px 14px',
      borderRadius: '8px',
      fontSize: '0.9rem',
      fontWeight: active ? 600 : 400,
      background: active ? '#ede9fe' : 'transparent',
      transition: 'all 0.2s',
    }}>{children}</Link>
  );
}
