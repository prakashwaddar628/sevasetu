import * as mock from './firebase.mock';

const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
const isMock = !apiKey || apiKey === 'your_api_key' || apiKey.includes('your_');

console.log("SevaSetu Firebase Config Check:", { hasApiKey: !!apiKey, isMock });

let dbExport, authExport, storageExport, firebaseApp;
let getDocsExport, getDocExport, docExport, collectionExport, queryExport, whereExport, addDocExport, setDocExport, serverTimestampExport, signInAnonymouslyExport, onAuthStateChangedExport, signInWithEmailAndPasswordExport, createUserWithEmailAndPasswordExport, signOutExport;
let refExport, uploadBytesExport, getDownloadURLExport;

if (isMock) {
  console.warn("SevaSetu: Initializing MOCK MODE.");
  dbExport = mock.db;
  authExport = mock.auth;
  storageExport = mock.storage;
  getDocsExport = mock.getDocs;
  getDocExport = mock.getDoc;
  docExport = mock.doc;
  collectionExport = mock.collection;
  queryExport = mock.query;
  whereExport = mock.where;
  addDocExport = mock.addDoc;
  setDocExport = mock.setDoc;
  serverTimestampExport = mock.serverTimestamp;
  signInAnonymouslyExport = mock.signInAnonymously;
  onAuthStateChangedExport = mock.onAuthStateChanged;
  signInWithEmailAndPasswordExport = mock.signInWithEmailAndPassword;
  createUserWithEmailAndPasswordExport = mock.createUserWithEmailAndPassword;
  signOutExport = mock.signOut;
  refExport = mock.ref;
  uploadBytesExport = mock.uploadBytes;
  getDownloadURLExport = mock.getDownloadURL;
} else {
  // Production paths skip await inside if/else if possible to ensure exports are assigned
  // But since we are in a module, top-level await is okay.
  console.log("SevaSetu: Initializing PRODUCTION MODE.");
  const { initializeApp } = await import("firebase/app");
  const { getFirestore, collection: fCollection, query: fQuery, where: fWhere, getDocs: fGetDocs, getDoc: fGetDoc, doc: fDoc, addDoc: fAddDoc, setDoc: fSetDoc, serverTimestamp: fServerTimestamp } = await import("firebase/firestore");
  const { getAuth, signInAnonymously: fSignInAnonymously, onAuthStateChanged: fOnAuthStateChanged, signInWithEmailAndPassword: fSignInWithEmailAndPassword, signOut: fSignOut } = await import("firebase/auth");
  const { getStorage, ref: fRef, uploadBytes: fUploadBytes, getDownloadURL: fGetDownloadURL } = await import("firebase/storage");

  const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
  };

  firebaseApp = initializeApp(firebaseConfig);
  dbExport = getFirestore(firebaseApp);
  authExport = getAuth(firebaseApp);
  storageExport = getStorage(firebaseApp);
  
  getDocsExport = fGetDocs;
  getDocExport = fGetDoc;
  docExport = fDoc;
  collectionExport = fCollection;
  queryExport = fQuery;
  whereExport = fWhere;
  addDocExport = fAddDoc;
  setDocExport = fSetDoc;
  serverTimestampExport = fServerTimestamp;
  signInAnonymouslyExport = fSignInAnonymously;
  onAuthStateChangedExport = fOnAuthStateChanged;
  signInWithEmailAndPasswordExport = fSignInWithEmailAndPassword;
  createUserWithEmailAndPasswordExport = await import("firebase/auth").then(m => m.createUserWithEmailAndPassword);
  signOutExport = fSignOut;
  refExport = fRef;
  uploadBytesExport = fUploadBytes;
  getDownloadURLExport = fGetDownloadURL;
}

export const db = dbExport;
export const auth = authExport;
export const storage = storageExport;
export const getDocs = getDocsExport;
export const getDoc = getDocExport;
export const doc = docExport;
export const collection = collectionExport;
export const query = queryExport;
export const where = whereExport;
export const addDoc = addDocExport;
export const setDoc = setDocExport;
export const serverTimestamp = serverTimestampExport;
export const signInAnonymously = signInAnonymouslyExport;
export const onAuthStateChanged = onAuthStateChangedExport;
export const signInWithEmailAndPassword = signInWithEmailAndPasswordExport;
export const createUserWithEmailAndPassword = createUserWithEmailAndPasswordExport;
export const signOut = signOutExport;
export const ref = refExport;
export const uploadBytes = uploadBytesExport;
export const getDownloadURL = getDownloadURLExport;
