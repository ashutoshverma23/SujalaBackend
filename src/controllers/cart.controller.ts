import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { cartItems, prices, productVariants, products, widths, lengths, types } from '../db/schema.js';
import { eq, and } from 'drizzle-orm';

export const getCart = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    // We need to fetch cart items with full details (product name, variant, dimensions, price)
    const items = await db.select({
      id: cartItems.id,
      quantity: cartItems.quantity,
      priceId: prices.id,
      unitPrice: prices.price,
      variantName: productVariants.name,
      productName: products.name,
      category: products.category,
      widthLabel: widths.label,
      lengthLabel: lengths.label,
      typeName: types.name,
    })
    .from(cartItems)
    .innerJoin(prices, eq(cartItems.priceId, prices.id))
    .innerJoin(productVariants, eq(prices.variantId, productVariants.id))
    .innerJoin(products, eq(productVariants.productId, products.id))
    .innerJoin(widths, eq(prices.widthId, widths.id))
    .innerJoin(lengths, eq(prices.lengthId, lengths.id))
    .innerJoin(types, eq(prices.typeId, types.id))
    .where(eq(cartItems.userId, userId));

    res.json(items);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ message: 'Failed to fetch cart' });
  }
};

export const addToCart = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const { priceId, quantity } = req.body;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    if (!priceId || !quantity) return res.status(400).json({ message: 'Missing priceId or quantity' });

    // Check if it already exists in the cart, if so, update quantity
    const existing = await db.select().from(cartItems).where(
      and(eq(cartItems.userId, userId), eq(cartItems.priceId, priceId))
    ).limit(1);

    if (existing.length > 0) {
      await db.update(cartItems)
        .set({ quantity: existing[0].quantity + quantity })
        .where(eq(cartItems.id, existing[0].id));
    } else {
      await db.insert(cartItems).values({
        userId,
        priceId,
        quantity,
      });
    }

    res.status(201).json({ message: 'Added to cart successfully' });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ message: 'Failed to add to cart' });
  }
};

export const updateCartItem = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const itemId = req.params.id;
    const { quantity } = req.body;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    if (quantity <= 0) {
      await db.delete(cartItems).where(and(eq(cartItems.id, itemId), eq(cartItems.userId, userId)));
    } else {
      await db.update(cartItems)
        .set({ quantity })
        .where(and(eq(cartItems.id, itemId), eq(cartItems.userId, userId)));
    }

    res.json({ message: 'Cart updated' });
  } catch (error) {
    console.error('Error updating cart item:', error);
    res.status(500).json({ message: 'Failed to update cart' });
  }
};

export const removeCartItem = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const itemId = req.params.id;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    await db.delete(cartItems).where(and(eq(cartItems.id, itemId), eq(cartItems.userId, userId)));
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    console.error('Error removing cart item:', error);
    res.status(500).json({ message: 'Failed to remove from cart' });
  }
};
