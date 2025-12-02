import { Router } from 'express';
import {
    getBoards,
    getBoard,
    createBoard,
    updateBoard,
    deleteBoard,
    addMember,
    removeMember,
} from '../controllers/boardController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/', getBoards);
router.get('/:id', getBoard);
router.post('/', createBoard);
router.put('/:id', updateBoard);
router.delete('/:id', deleteBoard);
router.post('/:id/members', addMember);
router.delete('/:id/members/:userId', removeMember);

export default router;
