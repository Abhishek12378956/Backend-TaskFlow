import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { cardService } from '../services/cardService';
import { AppError } from '../utils/AppError';

export const getCards = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const cards = await cardService.getCards(req.params.listId);
        res.json(cards);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

export const createCard = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const card = await cardService.createCard(req.params.listId, req.body.title);
        res.status(201).json(card);
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const updateCard = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const card = await cardService.updateCard(req.params.id, req.body);
        res.json(card);
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const deleteCard = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        await cardService.deleteCard(req.params.id);
        res.json({ message: 'Card deleted successfully' });
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const moveCard = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { listId, position } = req.body;
        const card = await cardService.moveCard(req.params.id, listId, position);
        res.json(card);
    } catch (error) {
        if (error instanceof AppError) {
            res.status(error.statusCode).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

export const reorderCards = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        await cardService.reorderCards(req.body.cards);
        res.json({ message: 'Cards reordered successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};
