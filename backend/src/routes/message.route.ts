import { Router } from 'express';
import {
  getMessages,
  getUsersForSidebar,
  sendMessage,
} from '../controllers/message.controller.js';
import { protectRoute } from '../middlewares/protect-route.middleware.js';

const router = Router();

// router.get('/conversations', protectRoute, getConversations);
router.get('/conversations', protectRoute, getUsersForSidebar);
router.get('/:id', protectRoute, getMessages);
router.post('/send/:id', protectRoute, sendMessage);

export default router;
