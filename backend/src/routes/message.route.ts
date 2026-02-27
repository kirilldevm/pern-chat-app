import { Router } from 'express';
import {
  getConversations,
  getMessages,
  getUsersForSidebar,
  sendMessage,
} from '../controllers/message.controller.js';
import { protectRoute } from '../middlewares/protect-route.middleware.js';

const router = Router();

router.get('/conversations', protectRoute, getConversations);
router.get('/users', protectRoute, getUsersForSidebar);
router.get('/:id', protectRoute, getMessages);
router.post('/send/:id', protectRoute, sendMessage);

export default router;
