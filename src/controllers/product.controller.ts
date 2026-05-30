import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { products, productVariants, lengths, widths, types, prices } from '../db/schema.js';
import { asc, and, eq } from 'drizzle-orm';

export const getCatalogueData = async (req: Request, res: Response) => {
  try {
    const productsList = await db.select().from(products).orderBy(asc(products.id));
    const variantsList = await db.select().from(productVariants).orderBy(asc(productVariants.id));
    const lengthsList = await db.select().from(lengths).orderBy(asc(lengths.valueM));
    const widthsList = await db.select().from(widths).orderBy(asc(widths.valueMm));
    const typesList = await db.select().from(types).orderBy(asc(types.id));
    const pricesList = await db.select().from(prices);

    res.json({
      products: productsList,
      variants: variantsList,
      lengths: lengthsList,
      widths: widthsList,
      types: typesList,
      prices: pricesList
    });
  } catch (error) {
    console.error('Error fetching catalogue data:', error);
    res.status(500).json({ error: 'Failed to fetch catalogue data' });
  }
};

export const updatePrices = async (req: Request, res: Response) => {
  try {
    const { updates } = req.body;
    
    if (!Array.isArray(updates)) {
      res.status(400).json({ error: 'Updates must be an array' });
      return;
    }

    await db.transaction(async (tx) => {
      for (const u of updates) {
        const { variantId, widthId, lengthId, typeId, price } = u;
        
        const existing = await tx.select().from(prices).where(
          and(
            eq(prices.variantId, variantId),
            eq(prices.widthId, widthId),
            eq(prices.lengthId, lengthId),
            eq(prices.typeId, typeId)
          )
        ).limit(1);

        if (existing.length > 0) {
          await tx.update(prices)
            .set({ price })
            .where(eq(prices.id, existing[0].id));
        } else {
          await tx.insert(prices).values({
            variantId, widthId, lengthId, typeId, price
          });
        }
      }
    });

    res.json({ message: 'Prices updated successfully' });
  } catch (error) {
    console.error('Error updating prices:', error);
    res.status(500).json({ error: 'Failed to update prices' });
  }
};

export const updateProductGst = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { gstRate } = req.body;
    
    if (req.user?.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const updated = await db.update(products)
      .set({ gstRate })
      .where(eq(products.id, id))
      .returning();

    if (updated.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(updated[0]);
  } catch (error) {
    console.error('Error updating product GST:', error);
    res.status(500).json({ error: 'Failed to update product GST' });
  }
};
