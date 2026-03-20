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
  },
  {
    id: '3',
    name: 'Anita Kerkar',
    location: 'Kochi',
    experience: 12,
    skills: ['Cooking', 'Baby Sitting'],
    verification: { phone: true, police: true, recommended: true },
    phoneMasked: '88123XXXXX',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&h=300&fit=crop'
  },
  {
    id: '4',
    name: 'Meena Thapa',
    location: 'Karwar',
    experience: 3,
    skills: ['Cleaning', 'Gardening'],
    verification: { phone: true, police: false, recommended: false },
    phoneMasked: '91234XXXXX',
    photoUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400&h=300&fit=crop'
  },
  {
    id: '5',
    name: 'Sunita Rao',
    location: 'Port Blair',
    experience: 7,
    skills: ['Cooking', 'Elderly Care'],
    verification: { phone: true, police: true, recommended: true },
    phoneMasked: '99887XXXXX',
    photoUrl: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=400&h=300&fit=crop'
  },
  {
    id: '6',
    name: 'Kamla Bai',
    location: 'Colaba',
    experience: 15,
    skills: ['Cooking', 'Cleaning', 'Laundry'],
    verification: { phone: true, police: true, recommended: true },
    phoneMasked: '93456XXXXX',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&h=300&fit=crop'
  }
];

const mockPrivateData = {
  '1': { phone: '9876543210' },
  '2': { phone: '7021012345' },
  '3': { phone: '8812345678' },
  '4': { phone: '9123456789' },
  '5': { phone: '9988776655' },
  '6': { phone: '9345678901' }
};

export const db = {
  collection: () => ({}),
};

export const auth = {
  currentUser: null,
  signInAnonymously: async () => {
    auth.currentUser = { uid: 'mock-anon-user', isAnonymous: true };
    return { user: auth.currentUser };
  },
  signInWithEmailAndPassword: async (authInstance, email, password) => {
    // Mock successful login for any email
    auth.currentUser = { uid: 'mock-admin-uid', email, isAdmin: true };
    return { user: auth.currentUser };
  },
  createUserWithEmailAndPassword: async (authInstance, email, password) => {
    // Mock successful registration
    auth.currentUser = { uid: 'mock-new-admin-uid', email, isAdmin: true };
    return { user: auth.currentUser };
  },
  signOut: async (authInstance) => {
    auth.currentUser = null;
  },
  onAuthStateChanged: (authInstance, callback) => {
    // Immediate callback for mock
    setTimeout(() => callback(auth.currentUser), 0);
    return () => {}; // Unsubscribe
  }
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
