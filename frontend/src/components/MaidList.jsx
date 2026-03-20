import React, { useState, useEffect } from 'react';
import { db, getDocs, collection, query, where } from '../services/firebase';
import MaidCard from './MaidCard';
import { Loader2 } from 'lucide-react';

const MaidList = ({ filterLocation }) => {
  const [maids, setMaids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMaids = async () => {
      setLoading(true);
      try {
        const maidsRef = collection(db, 'maids');
        let q = query(maidsRef);
        
        if (filterLocation && filterLocation !== 'All Locations') {
          q = query(maidsRef, where('location', '==', filterLocation));
        }

        const querySnapshot = await getDocs(q);
        console.log("MaidList: Fetched docs:", querySnapshot.docs.length);
        const maidData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        console.log("MaidList: Processed data:", maidData);
        setMaids(maidData);
      } catch (err) {
        console.error("Error fetching maids:", err); // In prod, use a proper logger or error state
        setError("Failed to load maids. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMaids();
  }, [filterLocation]);

  if (loading) {
    return (
      <div className="flex justify-center items-center" style={{ padding: '4rem 0' }}>
        <Loader2 className="animate-spin" size={48} color="var(--primary)" />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 0', color: 'red' }}>
        {error}
      </div>
    );
  }

  if (maids.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--neutral-600)' }}>
        No maids found in this location.
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
      {maids.map(maid => (
        <MaidCard key={maid.id} maid={maid} />
      ))}
    </div>
  );
};

export default MaidList;
