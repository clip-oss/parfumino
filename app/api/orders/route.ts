import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Generate order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

    // Create order object
    const order = {
      id: orderId,
      customerName: body.customerName,
      address: body.address,
      phone: body.phone,
      items: body.items,
      promotion: body.promotion,
      originalTotal: body.originalTotal,
      discount: body.discount,
      finalTotal: body.finalTotal,
      orderDate: new Date().toISOString(),
    };

    // Save to JSON file
    const ordersDir = path.join(process.cwd(), 'orders');

    // Create orders directory if it doesn't exist
    try {
      await fs.access(ordersDir);
    } catch {
      await fs.mkdir(ordersDir, { recursive: true });
    }

    // Save individual order file
    const orderFilePath = path.join(ordersDir, `${orderId}.json`);
    await fs.writeFile(orderFilePath, JSON.stringify(order, null, 2));

    // Also append to all orders log
    const allOrdersPath = path.join(ordersDir, 'all-orders.json');
    let allOrders = [];

    try {
      const existingData = await fs.readFile(allOrdersPath, 'utf-8');
      allOrders = JSON.parse(existingData);
    } catch {
      // File doesn't exist yet, start with empty array
    }

    allOrders.push(order);
    await fs.writeFile(allOrdersPath, JSON.stringify(allOrders, null, 2));

    // In a production environment, you would also send an email here
    // using nodemailer or a similar service

    return NextResponse.json(
      { success: true, orderId },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing order:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process order' },
      { status: 500 }
    );
  }
}
