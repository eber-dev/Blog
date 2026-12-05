import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createUser, findUserByEmail } from '../model/userModel.js';

export const register = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username?.trim() || !email?.trim() || !password?.trim()) {
        return res.status(400).json({
            error: 'Faltan datos',
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await createUser(
            username,
            email,
            hashedPassword,
            'user',
        );

        const { password_hash, ...userWithoutPassword } = newUser;

        return res.status(201).json({
            message: 'Usuario registrado correctamente',
            user: userWithoutPassword,
        });
    } catch (error) {
        if (error.code === '23505') {
            return res.status(400).json({
                error: 'El email ya está registrado',
            });
        }

        console.error('Error al registrar usuario:', error);

        return res.status(500).json({
            error: 'Error interno del servidor',
        });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email?.trim() || !password?.trim()) {
        return res.status(400).json({ error: 'Faltan datos' });
    }

    try {
        const user = await findUserByEmail(email);

        if (!user) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            return res.status(401).json({ error: 'Credenciales inválidas' }); // Mejor no decir "Clave incorrecta" por seguridad
        }

        const token = jwt.sign(
            { id: user.id, role: user.role, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '1d' },
        );

        return res.status(200).json({ message: 'Login exitoso', token: token });
    } catch (error) {
        console.error('Error en login:', error);
        return res.status(500).json({ error: 'Error interno del servidor' });
    }
};
