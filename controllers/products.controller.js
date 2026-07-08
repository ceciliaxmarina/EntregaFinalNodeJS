
import { productsService } from '../services/products.service.js';

export const productsController = {
  
  getAll: async (req, res) => {
    try {
      const data = await productsService.getAll();
      res.json({ status: 'success', data });
    } catch (error) {
      res.status(500).json({ status: 'error', message: 'Error al consultar productos', error: error.message });
    }
  },

  
  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await productsService.getById(id);
      res.json({ status: 'success', data });
    } catch (error) {
      res.status(404).json({ status: 'error', message: error.message });
    }
  },

  
  create: async (req, res) => {
    try {
      const { title, price, category, description, image } = req.body;
      
      if (!title || !price || !category) {
        return res.status(400).json({ status: 'error', message: 'Faltan campos obligatorios: title, price, category' });
      }

      
      const productData = {
        title,
        price: parseFloat(price),
        category
      };
      if (description !== undefined && description !== null) productData.description = description;
      if (image !== undefined && image !== null) productData.image = image;

      const data = await productsService.create(productData);
      res.status(201).json({ status: 'success', message: 'Producto creado', data });
    } catch (error) {
      res.status(500).json({ status: 'error', message: 'Error al crear el producto', error: error.message });
    }
  },

  
  delete: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await productsService.delete(id);
      res.json({ status: 'success', message: 'Producto eliminado', data });
    } catch (error) {
      res.status(500).json({ status: 'error', message: 'Error al eliminar el producto', error: error.message });
    }
  }
};
