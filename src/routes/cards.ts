import { Router } from 'express';
import {
    getCards,
    createCard,
    updateCard,
    deleteCard,
    moveCard,
    reorderCards,
} from '../controllers/cardController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/lists/:listId/cards', getCards);
router.post('/lists/:listId/cards', createCard);
router.put('/cards/:id', updateCard);
router.delete('/cards/:id', deleteCard);
router.put('/cards/:id/move', moveCard);
router.put('/lists/:listId/cards/reorder', reorderCards);

export default router;
