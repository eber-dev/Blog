import { Router } from 'express';
import { verifyToken } from '../middleware/auth.js';
import {
    getPublishedPosts,
    getAllPosts,
    getPostById,
    createPost,
    togglePostStatus,
    deletePost,
} from '../controller/postController.js';

const router = Router();

router.get('/', getPublishedPosts);

router.get('/admin', verifyToken, getAllPosts);

router.get('/:id', getPostById);

router.post('/', verifyToken, createPost);

router.put('/:id/status', verifyToken, togglePostStatus);

router.delete('/:id', verifyToken, deletePost);

export default router;
