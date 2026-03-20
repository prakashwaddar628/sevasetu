import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { signOut } from '../services/firebase';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      logout();
      navigate('/');
    } catch (err) {
      console.error("Logout Error:", err);
    }
  };

  return (
    <nav className="bg-white" style={{ borderBottom: '1px solid var(--neutral-200)', padding: '1rem 0' }}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2" style={{ textDecoration: 'none', color: 'var(--primary)', fontSize: '1.5rem', fontWeight: '700' }}>
          <ShieldCheck size={32} />
          SevaSetu
        </Link>
        <div className="flex gap-4 items-center">
          <Link to="/" style={{ textDecoration: 'none', color: 'var(--neutral-600)', fontWeight: '500' }}>Find Help</Link>
          
          {user && isAdmin ? (
            <>
              <Link to="/add-maid" className="btn btn-primary" style={{ textDecoration: 'none' }}>Add Maid</Link>
              <button onClick={handleLogout} className="flex items-center gap-1" style={{ background: 'none', border: 'none', color: 'var(--neutral-600)', cursor: 'pointer', fontWeight: '500' }}>
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ textDecoration: 'none', color: 'var(--neutral-600)', fontWeight: '500' }}>Admin</Link>
              <Link to="/register" style={{ textDecoration: 'none', color: 'var(--neutral-600)', fontWeight: '500' }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
