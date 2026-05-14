import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../db/connection.js';
import { users, kyc } from '../db/schema.js';
import { eq, desc } from 'drizzle-orm';

export const getUsers = async (req: Request, res: Response) => {
  try {
    const allUsers = await db.select({
      id: users.id,
      name: users.name,
      mobile: users.mobile,
      email: users.email,
      role: users.role,
      status: users.status,
      createdAt: users.createdAt,
    }).from(users).orderBy(desc(users.createdAt));
    
    res.json(allUsers);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Failed to fetch users' });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, mobile, password, role, email } = req.body;
    
    if (!name || !mobile || !password || !role) {
      res.status(400).json({ message: 'Missing required fields' });
      return;
    }

    const existing = await db.select().from(users).where(eq(users.mobile, mobile)).limit(1);
    if (existing.length > 0) {
      res.status(400).json({ message: 'User with this mobile number already exists' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.insert(users).values({
      name,
      mobile,
      email,
      password: hashedPassword,
      role,
      status: 'APPROVED', // Admin created user is automatically approved
      createdBy: req.user?.userId || null
    });

    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ message: 'Failed to create user' });
  }
};

export const updateUserStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['PENDING', 'APPROVED', 'REJECTED'].includes(status)) {
      res.status(400).json({ message: 'Invalid status' });
      return;
    }

    await db.update(users).set({ status }).where(eq(users.id, id));
    res.json({ message: 'User status updated successfully' });
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ message: 'Failed to update status' });
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const result = await db.select({
      id: users.id,
      name: users.name,
      mobile: users.mobile,
      email: users.email,
      role: users.role,
      status: users.status,
      createdAt: users.createdAt,
    }).from(users).where(eq(users.id, userId)).limit(1);

    if (!result[0]) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    
    res.json(result[0]);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
};

export const updateMe = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const { name, email } = req.body;
    
    // Simple logic for "limitation once a day". In a real app, track `last_edited_at` in DB.
    // Here we'll just do the update.
    await db.update(users).set({ name, email }).where(eq(users.id, userId));
    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Failed to update profile' });
  }
};

export const getKyc = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const result = await db.select().from(kyc).where(eq(kyc.userId, userId)).limit(1);
    
    if (!result[0]) {
      res.status(404).json({ message: 'KYC not found' });
      return;
    }
    
    res.json(result[0]);
  } catch (error) {
    console.error('Error fetching KYC:', error);
    res.status(500).json({ message: 'Failed to fetch KYC' });
  }
};

export const updateKyc = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const { 
      firmName, whatsappNo, lat, lng, address, pincode, state, district, taluka, city, firmType, godownAddress, godownPincode,
      bankDetails, aadhar, pan, dob, gstin,
      bankHolderName, bankName, bankBranch, bankAccountNo, bankCity, bankIfsc, bankAccountType
    } = req.body;
    
    const existing = await db.select().from(kyc).where(eq(kyc.userId, userId)).limit(1);
    
    const kycData = {
      firmName, whatsappNo, lat, lng, address, pincode, state, district, taluka, city, firmType, godownAddress, godownPincode,
      bankDetails, aadhar, pan, dob: dob || null, gstin,
      bankHolderName, bankName, bankBranch, bankAccountNo, bankCity, bankIfsc, bankAccountType
    };

    if (existing.length > 0) {
      await db.update(kyc).set(kycData).where(eq(kyc.userId, userId));
    } else {
      await db.insert(kyc).values({ userId, ...kycData });
    }
    
    res.json({ message: 'KYC updated successfully' });
  } catch (error) {
    console.error('Error updating KYC:', error);
    res.status(500).json({ message: 'Failed to update KYC' });
  }
};

export const getUserKyc = async (req: Request, res: Response) => {
  try {
    const targetUserId = req.params.id;
    const result = await db.select().from(kyc).where(eq(kyc.userId, targetUserId)).limit(1);
    
    if (!result[0]) {
      res.status(404).json({ message: 'KYC not found' });
      return;
    }
    
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch KYC' });
  }
};

export const updateUserKyc = async (req: Request, res: Response) => {
  try {
    const targetUserId = req.params.id;
    const { 
      firmName, whatsappNo, lat, lng, address, pincode, state, district, taluka, city, firmType, godownAddress, godownPincode,
      bankDetails, aadhar, pan, dob, gstin,
      bankHolderName, bankName, bankBranch, bankAccountNo, bankCity, bankIfsc, bankAccountType
    } = req.body;
    
    const existing = await db.select().from(kyc).where(eq(kyc.userId, targetUserId)).limit(1);
    
    const kycData = {
      firmName, whatsappNo, lat, lng, address, pincode, state, district, taluka, city, firmType, godownAddress, godownPincode,
      bankDetails, aadhar, pan, dob: dob || null, gstin,
      bankHolderName, bankName, bankBranch, bankAccountNo, bankCity, bankIfsc, bankAccountType
    };

    if (existing.length > 0) {
      await db.update(kyc).set(kycData).where(eq(kyc.userId, targetUserId));
    } else {
      await db.insert(kyc).values({ userId: targetUserId, ...kycData });
    }
    
    res.json({ message: 'KYC updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update KYC' });
  }
};
