import Link from 'next/link';

export default function BlogCard({ blog, onDelete, showActions }) {
  return (
    <div className="fade-up" style={{
      background: 'white',
      borderRadius: '20px',
      padding: '28px',
      border: '1px solid #ede9fe',
      boxShadow: '0 4px 20px rgba(139,92,246,0.06)',
      transition: 'all 0.3s ease',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 32px rgba(139,92,246,0.15)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(139,92,246,0.06)';
      }}
    >
      {/* Top row — tags + status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {blog.tags?.slice(0, 3).map((tag) => (
            <span key={tag} style={{
              background: '#ede9fe',
              color: '#7c3aed',
              fontSize: '0.72rem',
              padding: '3px 10px',
              borderRadius: '100px',
              fontWeight: 500,
            }}>#{tag}</span>
          ))}
        </div>
        <span style={{
          fontSize: '0.72rem',
          padding: '3px 10px',
          borderRadius: '100px',
          fontWeight: 600,
          background: blog.isPublished ? '#d1fae5' : '#fef3c7',
          color: blog.isPublished ? '#065f46' : '#92400e',
        }}>
          {blog.isPublished ? '● Published' : '○ Draft'}
        </span>
      </div>

      {/* Title */}
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '1.25rem',
        fontWeight: 700,
        color: '#2d1b69',
        lineHeight: 1.4,
        margin: 0,
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}>{blog.title}</h2>

      {/* Summary */}
      {blog.summary && (
        <p style={{
          color: '#7c6b9e',
          fontSize: '0.88rem',
          lineHeight: 1.6,
          margin: 0,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>{blog.summary}</p>
      )}

      {/* Footer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'auto',
        paddingTop: '12px',
        borderTop: '1px solid #f3f0ff',
      }}>
        <span style={{ fontSize: '0.8rem', color: '#a78bfa' }}>
          {blog.authorName || blog.author?.name || 'You'} · {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Link href={`/blog/${blog._id || blog.id}`} style={{
            color: '#7c3aed',
            textDecoration: 'none',
            fontSize: '0.85rem',
            fontWeight: 600,
          }}>Read →</Link>

          {showActions && (
            <>
              <Link href={`/blog/edit/${blog._id || blog.id}`} style={{
                color: '#059669',
                textDecoration: 'none',
                fontSize: '0.85rem',
                fontWeight: 600,
              }}>Edit</Link>
              <button onClick={() => onDelete(blog._id || blog.id)} style={{
                background: 'none',
                border: 'none',
                color: '#dc2626',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600,
                padding: 0,
              }}>Delete</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
