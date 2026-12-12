import { Router } from 'express';
import {
    getComments,
    createComment,
    deleteComment,
} from '../controller/commentController.js';
import { verifyToken } from '../middleware/auth.js';
import { optionalAuth } from '../middleware/optionalAuth.js';

const router = Router();

router.get('/:post_id/comments', getComments);
router.post('/:post_id/comments', optionalAuth, createComment); // Opcional: si hay token, lo usa
router.delete('/comments/:id', verifyToken, deleteComment);

export default router;
