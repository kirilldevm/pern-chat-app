import z from 'zod';
import { Gender } from '../generated/prisma/index.js';

export const registerUserSchema = z
  .object({
    username: z.string().min(3).max(20),
    fullName: z.string().min(3).max(50),
    email: z.email(),
    password: z.string().min(8).max(50),
    confirmPassword: z.string().min(8).max(50),
    gender: z.enum(Gender),
    profilePic: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })
  .refine((data) => data.username.length >= 3 && data.username.length <= 20, {
    message: 'Username must be between 3 and 20 characters',
    path: ['username'],
  })
  .refine((data) => data.fullName.length >= 3 && data.fullName.length <= 50, {
    message: 'Full name must be between 3 and 50 characters',
    path: ['fullName'],
  });

export type RegisterUserSchema = z.infer<typeof registerUserSchema>;

export const loginUserSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(50),
});

export type LoginUserSchema = z.infer<typeof loginUserSchema>;
