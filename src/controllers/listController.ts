import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { listService } from '../services/listService';
import { AppError } from '../utils/AppError';

export const getLists = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const lists = await listService.getLists(req.params.boardId);
        res.json(lists);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

export const createList = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        if (!req.userId) {
            res.status(401).json({ error: 'Not authenticated' });
            return;
        }
        const list = await listService.createList(req.userId, req.params.boardId, req.body.title);
        res.status(201).json(list);
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const updateList = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const list = await listService.updateList(req.params.id, req.body);
        res.json(list);
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const deleteList = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        await listService.deleteList(req.params.id);
        res.json({ message: 'List deleted successfully' });
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const reorderLists = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        await listService.reorderLists(req.body.lists);
        res.json({ message: 'Lists reordered successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};
