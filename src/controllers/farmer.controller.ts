import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { farmers } from '../db/schema.js';
import { desc, eq } from 'drizzle-orm';
import { saveBase64Image } from '../utils/upload.js';

export const getFarmers = async (req: Request, res: Response) => {
  try {
    const allFarmers = await db.select().from(farmers).orderBy(desc(farmers.createdAt));
    res.json(allFarmers);
  } catch (error) {
    console.error('Error fetching farmers:', error);
    res.status(500).json({ message: 'Failed to fetch farmers' });
  }
};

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

export const updateFarmer = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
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

    const updatedData: any = {
      name,
      location,
      contact,
      crops: Array.isArray(crops) ? crops : [],
      landSize,
      remark,
      geotagAddress: geotagAddress || null
    };

    if (finalPhotoUrl) {
      updatedData.geotagPhotoUrl = finalPhotoUrl;
    }
    if (geotagLat != null) {
      updatedData.geotagLat = Number(geotagLat);
    }
    if (geotagLng != null) {
      updatedData.geotagLng = Number(geotagLng);
    }
    if (geotagTimestamp) {
      updatedData.geotagTimestamp = new Date(geotagTimestamp);
    }
    if (dob) {
      updatedData.dob = new Date(dob).toISOString().split('T')[0];
    }

    await db.update(farmers).set(updatedData).where(eq(farmers.id, id));

    res.json({ message: 'Farmer updated successfully' });
  } catch (error) {
    console.error('Error updating farmer:', error);
    res.status(500).json({ message: 'Failed to update farmer' });
  }
};
