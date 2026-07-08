// models/Product.js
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

// ✅ Función auxiliar para eliminar campos undefined/null
const cleanData = (obj) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value !== undefined && value !== null)
  );
};

export const Product = {
  // Obtener todos los productos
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

  // Obtener producto por ID
  getById: async (id) => {
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) throw new Error('Producto no encontrado');
    return { id: docSnap.id, ...docSnap.data() };
  },

  // ✅ Crear nuevo producto (CON FILTRADO DE UNDEFINED)
  create: async (productData) => {
    if (!productData.title || !productData.price || !productData.category) {
      throw new Error('Faltan campos obligatorios: title, price, category');
    }

    // 1. Crear objeto base con campos obligatorios
    const docData = {
      title: productData.title,
      price: parseFloat(productData.price),
      category: productData.category,
      createdAt: new Date().toISOString()
    };

    // 2. Agregar campos opcionales SOLO si están definidos
    if (productData.description !== undefined && productData.description !== null) {
      docData.description = productData.description;
    }
    if (productData.image !== undefined && productData.image !== null) {
      docData.image = productData.image;
    }

    // 3. DEBUG: Ver en consola qué se envía a Firestore
    console.log('📦 Datos enviados a Firestore:', docData);

    // 4. Guardar en Firestore
    const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), docData);
    return { id: docRef.id, ...docData };
  },

  // Eliminar producto
  delete: async (id) => {
    await deleteDoc(doc(db, PRODUCTS_COLLECTION, id));
    return { message: 'Producto eliminado', id };
  }
};