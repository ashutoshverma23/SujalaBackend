import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { stores, storeVisits, users } from '../db/schema.js';
import { desc, eq } from 'drizzle-orm';
import { saveBase64Image } from '../utils/upload.js';

export const getStores = async (req: Request, res: Response) => {
  try {
    const allStores = await db.select().from(stores).orderBy(desc(stores.createdAt));
    
    // Fetch all visits ordered by visitDate desc to associate latest visit notes as "Intel"
    const allVisits = await db
      .select({
        id: storeVisits.id,
        storeId: storeVisits.storeId,
        notes: storeVisits.notes,
        visitDate: storeVisits.visitDate,
      })
      .from(storeVisits)
      .orderBy(desc(storeVisits.visitDate));

    const storesWithVisits = allStores.map(store => {
      const storeVisitsList = allVisits.filter(v => v.storeId === store.id);
      const latestVisit = storeVisitsList[0] || null;
      return {
        ...store,
        latestVisitNotes: latestVisit ? latestVisit.notes : null,
        latestVisitDate: latestVisit ? latestVisit.visitDate : null,
      };
    });

    res.json(storesWithVisits);
  } catch (error) {
    console.error('Error fetching stores:', error);
    res.status(500).json({ message: 'Failed to fetch stores' });
  }
};

export const createStore = async (req: Request, res: Response) => {
  try {
    const {
      name, ownerName, location, contact, type, status, remark,
      geotagPhotoUrl, geotagLat, geotagLng, geotagTimestamp, geotagAddress,
      base64Image, district, state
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
      contributorId:   req.user?.userId || null,
      district:        district || null,
      state:           state || null
    });

    res.status(201).json({ message: 'Store created successfully' });
  } catch (error) {
    console.error('Error creating store:', error);
    res.status(500).json({ message: 'Failed to create store' });
  }
};

export const getStoreVisits = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // Store ID
    const visits = await db
      .select({
        id: storeVisits.id,
        storeId: storeVisits.storeId,
        visitorId: storeVisits.visitorId,
        visitorName: users.name,
        visitDate: storeVisits.visitDate,
        notes: storeVisits.notes,
        createdAt: storeVisits.createdAt
      })
      .from(storeVisits)
      .leftJoin(users, eq(storeVisits.visitorId, users.id))
      .where(eq(storeVisits.storeId, id))
      .orderBy(desc(storeVisits.visitDate));

    res.json(visits);
  } catch (error) {
    console.error('Error fetching store visits:', error);
    res.status(500).json({ message: 'Failed to fetch store visits' });
  }
};

export const createStoreVisit = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // Store ID
    const { visitDate, notes } = req.body;
    const visitorId = req.user?.userId;

    if (!visitorId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    if (!notes) {
      res.status(400).json({ message: 'Missing visit notes' });
      return;
    }

    await db.insert(storeVisits).values({
      storeId: id,
      visitorId,
      visitDate: visitDate ? new Date(visitDate) : new Date(),
      notes
    });

    res.status(201).json({ message: 'Store visit logged successfully' });
  } catch (error) {
    console.error('Error creating store visit:', error);
    res.status(500).json({ message: 'Failed to log store visit' });
  }
};

export const updateStore = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      name, ownerName, location, contact, type, status, remark,
      geotagPhotoUrl, geotagLat, geotagLng, geotagTimestamp, geotagAddress,
      base64Image, district, state
    } = req.body;

    let finalPhotoUrl = geotagPhotoUrl || null;
    if (base64Image) {
      finalPhotoUrl = saveBase64Image(base64Image, 'store');
    }

    const updatedData: any = {
      name,
      ownerName,
      location,
      contact,
      type,
      remark,
      status: status || 'Active',
      district: district || null,
      state: state || null,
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

    await db.update(stores).set(updatedData).where(eq(stores.id, id));

    res.json({ message: 'Store updated successfully' });
  } catch (error) {
    console.error('Error updating store:', error);
    res.status(500).json({ message: 'Failed to update store' });
  }
};
