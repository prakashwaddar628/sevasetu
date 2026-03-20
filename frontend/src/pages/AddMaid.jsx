import React, { useState } from 'react';
import { collection, addDoc, setDoc, doc, db, storage, serverTimestamp, ref, uploadBytes, getDownloadURL } from '../services/firebase';
import { Loader2, Upload, Phone, User, Briefcase, MapPin, CheckCircle, Shield } from 'lucide-react';
import { sanitizeInput, maskPhoneNumber } from '../utils/security';
import { seedDatabase } from '../utils/seedData';

const AddMaid = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: 'Colaba',
    experience: 0,
    skills: [],
    verification: {
      phone: true,
      police: false,
      recommended: false
    },
    consent: false
  });

  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [seeding, setSeeding] = useState(false);

  const locations = ['Colaba', 'Vizag', 'Kochi', 'Karwar', 'Port Blair'];
  const allSkills = ['Cleaning', 'Cooking', 'Laundry', 'Baby Sitting', 'Elderly Care', 'Gardening'];

  const handleSkillToggle = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.consent) {
      setError('Consent is mandatory to add a profile.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      let photoUrl = '';
      if (photo) {
        // Simple validation for image
        if (!photo.type.startsWith('image/')) throw new Error('Invalid file type. Please upload an image.');
        if (photo.size > 2 * 1024 * 1024) throw new Error('File too large. Max 2MB.');

        const storageRef = ref(storage, `profile_photos/${Date.now()}_${photo.name}`);
        const snapshot = await uploadBytes(storageRef, photo);
        photoUrl = await getDownloadURL(snapshot.ref);
      }

      const maidRef = await addDoc(collection(db, 'maids'), {
        ...formData,
        name: sanitizeInput(formData.name),
        phoneMasked: maskPhoneNumber(formData.phone),
        photoUrl,
        createdAt: serverTimestamp()
      });

      // Save full phone to private collection with same ID
      await setDoc(doc(db, 'maids_private', maidRef.id), {
        phone: sanitizeInput(formData.phone)
      });

      setSuccess(true);
      setFormData({
        name: '', phone: '', location: 'Colaba', experience: 0, skills: [],
        verification: { phone: true, police: false, recommended: false },
        consent: false
      });
      setPhoto(null);
    } catch (err) {
      console.error("Error adding maid:", err);
      setError(err.message || 'Failed to add profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    setError('');
    try {
      await seedDatabase();
      alert("Database seeded successfully! Refresh the home page to see results.");
      setSuccess(true);
    } catch (err) {
      setError("Seeding failed: " + err.message);
    } finally {
      setSeeding(false);
    }
  };

  if (success) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <CheckCircle size={64} color="var(--success)" style={{ marginBottom: '2rem' }} />
        <h1>Profile Added Successfully!</h1>
        <p style={{ marginTop: '1rem', color: 'var(--neutral-600)' }}>The worker profile is now live on the platform.</p>
        <button 
          className="btn btn-primary" 
          onClick={() => setSuccess(false)} 
          style={{ marginTop: '2rem' }}
        >
          Add Another Profile
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', background: 'var(--white)', padding: '2.5rem', borderRadius: '1rem', boxShadow: 'var(--shadow-md)' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '2rem', textAlign: 'center' }}>Add New Worker Profile</h2>
        
        {error && (
          <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            {error}
          </div>
        )}

        <div style={{ marginBottom: '2rem', textAlign: 'right' }}>
          <button 
            type="button"
            onClick={handleSeed}
            disabled={seeding}
            className="btn"
            style={{ fontSize: '0.75rem', color: 'var(--neutral-600)', border: '1px solid var(--neutral-200)' }}
          >
            {seeding ? 'Seeding...' : 'Seed Test Data'}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Full Name</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--neutral-600)' }} />
              <input 
                type="text" required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Enter name"
                style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '0.5rem', border: '1px solid var(--neutral-200)', outline: 'none' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Phone Number</label>
            <div style={{ position: 'relative' }}>
              <Phone size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--neutral-600)' }} />
              <input 
                type="tel" required
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="Phone number"
                style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', borderRadius: '0.5rem', border: '1px solid var(--neutral-200)', outline: 'none' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Location</label>
              <select 
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--neutral-200)', outline: 'none' }}
              >
                {locations.filter(l => l !== 'All Locations').map(l => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Experience (Years)</label>
              <input 
                type="number" min="0" required
                value={formData.experience}
                onChange={(e) => setFormData({...formData, experience: parseInt(e.target.value) || 0})}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--neutral-200)', outline: 'none' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Skills (Select multiple)</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {allSkills.map(skill => (
                <button 
                  key={skill} type="button"
                  onClick={() => handleSkillToggle(skill)}
                  className={`btn ${formData.skills.includes(skill) ? 'btn-primary' : ''}`}
                  style={{ 
                    padding: '0.4rem 0.8rem', fontSize: '0.75rem', 
                    background: formData.skills.includes(skill) ? 'var(--primary)' : 'var(--neutral-100)',
                    color: formData.skills.includes(skill) ? 'var(--white)' : 'var(--neutral-800)'
                  }}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.875rem' }}>Photo Upload</label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', border: '2px dashed var(--neutral-200)', borderRadius: '0.5rem', cursor: 'pointer', color: 'var(--neutral-600)' }}>
              <Upload size={24} />
              <span>{photo ? photo.name : 'Click to upload profile photo'}</span>
              <input type="file" onChange={(e) => setPhoto(e.target.files[0])} accept="image/*" style={{ display: 'none' }} />
            </label>
          </div>

          <div style={{ backgroundColor: 'var(--neutral-50)', padding: '1rem', borderRadius: '0.5rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <input 
                type="checkbox" 
                checked={formData.verification.police}
                onChange={(e) => setFormData({...formData, verification: {...formData.verification, police: e.target.checked}})}
              />
              <span style={{ fontSize: '0.875rem' }}>🛡️ Police Verified</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input 
                type="checkbox" required
                checked={formData.consent}
                onChange={(e) => setFormData({...formData, consent: e.target.checked})}
              />
              <span style={{ fontSize: '0.875rem', color: 'var(--neutral-800)', fontWeight: '600' }}>
                I have obtained official consent from the individual to list their profile on this platform.
              </span>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', padding: '1rem' }}
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Publish Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMaid;
