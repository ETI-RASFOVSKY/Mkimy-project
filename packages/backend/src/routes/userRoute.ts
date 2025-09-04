import { Router } from 'express';
import { updateUser, getUserById, updatePassword } from '../controllers/userController';
import { authMiddleware } from '../middlewares/authMiddleware';

const router: Router = Router();

router.put('/update-user', authMiddleware, updateUser);
router.get('/:id', authMiddleware, getUserById);
router.put('/:id/password',authMiddleware, updatePassword);
router.get('/user/:id', authMiddleware, getUserById);


export default router;
