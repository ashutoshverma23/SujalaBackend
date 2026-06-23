// Allow dealer to edit their order if status is Pending
export const editOrder = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const orderId = req.params.id;
    const { items } = req.body; // [{id, priceId, quantity}]
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    // Fetch order and check status/ownership
    const order = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
    if (!order.length) return res.status(404).json({ message: 'Order not found' });
    if (order[0].dealerId !== userId) return res.status(403).json({ message: 'Forbidden' });
    if (order[0].status !== 'Pending') return res.status(400).json({ message: 'Order cannot be edited' });

    // Remove all old order items for this order
    await db.delete(orderItems).where(eq(orderItems.orderId, orderId));

    // Insert new order items
    let totalAmount = 0;
    for (const item of items) {
      if (!item.priceId) {
        return res.status(400).json({ message: 'Missing priceId for item' });
      }
      
      const priceRow = await db.select().from(prices).where(eq(prices.id, item.priceId)).limit(1);
      const unitPrice = priceRow[0]?.price || 0;
      totalAmount += item.quantity * unitPrice;
      await db.insert(orderItems).values({
        orderId,
        priceId: item.priceId,
        quantity: item.quantity,
        unitPriceAtTime: unitPrice
      });
    }

    // Update order total
    await db.update(orders).set({ totalAmount }).where(eq(orders.id, orderId));

    res.json({ message: 'Order updated successfully' });
  } catch (error) {
    console.error('Error editing order:', error);
    res.status(500).json({ message: 'Failed to edit order' });
  }
};

// Cancel a pending order and restore its items to the dealer's shopping cart
export const restoreOrderToCart = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const orderId = req.params.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    // Fetch order and check status/ownership
    const order = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
    if (!order.length) return res.status(404).json({ message: 'Order not found' });
    if (order[0].dealerId !== userId) return res.status(403).json({ message: 'Forbidden' });
    if (order[0].status !== 'Pending') {
      return res.status(400).json({ message: 'Only pending orders can be restored to cart' });
    }

    // Retrieve order items
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));

    // Run database transaction to restore items to cart and delete the order
    await db.transaction(async (tx) => {
      // 1. Delete existing cart items for the user
      await tx.delete(cartItems).where(eq(cartItems.userId, userId));

      // 2. Insert order items back into the cart
      for (const item of items) {
        await tx.insert(cartItems).values({
          userId,
          priceId: item.priceId,
          quantity: item.quantity
        });
      }

      // 3. Delete order items
      await tx.delete(orderItems).where(eq(orderItems.orderId, orderId));

      // 4. Delete the order itself
      await tx.delete(orders).where(eq(orders.id, orderId));
    });

    res.json({ message: 'Order cancelled and items restored to shopping cart successfully' });
  } catch (error) {
    console.error('Error restoring order to cart:', error);
    res.status(500).json({ message: 'Failed to restore order to cart' });
  }
};

export const adminEditOrder = async (req: Request, res: Response) => {
  try {
    const role = req.user?.role;
    const orderId = req.params.id;
    const { 
      items, 
      subtotalAmount, 
      discountAmount, 
      taxAmount, 
      totalAmount, 
      appliedDiscounts 
    } = req.body;

    if (role !== 'ADMIN') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    if (!orderId) {
      return res.status(400).json({ message: 'Order ID is required' });
    }

    // Fetch order and check status
    const order = await db.select().from(orders).where(eq(orders.id, orderId as string)).limit(1);
    const targetOrder = order[0];
    if (!targetOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    if (targetOrder.status !== 'Pending') {
      return res.status(400).json({ message: 'Order cannot be edited as it is already being processed' });
    }

    // Run transaction
    await db.transaction(async (tx) => {
      // 1. Remove old order items
      await tx.delete(orderItems).where(eq(orderItems.orderId, orderId as string));

      // 2. Insert new order items
      for (const item of items) {
        // Fetch price row to snapshot unit price at this time
        const priceRow = await tx.select().from(prices).where(eq(prices.id, item.priceId)).limit(1);
        const priceRecord = priceRow[0];
        const unitPrice = priceRecord ? priceRecord.price : 0;

        await tx.insert(orderItems).values({
          orderId: orderId as string,
          priceId: item.priceId,
          quantity: item.quantity,
          unitPriceAtTime: unitPrice
        });
      }

      // 3. Update order summary totals
      await tx.update(orders)
        .set({
          subtotalAmount,
          discountAmount,
          taxAmount,
          totalAmount,
          appliedDiscounts
        })
        .where(eq(orders.id, orderId as string));
    });

    res.json({ message: 'Order updated successfully by admin' });
  } catch (error) {
    console.error('Error updating order by admin:', error);
    res.status(500).json({ message: 'Failed to update order' });
  }
};

import type { Request, Response } from 'express';
import { db } from '../db/connection.js';
import { orders, orderItems, cartItems, notifications, users, kyc, products, productVariants, widths, lengths, types, prices } from '../db/schema.js';
import { eq, desc, and, sql } from 'drizzle-orm';

export const placeOrder = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const { 
      appliedDiscounts = [], 
      subtotalAmount = 0, 
      discountAmount = 0, 
      taxAmount = 0,
      totalAmount: reqTotalAmount 
    } = req.body;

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

    const baseTotal = userCartItems.reduce((acc, item) => acc + (item.quantity * (item.price || 0)), 0);
    const finalTotalAmount = reqTotalAmount || baseTotal;

    // 2. Create order
    const newOrder = await db.insert(orders).values({
      dealerId: userId,
      contributorId: userId,
      status: 'Pending',
      paymentStatus: 'Pending',
      subtotalAmount,
      discountAmount,
      taxAmount,
      totalAmount: finalTotalAmount,
      appliedDiscounts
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
        message: `Order #ORD-${orderId.slice(0, 8).toUpperCase()} has been placed and is awaiting payment.`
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
        message: `Dealer marked payment as done for Order #ORD-${orderId.slice(0, 8).toUpperCase()}. Ref: ${paymentReference}`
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
        message: `Your payment for Order #ORD-${orderId.slice(0, 8).toUpperCase()} was ${paymentStatus.toLowerCase()}.`
      });
    }

    res.json({ message: 'Payment status updated' });
  } catch (error) {
    console.error('Error updating payment status:', error);
    res.status(500).json({ message: 'Failed to update payment status' });
  }
};

export const updatePaymentTerms = async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;
    const { paymentTerms } = req.body;

    await db.update(orders)
      .set({ paymentTerms })
      .where(eq(orders.id, orderId));

    res.json({ message: 'Payment terms updated successfully' });
  } catch (error) {
    console.error('Error updating payment terms:', error);
    res.status(500).json({ message: 'Failed to update payment terms' });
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
        message: `Your Order #ORD-${orderId.slice(0, 8).toUpperCase()} is now ${status}.`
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
      priceId: orderItems.priceId,
      quantity: orderItems.quantity,
      unitPriceAtTime: orderItems.unitPriceAtTime,
      currentPrice: prices.price, // fallback for old orders with unitPriceAtTime=0
      productName: products.name,
      category: products.category,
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

    // Fetch Dealer's KYC for invoice generation
    const dealerKycRes = await db.select().from(kyc).where(eq(kyc.userId, order[0].dealerId)).limit(1);
    const dealerKyc = dealerKycRes.length > 0 ? dealerKycRes[0] : null;

    res.json({
      ...order[0],
      items: resolvedItems,
      dealerKyc
    });
  } catch (error) {
    console.error('Error fetching order details:', error);
    res.status(500).json({ message: 'Failed to fetch order details' });
  }
};

export const getHotSellingProducts = async (req: Request, res: Response) => {
  try {
    // Get current and previous month boundaries
    const now = new Date();
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);

    // Query for current month
    const currentData = await db.select({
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
      .where(sql`orders.order_date >= ${startOfThisMonth.toISOString()}`)
      .groupBy(
        products.name,
        productVariants.name,
        users.name,
        kyc.address
      )
      .orderBy(desc(sql`SUM(${orderItems.quantity} * ${orderItems.unitPriceAtTime})`))
      .limit(50);

    // Query for previous month
    const previousData = await db.select({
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
      .where(sql`orders.order_date >= ${startOfLastMonth.toISOString()} AND orders.order_date < ${startOfThisMonth.toISOString()}`)
      .groupBy(
        products.name,
        productVariants.name,
        users.name,
        kyc.address
      );

    const formatRevenue = (amount: number) => {
      if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
      if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
      return `₹${amount}`;
    };

    // Build lookup for previous period
    const prevStateMap = new Map();
    previousData.forEach(d => {
      const key = `${d.productName}-${d.state}`;
      prevStateMap.set(key, d.sales);
    });
    const prevDealerMap = new Map();
    previousData.forEach(d => {
      const key = `${d.productName}-${d.dealerName}`;
      prevDealerMap.set(key, d.sales);
    });

    // State-wise
    const stateMap = new Map();
    currentData.forEach(d => {
      const key = `${d.productName}-${d.state}`;
      const prevSales = prevStateMap.get(key) || 0;
      const trend = ((d.sales - prevSales) / Math.max(prevSales, 1)) * 100;
      stateMap.set(key, {
        name: d.productName,
        state: d.state,
        sales: d.sales,
        rawRevenue: d.revenue,
        trend: Math.round(trend)
      });
    });
    const finalStateProducts = Array.from(stateMap.values()).map(d => ({
      name: d.name,
      state: d.state,
      sales: d.sales,
      trend: d.trend,
      revenue: formatRevenue(d.rawRevenue)
    })).sort((a, b) => b.rawRevenue - a.rawRevenue);

    // Dealer-wise
    const dealerMap = new Map();
    currentData.forEach(d => {
      const key = `${d.productName}-${d.dealerName}`;
      const prevSales = prevDealerMap.get(key) || 0;
      const trend = ((d.sales - prevSales) / Math.max(prevSales, 1)) * 100;
      dealerMap.set(key, {
        name: d.productName,
        sales: d.sales,
        revenue: formatRevenue(d.revenue),
        rawRevenue: d.revenue,
        trend: Math.round(trend),
        dealer: d.dealerName
      });
    });
    const dealerProducts = Array.from(dealerMap.values()).sort((a, b) => b.rawRevenue - a.rawRevenue);

    res.json({
      stateProducts: finalStateProducts,
      dealerProducts: dealerProducts
    });
  } catch (error) {
    console.error('Error fetching hot selling products:', error);
    res.status(500).json({ message: 'Failed to fetch hot selling products' });
  }
};
