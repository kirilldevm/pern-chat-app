import bcrypt from 'bcryptjs';
import type { Response } from 'express';
import { prisma } from '../configs/db.config.js';
import { BadRequestError, ValidationError } from '../errors/index.js';
import { Gender, type User } from '../generated/prisma/index.js';
import type {
  LoginUserSchema,
  RegisterUserSchema,
} from '../schemas/user.schema.js';
import { generateToken } from '../utils/generate-token.js';

class AuthService {
  async register(
    registerData: RegisterUserSchema,
    res: Response,
  ): Promise<{ user: Omit<User, 'password'> }> {
    const { password, confirmPassword, ...userData } = registerData;
    if (password !== confirmPassword) {
      throw new ValidationError('Passwords do not match', {
        password: ['Passwords do not match'],
        confirmPassword: ['Passwords do not match'],
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        email: registerData.email,
      },
    });
    if (existingUser) {
      throw new BadRequestError('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const boyProfilePic = `https://avatar.iran.liara.run/public/boy?username=${userData.username}`;
    const girlProfilePic = `https://avatar.iran.liara.run/public/girl?username=${userData.username}`;

    const newUser = await prisma.user.create({
      data: {
        ...userData,
        password: hashedPassword,
        profilePic:
          userData.gender === Gender.MALE
            ? boyProfilePic
            : userData.gender === Gender.FEMALE
              ? girlProfilePic
              : boyProfilePic,
      },
    });

    if (!newUser) {
      throw new BadRequestError('Failed to create user');
    }

    // generateToken
    generateToken(newUser.id, res);

    return {
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        profilePic: newUser.profilePic,
        fullName: newUser.fullName,
        gender: newUser.gender,
        createdAt: newUser.createdAt,
        updatedAt: newUser.updatedAt,
      },
    };
  }

  async login(
    loginData: LoginUserSchema,
    res: Response,
  ): Promise<{ user: Omit<User, 'password'> }> {
    const { email, password } = loginData;
    const user = await prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      throw new BadRequestError('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new BadRequestError('Invalid credentials');
    }

    generateToken(user.id, res);

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        gender: user.gender,
        profilePic: user.profilePic,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }

  async getMe(userId: string): Promise<Omit<User, 'password'> | null> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        password: false,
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
      return null;
    }
    return user;
  }
}

export const authService = new AuthService();
