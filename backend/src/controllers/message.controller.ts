import type { Request, Response } from 'express';
import { NotFoundError } from '../errors/index.js';
import { messageService } from '../services/message.service.js';

export async function sendMessage(req: Request, res: Response) {
  const { content } = req.body;
  const { id } = req.params;
  const userId = req.user.id;
  const message = await messageService.sendMessage(
    { content, receiverId: id as string },
    userId,
  );
  res.status(201).json({ message: 'Message sent successfully', data: message });
}

export async function getMessages(req: Request, res: Response) {
  const { id } = req.params;
  const messages = await messageService.getMessages(id as string, req.user.id);
  res
    .status(200)
    .json({ message: 'Messages fetched successfully', data: messages });
}

export async function getConversations(req: Request, res: Response) {
  const conversations = await messageService.getConversations(req.user.id);
  res.status(200).json({
    message: 'Conversations fetched successfully',
    data: conversations,
  });
}

export async function getUsersForSidebar(req: Request, res: Response) {
  const users = await messageService.getUsersForSidebar(req.user.id);
  if (!users) {
    throw new NotFoundError('Users not found');
  }
  res.status(200).json({ message: 'Users fetched successfully', data: users });
}
