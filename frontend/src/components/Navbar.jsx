import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white" style={{ borderBottom: '1px solid var(--neutral-200)', padding: '1rem 0' }}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2" style={{ textDecoration: 'none', color: 'var(--primary)', fontSize: '1.5rem', fontWeight: '700' }}>
          <ShieldCheck size={32} />
          SevaSetu
        </Link>
        <div className="flex gap-4 items-center">
          <Link to="/" style={{ textDecoration: 'none', color: 'var(--neutral-600)', fontWeight: '500' }}>Find Help</Link>
          <Link to="/add-maid" className="btn btn-primary" style={{ textDecoration: 'none' }}>Add Maid</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
