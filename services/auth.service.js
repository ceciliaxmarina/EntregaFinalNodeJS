// services/auth.service.js
import jwt from 'jsonwebtoken';

const VALID_USERS = [
    { username: 'admin', password: 'admin1234', role: 'admin' },
    { username: 'user', password: 'user1234', role: 'user' }
];

export const authService = {
    login: async (username, password) => {
        const user = VALID_USERS.find(u => u.username === username && u.password === password);
        if (!user) throw new Error('Credenciales inválidas');
        
        const token = jwt.sign(
            { userId: user.username, role: user.role },
            process.env.JWT_SECRET || 'secreto-temporal-para-desarrollo',
            { expiresIn: '1h' }
        );
        return { token, user: { username: user.username, role: user.role } };
    }
};
