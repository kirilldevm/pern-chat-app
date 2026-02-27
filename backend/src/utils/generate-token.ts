import type { Response } from 'express';
import jwt from 'jsonwebtoken';

export function generateToken(userId: string, res: Response): void {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET as string, {
    expiresIn: '1h',
  });
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 1000 * 60 * 60 * 1, // 1 hour
    sameSite: 'strict',
  });
}
