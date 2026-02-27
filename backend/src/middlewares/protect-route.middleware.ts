import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../configs/db.config.js';
import { UnauthorizedError } from '../errors/index.js';
import type { User } from '../generated/prisma/index.js';

interface DecodedToken extends jwt.JwtPayload {
  userId: string;
}

declare global {
  namespace Express {
    interface Request {
      user: Omit<User, 'password'>;
    }
  }
}

export async function protectRoute(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const token = req.cookies.token;
    if (!token) {
      throw new UnauthorizedError('Unauthorized');
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    ) as DecodedToken;

    if (!decoded || !decoded.userId) {
      throw new UnauthorizedError('Unauthorized');
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        username: true,
        email: true,
        fullName: true,
        gender: true,
        profilePic: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new UnauthorizedError('Unauthorized');
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
}
