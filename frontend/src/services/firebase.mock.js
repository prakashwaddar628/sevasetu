// Mock Firebase implementation for UI testing without real keys
const mockMaids = [
  {
    id: '1',
    name: 'Shanti Devi',
    location: 'Colaba',
    experience: 8,
    skills: ['Cooking', 'Cleaning'],
    verification: { phone: true, police: true, recommended: true },
    phoneMasked: '98765XXXXX',
    photoUrl: 'https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?q=80&w=400&h=300&fit=crop'
  },
  {
    id: '2',
    name: 'Laxmi Pawar',
    location: 'Vizag',
    experience: 5,
    skills: ['Cleaning', 'Laundry'],
    verification: { phone: true, police: true, recommended: false },
    phoneMasked: '70210XXXXX',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&h=300&fit=crop'
  }
];

const mockPrivateData = {
  '1': { phone: '9876543210' },
  '2': { phone: '7021012345' }
};

export const db = {
  collection: () => ({}),
};

export const auth = {
  currentUser: { uid: 'mock-user' },
  signInAnonymously: async () => ({ user: { uid: 'mock-user' } })
};

export const storage = {};

// Mock Firestore functions
export const getDocs = async (query) => {
  return {
    docs: mockMaids.map(m => ({
      id: m.id,
      data: () => m
    }))
  };
};

export const getDoc = async (docRef) => {
  const id = docRef.id;
  return {
    exists: () => !!mockPrivateData[id],
    data: () => mockPrivateData[id]
  };
};

export const doc = (db, collection, id) => ({ id });
export const collection = (db, name) => ({ name });
export const query = (ref, ...filters) => ({ ref, filters });
export const where = (field, op, value) => ({ field, op, value });
export const addDoc = async (coll, data) => { 
  console.log("Mock: Added doc to", coll.name, data);
  return { id: Math.random().toString(36).substr(2, 9) }; 
};
export const setDoc = async (docRef, data) => {
  console.log("Mock: Set doc in", docRef.id, data);
};
export const serverTimestamp = () => new Date();

export const ref = () => ({});
export const uploadBytes = async () => ({ ref: { name: 'mock-photo.jpg' } });
export const getDownloadURL = async () => 'https://via.placeholder.com/400x300?text=Mock+Upload';
