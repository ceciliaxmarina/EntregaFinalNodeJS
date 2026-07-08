
import jwt from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; 

  if (!token) {
    return res.status(401).json({ 
      status: 'error', 
      message: 'Token de acceso no proporcionado. Usa el header: Authorization: Bearer <token>' 
    });
  }

  try {
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secreto-temporal-para-desarrollo');
    
    
    req.user = decoded;
    next(); 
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