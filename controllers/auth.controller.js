// controllers/auth.controller.js
import { authService } from '../services/auth.service.js';

export const authController = {
  login: async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ 
          status: 'error', 
          message: 'Faltan credenciales: username y password' 
        });
      }

      const data = await authService.login(username, password);
      
      // ✅ Respuesta con Bearer Token
      res.json({ 
        status: 'success', 
        message: 'Autenticación exitosa', 
        data: {
          token: data.token,  // ← El token JWT
          user: data.user
        }
      });
    } catch (error) {
      res.status(401).json({ 
        status: 'error', 
        message: error.message 
      });
    }
  }
};