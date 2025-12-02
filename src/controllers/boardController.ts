import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { boardService } from '../services/boardService';
import { AppError } from '../utils/AppError';

export const getBoards = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        const boards = await boardService.getAllBoards(req.userId);
        res.json(boards);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

export const getBoard = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        const board = await boardService.getBoardById(req.params.id, req.userId);
        res.json(board);
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const createBoard = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        const board = await boardService.createBoard(req.userId, req.body);
        res.status(201).json(board);
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const updateBoard = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        const board = await boardService.updateBoard(req.params.id, req.userId, req.body);
        res.json(board);
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const deleteBoard = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        await boardService.deleteBoard(req.params.id, req.userId);
        res.json({ message: 'Board deleted successfully' });
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const addMember = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        const { userId } = req.body;
        const board = await boardService.addMember(req.params.id, req.userId, userId);
        res.json(board);
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const removeMember = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        const board = await boardService.removeMember(req.params.id, req.userId, req.params.userId);
        res.json(board);
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};
