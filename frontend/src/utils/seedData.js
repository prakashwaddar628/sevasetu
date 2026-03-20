import { db, collection, addDoc, setDoc, doc, serverTimestamp } from '../services/firebase';

const mockMaids = [
  {
    name: 'Shanti Devi',
    location: 'Colaba',
    experience: 8,
    skills: ['Cooking', 'Cleaning'],
    verification: { phone: true, police: true, recommended: true },
    phone: '9876543210',
    photoUrl: 'https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?q=80&w=400&h=300&fit=crop'
  },
  {
    name: 'Laxmi Pawar',
    location: 'Vizag',
    experience: 5,
    skills: ['Cleaning', 'Laundry'],
    verification: { phone: true, police: true, recommended: false },
    phone: '7021012345',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&h=300&fit=crop'
  },
  {
    name: 'Anita Kerkar',
    location: 'Kochi',
    experience: 12,
    skills: ['Cooking', 'Baby Sitting'],
    verification: { phone: true, police: true, recommended: true },
    phone: '8812345678',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&h=300&fit=crop'
  }
];

export const seedDatabase = async () => {
  console.log("Seeding database...");
  try {
    for (const maid of mockMaids) {
      const { phone, ...publicData } = maid;
      
      // Mask phone for public view
      const phoneMasked = phone.substring(0, 5) + 'XXXXX';
      
      const docRef = await addDoc(collection(db, 'maids'), {
        ...publicData,
        phoneMasked,
        createdAt: serverTimestamp()
      });
      
      await setDoc(doc(db, 'maids_private', docRef.id), {
        phone
      });
      
      console.log(`Seeded: ${maid.name}`);
    }
    return true;
  } catch (error) {
    console.error("Seeding failed:", error);
    throw error;
  }
};
