import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { notifications } from '../db/schema.js';
import { eq, desc } from 'drizzle-orm';

export const getNotifications = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const userNotifs = await db.select()
      .from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt));

    res.json(userNotifs);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ message: 'Failed to fetch notifications' });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const notifId = req.params.id;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    await db.update(notifications)
      .set({ isRead: 'true' })
      .where(eq(notifications.id, notifId));

    res.json({ message: 'Notification marked as read' });
  } catch (error) {
    console.error('Error marking notification read:', error);
    res.status(500).json({ message: 'Failed to update notification' });
  }
};
