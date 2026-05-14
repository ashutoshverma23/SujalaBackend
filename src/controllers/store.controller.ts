import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { stores } from '../db/schema.js';
import { desc } from 'drizzle-orm';

export const getStores = async (req: Request, res: Response) => {
  try {
    const allStores = await db.select().from(stores).orderBy(desc(stores.createdAt));
    res.json(allStores);
  } catch (error) {
    console.error('Error fetching stores:', error);
    res.status(500).json({ message: 'Failed to fetch stores' });
  }
};

import { saveBase64Image } from '../utils/upload.js';

export const createStore = async (req: Request, res: Response) => {
  try {
    const {
      name, ownerName, location, contact, type, status, remark,
      geotagPhotoUrl, geotagLat, geotagLng, geotagTimestamp, geotagAddress,
      base64Image
    } = req.body;

    if (!name || !ownerName || !location) {
      res.status(400).json({ message: 'Missing required fields: name, ownerName, location' });
      return;
    }

    let finalPhotoUrl = geotagPhotoUrl || null;
    if (base64Image) {
      finalPhotoUrl = saveBase64Image(base64Image, 'store');
    }

    await db.insert(stores).values({
      name,
      ownerName,
      location,
      contact,
      type,
      remark,
      status: status || 'Active',
      geotagPhotoUrl:  finalPhotoUrl,
      geotagLat:       geotagLat       != null ? Number(geotagLat)  : null,
      geotagLng:       geotagLng       != null ? Number(geotagLng)  : null,
      geotagTimestamp: geotagTimestamp ? new Date(geotagTimestamp)   : null,
      geotagAddress:   geotagAddress   || null,
      contributorId:   req.user?.userId || null
    });

    res.status(201).json({ message: 'Store created successfully' });
  } catch (error) {
    console.error('Error creating store:', error);
    res.status(500).json({ message: 'Failed to create store' });
  }
};
