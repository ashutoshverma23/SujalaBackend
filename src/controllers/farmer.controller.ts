import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { farmers } from '../db/schema.js';
import { desc } from 'drizzle-orm';

export const getFarmers = async (req: Request, res: Response) => {
  try {
    const allFarmers = await db.select().from(farmers).orderBy(desc(farmers.createdAt));
    res.json(allFarmers);
  } catch (error) {
    console.error('Error fetching farmers:', error);
    res.status(500).json({ message: 'Failed to fetch farmers' });
  }
};

import { saveBase64Image } from '../utils/upload.js';

export const createFarmer = async (req: Request, res: Response) => {
  try {
    const {
      name, location, contact, crops, landSize, remark,
      geotagPhotoUrl, geotagLat, geotagLng, geotagTimestamp, geotagAddress,
      base64Image, dob
    } = req.body;

    if (!name || !location) {
      res.status(400).json({ message: 'Missing required fields: name, location' });
      return;
    }

    let finalPhotoUrl = geotagPhotoUrl || null;
    if (base64Image) {
      finalPhotoUrl = saveBase64Image(base64Image, 'farmer');
    }

    await db.insert(farmers).values({
      name,
      location,
      contact,
      crops:           Array.isArray(crops) ? crops : [],
      landSize,
      remark,
      geotagPhotoUrl:  finalPhotoUrl,
      geotagLat:       geotagLat       != null ? Number(geotagLat)  : null,
      geotagLng:       geotagLng       != null ? Number(geotagLng)  : null,
      geotagTimestamp: geotagTimestamp ? new Date(geotagTimestamp)   : null,
      geotagAddress:   geotagAddress   || null,
      dob:             dob             ? new Date(dob).toISOString().split('T')[0] : null,
      contributorId:   req.user?.userId || null
    });

    res.status(201).json({ message: 'Farmer created successfully' });
  } catch (error) {
    console.error('Error creating farmer:', error);
    res.status(500).json({ message: 'Failed to create farmer' });
  }
};
