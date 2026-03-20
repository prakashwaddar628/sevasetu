import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--neutral-800)', color: 'var(--white)', padding: '3rem 0', marginTop: 'auto' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem', opacity: 0.9 }}>SevaSetu</h2>
        <p style={{ maxWidth: '600px', margin: '0 auto', opacity: 0.7, lineHeight: 1.6 }}>
          A trust-based platform connecting defence families with verified domestic help. 
          Built for the community, by the community.
        </p>
        <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', opacity: 0.5 }}>
          <button 
            onClick={() => {
              const pass = prompt("Enter Admin Key:");
              if (pass === 'admin123') {
                localStorage.setItem('admin_mode', 'true');
                window.location.reload();
              }
            }}
            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
          >
            Admin Access
          </button>
        </div>
        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.875rem', opacity: 0.5 }}>
          © {new Date().getFullYear()} SevaSetu. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
