// middleware/auth.middleware.js
import jwt from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {
  // Obtener el token del header Authorization
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Formato: "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ 
      status: 'error', 
      message: 'Token de acceso no proporcionado. Usa el header: Authorization: Bearer <token>' 
    });
  }

  try {
    // Verificar el token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secreto-temporal-para-desarrollo');
    
    // Adjuntar la información del usuario a la petición
    req.user = decoded;
    next(); // Continuar con la ruta protegida
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ status: 'error', message: 'Token expirado. Inicia sesión nuevamente.' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(403).json({ status: 'error', message: 'Token inválido.' });
    }
    return res.status(403).json({ status: 'error', message: 'Error al verificar el token.', error: error.message });
  }
};