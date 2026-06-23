import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { discounts, kyc } from '../db/schema.js';
import { eq, asc } from 'drizzle-orm';

export const getDiscounts = async (req: Request, res: Response) => {
  try {
    const allDiscounts = await db.select().from(discounts).orderBy(asc(discounts.sequence));
    res.json(allDiscounts);
  } catch (error) {
    console.error('Error fetching discounts:', error);
    res.status(500).json({ message: 'Failed to fetch discounts' });
  }
};

export const getActiveDiscounts = async (req: Request, res: Response) => {
  try {
    let activeDiscounts = await db.select().from(discounts).where(eq(discounts.isActive, true)).orderBy(asc(discounts.sequence));
    
    if (req.user?.role === 'DEALER') {
      const kycRecord = await db.select().from(kyc).where(eq(kyc.userId, req.user.userId)).limit(1);
      const dealerState = kycRecord[0]?.state?.trim().toLowerCase();
      
      activeDiscounts = activeDiscounts.filter(d => {
        if (!d.state || d.state.trim() === '' || d.state.trim().toLowerCase() === 'all') {
          return true;
        }
        return dealerState ? d.state.trim().toLowerCase() === dealerState : false;
      });
    }

    res.json(activeDiscounts);
  } catch (error) {
    console.error('Error fetching active discounts:', error);
    res.status(500).json({ message: 'Failed to fetch active discounts' });
  }
};

export const createDiscount = async (req: Request, res: Response) => {
  try {
    const { name, percentage, conditionType, conditionValue, sequence, state, isActive } = req.body;
    
    if (req.user?.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const newDiscount = await db.insert(discounts).values({
      name,
      percentage,
      conditionType,
      conditionValue,
      sequence: sequence || 0,
      state: state || null,
      isActive: isActive !== undefined ? isActive : true
    }).returning();

    res.status(201).json(newDiscount[0]);
  } catch (error) {
    console.error('Error creating discount:', error);
    res.status(500).json({ message: 'Failed to create discount' });
  }
};

export const updateDiscount = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const { name, percentage, conditionType, conditionValue, sequence, state, isActive } = req.body;

    if (req.user?.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const updated = await db.update(discounts).set({
      name,
      percentage,
      conditionType,
      conditionValue,
      sequence,
      state: state || null,
      isActive
    }).where(eq(discounts.id, id)).returning();

    if (updated.length === 0) {
      return res.status(404).json({ message: 'Discount not found' });
    }

    res.json(updated[0]);
  } catch (error) {
    console.error('Error updating discount:', error);
    res.status(500).json({ message: 'Failed to update discount' });
  }
};

export const deleteDiscount = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    if (req.user?.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await db.delete(discounts).where(eq(discounts.id, id));
    res.json({ message: 'Discount deleted successfully' });
  } catch (error) {
    console.error('Error deleting discount:', error);
    res.status(500).json({ message: 'Failed to delete discount' });
  }
};
