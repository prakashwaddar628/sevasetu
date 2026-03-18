import React from 'react';
import { db, auth } from '../services/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { Phone, Shield, Star, MapPin, Loader2 } from 'lucide-react';

const MaidCard = ({ maid }) => {
  const { id, name, photoUrl, skills, location, experience, verification, phoneMasked } = maid;
  const [calling, setCalling] = React.useState(false);

  const handleCall = async () => {
    setCalling(true);
    try {
      // For MVP, if not logged in, sign in anonymously to satisfy security rules
      if (!auth.currentUser) {
        await signInAnonymously(auth);
      }
      
      const privateDoc = await getDoc(doc(db, 'maids_private', id));
      if (privateDoc.exists()) {
        window.location.href = `tel:${privateDoc.data().phone}`;
      } else {
        alert("Contact details unavailable.");
      }
    } catch (err) {
      console.error("Error fetching contact:", err);
      alert("Failed to connect call. Please try again.");
    } finally {
      setCalling(false);
    }
  };

  return (
    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative', height: '200px', backgroundColor: 'var(--neutral-100)' }}>
        <img 
          src={photoUrl || 'https://via.placeholder.com/400x300?text=No+Photo'} 
          alt={name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', flexWrap: 'wrap', gap: '5px', justifyContent: 'flex-end' }}>
          {verification?.police && (
            <span className="badge badge-success" title="Police Verified">
              <Shield size={12} /> Police
            </span>
          )}
          {verification?.recommended && (
            <span className="badge badge-blue" title="Recommended">
              <Star size={12} fill="currentColor" /> Rec.
            </span>
          )}
        </div>
      </div>

      <div style={{ padding: '1.25rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <div className="flex justify-between items-start" style={{ marginBottom: '0.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{name}</h3>
          <span style={{ fontSize: '0.875rem', color: 'var(--neutral-600)' }}>{experience}y exp.</span>
        </div>

        <div className="flex items-center gap-2" style={{ color: 'var(--neutral-600)', fontSize: '0.875rem', marginBottom: '1rem' }}>
          <MapPin size={14} />
          {location}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {skills?.map((skill, index) => (
            <span key={index} style={{ backgroundColor: 'var(--neutral-100)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem' }}>
              {skill}
            </span>
          ))}
        </div>

        <div style={{ marginTop: 'auto', borderTop: '1px solid var(--neutral-100)', paddingTop: '1rem' }}>
          <div className="flex justify-between items-center">
            <div style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--neutral-800)' }}>
              {phoneMasked}
            </div>
            <button 
              className="btn btn-primary flex items-center gap-2" 
              onClick={handleCall}
              disabled={calling}
              style={{ padding: '0.5rem 1rem' }}
            >
              {calling ? <Loader2 className="animate-spin" size={16} /> : <Phone size={16} />} 
              {calling ? 'Connecting...' : 'Call'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaidCard;
