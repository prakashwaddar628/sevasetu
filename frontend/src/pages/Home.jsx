import React, { useState } from 'react';
import MaidList from '../components/MaidList';
import { MapPin } from 'lucide-react';

const Home = () => {
  const [location, setLocation] = useState('All Locations');
  const locations = ['All Locations', 'Colaba', 'Vizag', 'Kochi', 'Karwar', 'Port Blair'];

  return (
    <div>
      {/* Hero Section */}
      <section style={{ backgroundColor: 'var(--primary)', color: 'var(--white)', padding: '5rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1.5rem' }}>
            Find Trusted Maids in Your Base
          </h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '700px', margin: '0 auto 3rem' }}>
            Exclusive platform for the defence community to connect with verified domestic help when relocating.
          </p>
          
          <div style={{ maxWidth: '600px', margin: '0 auto', background: 'var(--white)', padding: '0.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ paddingLeft: '1rem', color: 'var(--neutral-600)' }}>
              <MapPin size={24} />
            </div>
            <select 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{ border: 'none', background: 'transparent', padding: '1rem', flexGrow: 1, fontSize: '1.125rem', color: 'var(--neutral-800)', cursor: 'pointer', outline: 'none' }}
            >
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container" style={{ padding: '4rem 0' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '2rem' }}>
          Available Help in {location}
        </h2>
        <MaidList filterLocation={location} />
      </section>
    </div>
  );
};

export default Home;
