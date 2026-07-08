// index.js
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

// Importar rutas
import productsRoutes from './routes/products.routes.js';
import authRoutes from './routes/auth.routes.js';

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

// Rutas del proyecto
app.use('/api/products', productsRoutes);
app.use('/auth', authRoutes);

// Middleware para rutas desconocidas (404)
app.use((req, res) => {
    res.status(404).json({ 
        status: 'error',
        message: 'Ruta no encontrada. Verifica el endpoint e intenta nuevamente.' 
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`✅ Servidor Express activo en http://localhost:${PORT}`);
    console.log(`📦 Rutas de productos: /api/products`);
    console.log(`🔐 Rutas de autenticación: /auth`);
});