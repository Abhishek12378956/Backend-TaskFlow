import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { authService } from '../services/authService';
import { AppError } from '../utils/AppError';

export const signup = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { user, token } = await authService.signup(req.body);

        res.status(201).json({
            token,
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
            },
        });
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const login = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { user, token } = await authService.login(req.body);

        res.json({
            token,
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
            },
        });
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        const user = await authService.getUserById(req.userId);

        res.json({
            id: user._id,
            email: user.email,
            name: user.name,
        });
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};
