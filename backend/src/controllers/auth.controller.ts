import type { Request, Response } from 'express';
import { NotFoundError } from '../errors/index.js';
import { authService } from '../services/auth.service.js';

export async function login(req: Request, res: Response) {
  const { user } = await authService.login(req.body, res);
  res.status(200).json({ message: 'Login successful', user });
}

export async function register(req: Request, res: Response) {
  const { user } = await authService.register(req.body, res);
  res.status(201).json({ message: 'User created successfully', user });
}

export function logout(req: Request, res: Response) {
  res.clearCookie('token');
  res.status(200).json({ message: 'Logout successful' });
}

export async function getMe(req: Request, res: Response) {
  const user = await authService.getMe(req.user.id);
  if (!user) {
    throw new NotFoundError('User not found');
  }

  res.status(200).json({ message: 'User fetched successfully', user });
}
