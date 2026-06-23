import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { priceLists } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import { saveBase64Pdf } from '../utils/upload.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, '../../uploads');

export const getPriceLists = async (req: Request, res: Response) => {
  try {
    const list = await db.select().from(priceLists).orderBy(priceLists.createdAt);
    res.json(list);
  } catch (error) {
    console.error('Error fetching price lists:', error);
    res.status(500).json({ message: 'Failed to fetch price lists' });
  }
};

export const createPriceList = async (req: Request, res: Response) => {
  try {
    const { title, pdfBase64 } = req.body;
    if (!title || !pdfBase64) {
      return res.status(400).json({ message: 'Title and PDF file are required' });
    }

    const pdfUrl = saveBase64Pdf(pdfBase64, 'pricelist');
    const newPl = await db.insert(priceLists).values({
      title,
      pdfUrl,
    }).returning();

    res.status(201).json(newPl[0]);
  } catch (error) {
    console.error('Error creating price list:', error);
    res.status(500).json({ message: 'Failed to create price list' });
  }
};

export const updatePriceList = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, pdfBase64 } = req.body;
    if (!id) {
      return res.status(400).json({ message: 'ID is required' });
    }

    const existing = await db.select().from(priceLists).where(eq(priceLists.id, id as string)).limit(1);
    const plRecord = existing[0];
    if (!plRecord) {
      return res.status(404).json({ message: 'Price list not found' });
    }

    let pdfUrl = plRecord.pdfUrl;
    if (pdfBase64) {
      // Delete old file
      const oldFilename = plRecord.pdfUrl.replace('/uploads/', '');
      const oldFilePath = path.join(uploadsDir, oldFilename);
      if (fs.existsSync(oldFilePath)) {
        try {
          fs.unlinkSync(oldFilePath);
        } catch (e) {
          console.error('Failed to delete old pdf file:', e);
        }
      }
      // Save new file
      pdfUrl = saveBase64Pdf(pdfBase64, 'pricelist');
    }

    const updatedPl = await db.update(priceLists)
      .set({
        title: title || plRecord.title,
        pdfUrl,
      })
      .where(eq(priceLists.id, id as string))
      .returning();

    res.json(updatedPl[0]);
  } catch (error) {
    console.error('Error updating price list:', error);
    res.status(500).json({ message: 'Failed to update price list' });
  }
};

export const deletePriceList = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: 'ID is required' });
    }

    const existing = await db.select().from(priceLists).where(eq(priceLists.id, id as string)).limit(1);
    const plRecord = existing[0];
    if (!plRecord) {
      return res.status(404).json({ message: 'Price list not found' });
    }

    // Delete PDF file from disk
    const filename = plRecord.pdfUrl.replace('/uploads/', '');
    const filePath = path.join(uploadsDir, filename);
    if (fs.existsSync(filePath)) {
      try {
        fs.unlinkSync(filePath);
      } catch (e) {
        console.error('Failed to delete pdf file:', e);
      }
    }

    // Delete from database
    await db.delete(priceLists).where(eq(priceLists.id, id as string));

    res.json({ message: 'Price list deleted successfully' });
  } catch (error) {
    console.error('Error deleting price list:', error);
    res.status(500).json({ message: 'Failed to delete price list' });
  }
};
