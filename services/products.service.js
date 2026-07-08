// services/products.service.js
import { Product } from '../models/Product.js';

export const productsService = {
  // Obtener todos los productos desde Firestore
  getAll: async () => {
    return await Product.getAll();
  },
  
  // Obtener producto por ID desde Firestore
  getById: async (id) => {
    return await Product.getById(id);
  },
  
  // Crear nuevo producto en Firestore
  create: async (productData) => {
    if (!productData.title || !productData.price || !productData.category) {
      throw new Error('Faltan campos obligatorios: title, price, category');
    }
    return await Product.create(productData);
  },
  
  // Eliminar producto de Firestore
  delete: async (id) => {
    return await Product.delete(id);
  }
};
