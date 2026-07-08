
import { Product } from '../models/Product.js';

export const productsService = {
  
  getAll: async () => {
    return await Product.getAll();
  },
  
  
  getById: async (id) => {
    return await Product.getById(id);
  },
  
  
  create: async (productData) => {
    if (!productData.title || !productData.price || !productData.category) {
      throw new Error('Faltan campos obligatorios: title, price, category');
    }
    return await Product.create(productData);
  },
  
  
  delete: async (id) => {
    return await Product.delete(id);
  }
};
