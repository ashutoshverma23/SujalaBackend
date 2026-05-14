import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../db/connection.js';
import { users } from '../db/schema.js';
import { eq } from 'drizzle-orm';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-fallback-key-change-this';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, mobile, password, role } = req.body;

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
    // Automatically approve Admin on registration (for dev purposes), otherwise PENDING
    const newStatus = role === 'ADMIN' ? 'APPROVED' : 'PENDING';

    await db.insert(users).values({
      name,
      mobile,
      password: hashedPassword,
      role,
      status: newStatus
    });

    res.status(201).json({ message: 'Registration successful. Waiting for approval.' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Registration failed' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { mobile, password, role } = req.body;

    if (!mobile || !password || !role) {
      res.status(400).json({ message: 'Missing credentials or role' });
      return;
    }

    const result = await db.select().from(users).where(eq(users.mobile, mobile)).limit(1);
    const user = result[0];

    if (!user) {
      res.status(401).json({ message: 'Invalid mobile or password' });
      return;
    }

    if (user.role !== role) {
      res.status(403).json({ message: 'Invalid role selected' });
      return;
    }

    if (user.status !== 'APPROVED') {
      res.status(403).json({ message: `Account is ${user.status}. Please contact admin.` });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ message: 'Invalid mobile or password' });
      return;
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role, sessionVersion: 1 },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
        mobile: user.mobile,
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed' });
  }
};
