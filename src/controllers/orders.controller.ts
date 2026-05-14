import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { orders, orderItems, cartItems, notifications, users, kyc, products, productVariants, widths, lengths, types, prices } from '../db/schema.js';
import { eq, desc, and, sql } from 'drizzle-orm';

export const placeOrder = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    // 1. Get cart items with prices
    const userCartItems = await db.select({
      id: cartItems.id,
      priceId: cartItems.priceId,
      quantity: cartItems.quantity,
      price: prices.price
    })
    .from(cartItems)
    .innerJoin(prices, eq(cartItems.priceId, prices.id))
    .where(eq(cartItems.userId, userId));
    
    if (userCartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const totalAmount = userCartItems.reduce((acc, item) => acc + (item.quantity * (item.price || 0)), 0);

    // 2. Create order
    const newOrder = await db.insert(orders).values({
      dealerId: userId,
      contributorId: userId,
      status: 'Pending',
      paymentStatus: 'Pending',
      totalAmount: totalAmount
    }).returning({ id: orders.id });

    const orderId = newOrder[0].id;

    // 3. Move items to order_items
    for (const item of userCartItems) {
      await db.insert(orderItems).values({
        orderId,
        priceId: item.priceId,
        quantity: item.quantity,
        unitPriceAtTime: item.price || 0
      });
    }

    // 4. Clear cart
    await db.delete(cartItems).where(eq(cartItems.userId, userId));

    // 5. Notify Admin (mocking admin ID or notifying all admins)
    const admins = await db.select().from(users).where(eq(users.role, 'ADMIN'));
    for (const admin of admins) {
      await db.insert(notifications).values({
        userId: admin.id,
        title: 'New Order Placed',
        message: `Order #${orderId} has been placed and is awaiting payment.`
      });
    }

    res.status(201).json({ message: 'Order placed successfully', orderId });
  } catch (error) {
    console.error('Error placing order:', error);
    res.status(500).json({ message: 'Failed to place order' });
  }
};

export const getOrders = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const role = req.user?.role;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    let query = db.select().from(orders).orderBy(desc(orders.orderDate));
    
    if (role !== 'ADMIN') {
      query = db.select().from(orders).where(eq(orders.dealerId, userId)).orderBy(desc(orders.orderDate));
    }

    const allOrders = await query;
    res.json(allOrders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

export const markOrderPaid = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const orderId = req.params.id;
    const { paymentReference } = req.body;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    await db.update(orders)
      .set({ paymentStatus: 'Paid (Waiting Approval)', paymentReference })
      .where(and(eq(orders.id, orderId), eq(orders.dealerId, userId)));

    // Notify admins
    const admins = await db.select().from(users).where(eq(users.role, 'ADMIN'));
    for (const admin of admins) {
      await db.insert(notifications).values({
        userId: admin.id,
        title: 'Payment Submitted',
        message: `Dealer marked payment as done for Order #${orderId}. Ref: ${paymentReference}`
      });
    }

    res.json({ message: 'Payment marked as done' });
  } catch (error) {
    console.error('Error marking payment:', error);
    res.status(500).json({ message: 'Failed to update payment status' });
  }
};

export const updatePaymentStatus = async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;
    const { paymentStatus } = req.body; // Approved, Rejected

    const orderRes = await db.update(orders)
      .set({ paymentStatus, status: paymentStatus === 'Approved' ? 'Processing' : 'Pending' })
      .where(eq(orders.id, orderId))
      .returning({ dealerId: orders.dealerId });

    if (orderRes.length > 0) {
      await db.insert(notifications).values({
        userId: orderRes[0].dealerId,
        title: 'Payment Update',
        message: `Your payment for Order #${orderId} was ${paymentStatus.toLowerCase()}.`
      });
    }

    res.json({ message: 'Payment status updated' });
  } catch (error) {
    console.error('Error updating payment status:', error);
    res.status(500).json({ message: 'Failed to update payment status' });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;
    const { status } = req.body; // Dispatched, Delivered, Cancelled

    const orderRes = await db.update(orders)
      .set({ status })
      .where(eq(orders.id, orderId))
      .returning({ dealerId: orders.dealerId });

    if (orderRes.length > 0) {
      await db.insert(notifications).values({
        userId: orderRes[0].dealerId,
        title: 'Order Status Update',
        message: `Your Order #${orderId} is now ${status}.`
      });
    }

    res.json({ message: 'Order status updated' });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ message: 'Failed to update order status' });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;
    const userId = req.user?.userId;
    const role = req.user?.role;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const order = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);

    if (order.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Dealers can only see their own orders
    if (role !== 'ADMIN' && order[0].dealerId !== userId) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const items = await db.select({
      id: orderItems.id,
      quantity: orderItems.quantity,
      unitPriceAtTime: orderItems.unitPriceAtTime,
      currentPrice: prices.price, // fallback for old orders with unitPriceAtTime=0
      productName: products.name,
      variantName: productVariants.name,
      width: widths.label,
      length: lengths.label,
      type: types.name,
    })
    .from(orderItems)
    .innerJoin(prices, eq(orderItems.priceId, prices.id))
    .innerJoin(productVariants, eq(prices.variantId, productVariants.id))
    .innerJoin(products, eq(productVariants.productId, products.id))
    .innerJoin(widths, eq(prices.widthId, widths.id))
    .innerJoin(lengths, eq(prices.lengthId, lengths.id))
    .innerJoin(types, eq(prices.typeId, types.id))
    .where(eq(orderItems.orderId, orderId));

    // Resolve effective unit price: use stored snapshot, fall back to current price
    const resolvedItems = items.map(item => ({
      ...item,
      unitPrice: item.unitPriceAtTime > 0 ? item.unitPriceAtTime : (item.currentPrice ?? 0),
    }));

    res.json({ ...order[0], items: resolvedItems });
  } catch (error) {
    console.error('Error fetching order details:', error);
    res.status(500).json({ message: 'Failed to fetch order details' });
  }
};

export const getHotSellingProducts = async (req: Request, res: Response) => {
  try {
    const rawData = await db.select({
      productName: sql<string>`${products.name} || ' - ' || ${productVariants.name}`,
      dealerName: users.name,
      state: sql<string>`COALESCE(${kyc.address}, 'Unknown')`,
      sales: sql<number>`SUM(${orderItems.quantity})::int`,
      revenue: sql<number>`SUM(${orderItems.quantity} * ${orderItems.unitPriceAtTime})::int`
    })
    .from(orderItems)
    .innerJoin(orders, eq(orderItems.orderId, orders.id))
    .innerJoin(prices, eq(orderItems.priceId, prices.id))
    .innerJoin(productVariants, eq(prices.variantId, productVariants.id))
    .innerJoin(products, eq(productVariants.productId, products.id))
    .innerJoin(users, eq(orders.dealerId, users.id))
    .leftJoin(kyc, eq(users.id, kyc.userId))
    .groupBy(
      products.name,
      productVariants.name,
      users.name,
      kyc.address
    )
    .orderBy(desc(sql`SUM(${orderItems.quantity} * ${orderItems.unitPriceAtTime})`))
    .limit(50);

    const formatRevenue = (amount: number) => {
      if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
      if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
      return `₹${amount}`;
    };

    const stateMap = new Map();
    rawData.forEach(d => {
      const key = `${d.productName}-${d.state}`;
      if (stateMap.has(key)) {
        const existing = stateMap.get(key);
        existing.sales += d.sales;
        existing.rawRevenue += d.revenue;
      } else {
        stateMap.set(key, {
          name: d.productName,
          state: d.state,
          sales: d.sales,
          rawRevenue: d.revenue,
          trend: 0
        });
      }
    });

    const finalStateProducts = Array.from(stateMap.values()).map(d => ({
      name: d.name,
      state: d.state,
      sales: d.sales,
      trend: d.trend,
      revenue: formatRevenue(d.rawRevenue)
    })).sort((a, b) => b.rawRevenue - a.rawRevenue);

    const dealerProducts = rawData.map(d => ({
      name: d.productName,
      sales: d.sales,
      revenue: formatRevenue(d.revenue),
      rawRevenue: d.revenue,
      trend: 0,
      dealer: d.dealerName
    })).sort((a, b) => b.rawRevenue - a.rawRevenue);

    res.json({
      stateProducts: finalStateProducts,
      dealerProducts: dealerProducts
    });
  } catch (error) {
    console.error('Error fetching hot selling products:', error);
    res.status(500).json({ message: 'Failed to fetch hot selling products' });
  }
};
