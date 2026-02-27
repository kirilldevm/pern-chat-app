import { Router } from 'express';
import {
  getMe,
  login,
  logout,
  register,
} from '../controllers/auth.controller.js';
import { protectRoute } from '../middlewares/protect-route.middleware.js';
import { validateBody } from '../middlewares/schema-validation.middleware.js';
import { loginUserSchema, registerUserSchema } from '../schemas/user.schema.js';

const router = Router();

router.post('/login', validateBody(loginUserSchema), login);
router.post('/register', validateBody(registerUserSchema), register);
router.post('/logout', logout);
router.get('/me', protectRoute, getMe);

export default router;
