import { Router } from 'express';
import {
    getLists,
    createList,
    updateList,
    deleteList,
    reorderLists,
} from '../controllers/listController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/boards/:boardId/lists', getLists);
router.post('/boards/:boardId/lists', createList);
router.put('/lists/:id', updateList);
router.delete('/lists/:id', deleteList);
router.put('/boards/:boardId/lists/reorder', reorderLists);

export default router;
