import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const submitContactMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      res.status(400).json({ error: 'All fields (name, email, subject, message) are required' });
      return;
    }

    const contact = await prisma.contactMessage.create({
      data: {
        name,
        email,
        subject,
        message,
        status: 'UNREAD',
      },
    });

    res.status(201).json({ message: 'Thank you! Your message has been sent.', id: contact.id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send message' });
  }
};
