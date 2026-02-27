import { prisma } from '../configs/db.config.js';
import type { Conversation, Message, User } from '../generated/prisma/index.js';
import { getReceiverSocketId, io } from '../socket/socket.js';

class MessageService {
  async sendMessage(
    messageData: { content: string; receiverId: string },
    userId: string,
  ): Promise<Message> {
    const { content, receiverId } = messageData;

    let conversation = await prisma.conversation.findFirst({
      where: {
        participantIds: {
          hasEvery: [userId, receiverId],
        },
      },
    });
    if (!conversation) {
      conversation = await prisma.conversation.create({
        data: {
          participantIds: [userId, receiverId],
        },
      });
    }

    const message = await prisma.message.create({
      data: {
        content,
        conversationId: conversation.id,
        senderId: userId,
      },
    });

    if (message) {
      await prisma.conversation.update({
        where: { id: conversation.id },
        data: {
          messages: {
            connect: {
              id: message.id,
            },
          },
        },
      });
    }

    // TODO: Socket.io
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('newMessage', message);
    }

    return message;
  }

  async getMessages(userId: string, senderId: string): Promise<Message[]> {
    const conversation = await prisma.conversation.findFirst({
      where: { participantIds: { hasEvery: [userId, senderId] } },
      include: {
        messages: {
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });

    if (!conversation) {
      return [];
    }

    const conversationId = conversation.id;
    const messages = await prisma.message.findMany({
      where: { conversationId },
    });
    return messages;
  }

  async getConversations(userId: string): Promise<Conversation[]> {
    const conversations = await prisma.conversation.findMany({
      where: { participantIds: { has: userId } },
    });
    if (!conversations) {
      return [];
    }
    return conversations as Conversation[];
  }

  async getUsersForSidebar(userId: string): Promise<User[]> {
    const users = await prisma.user.findMany({
      where: { id: { not: userId } },
      select: {
        id: true,
        username: true,
        fullName: true,
        profilePic: true,
      },
    });

    return users as User[];
  }
}

export const messageService = new MessageService();
