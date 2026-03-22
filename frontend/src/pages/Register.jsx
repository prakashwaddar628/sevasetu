import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, createUserWithEmailAndPassword } from '../services/firebase';
import { Loader2, Mail, Lock, UserPlus, Shield } from 'lucide-react';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showTestMode, setShowTestMode] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    
    setLoading(true);
    setError('');
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // In production, you might want to save user metadata to Firestore here
      navigate('/add-maid');
    } catch (err) {
      console.error("Registration Error:", err);
      if (err.code === 'auth/configuration-not-found') {
        setError('Firebase Email/Password Auth is NOT enabled in your console. You can enable it in the Firebase Console OR use "Test Mode" below.');
        setShowTestMode(true);
      } else {
        setError(err.message || 'Failed to create account.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '6rem 0' }}>
      <div style={{ maxWidth: '400px', margin: '0 auto', background: 'var(--white)', padding: '2.5rem', borderRadius: '1rem', boxShadow: 'var(--shadow-md)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
            <UserPlus size={48} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Create Admin Account</h2>
          <p style={{ color: 'var(--neutral-600)', marginTop: '0.5rem' }}>Set up your administrative credentials.</p>
        </div>

        {error && (
          <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--neutral-600)' }} />
              <input 
                type="email" required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sevasetu.com"
                style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '0.5rem', border: '1px solid var(--neutral-200)', outline: 'none' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--neutral-600)' }} />
              <input 
                type="password" required minLength="6"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '0.5rem', border: '1px solid var(--neutral-200)', outline: 'none' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Confirm Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--neutral-600)' }} />
              <input 
                type="password" required minLength="6"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '0.5rem', border: '1px solid var(--neutral-200)', outline: 'none' }}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', padding: '0.75rem' }}
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Register Admin'}
          </button>
        </form>

        {showTestMode && (
          <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--neutral-200)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--neutral-600)', marginBottom: '1rem' }}>
              Want to skip Firebase setup and just test the features?
            </p>
            <button 
              onClick={() => {
                localStorage.setItem('admin_mode', 'true');
                window.location.href = '/add-maid';
              }}
              className="btn"
              style={{ width: '100%', background: 'var(--neutral-100)', color: 'var(--neutral-800)', border: '1px solid var(--neutral-200)' }}
            >
              Enter Test Mode (Bypass Auth)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;
