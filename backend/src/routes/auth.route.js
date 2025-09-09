import express from 'express';
import { checkAuth, loginUser, logout } from '../controllers/auth.controller.js';
import { protectRoute } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/login', loginUser)
router.post('/logout', logout)

router.get('/check-auth', protectRoute, checkAuth);

export default router;