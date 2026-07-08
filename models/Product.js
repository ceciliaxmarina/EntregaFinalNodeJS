
import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  deleteDoc
} from 'firebase/firestore';
import dotenv from 'dotenv';

dotenv.config();

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const PRODUCTS_COLLECTION = 'products';


const cleanData = (obj) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value !== undefined && value !== null)
  );
};

export const Product = {
 
  getAll: async () => {
    const snapshot = await getDocs(collection(db, PRODUCTS_COLLECTION));
    return snapshot.docs.map(doc => {
      const data = doc.data();
      if (data.createdAt && data.createdAt.toDate) {
        data.createdAt = data.createdAt.toDate().toISOString();
      }
      return { id: doc.id, ...data };
    });
  },

  
  getById: async (id) => {
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) throw new Error('Producto no encontrado');
    return { id: docSnap.id, ...docSnap.data() };
  },

  
  create: async (productData) => {
    if (!productData.title || !productData.price || !productData.category) {
      throw new Error('Faltan campos obligatorios: title, price, category');
    }

    
    const docData = {
      title: productData.title,
      price: parseFloat(productData.price),
      category: productData.category,
      createdAt: new Date().toISOString()
    };

    
    if (productData.description !== undefined && productData.description !== null) {
      docData.description = productData.description;
    }
    if (productData.image !== undefined && productData.image !== null) {
      docData.image = productData.image;
    }

    
    console.log('📦 Datos enviados a Firestore:', docData);

    const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), docData);
    return { id: docRef.id, ...docData };
  },

  
  delete: async (id) => {
    await deleteDoc(doc(db, PRODUCTS_COLLECTION, id));
    return { message: 'Producto eliminado', id };
  }
};