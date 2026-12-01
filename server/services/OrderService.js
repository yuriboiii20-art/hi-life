import crypto from 'crypto';
import { resolveServerProduct } from '../data/productsCatalog.js';
import { dataStore } from '../models/dataStore.js';

function normalizeIndianPhone(rawPhone) {
  let digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits;
}

export class OrderService {
  /**
   * Validates, deduplicates (via idempotencyKey), and persists an order
   * using authoritative server-side pricing.
   */
  static createValidatedOrder({
    items,
    customerDetails,
    guestSessionId,
    idempotencyKey,
    checkoutMode = 'qr',
    upiRef = '',
    notes = ''
  }) {
    const cleanIdempotencyKey = idempotencyKey
      ? String(idempotencyKey).trim().slice(0, 128)
      : null;

    if (cleanIdempotencyKey) {
      const existing = dataStore.getOrderByIdempotencyKey(cleanIdempotencyKey);
      if (existing) {
        return { order: existing, isDuplicate: true };
      }
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      throw new Error('Order items list is empty or invalid.');
    }
    if (items.length > 20) {
      throw new Error('Maximum 20 distinct items allowed per order.');
    }

    if (!customerDetails || typeof customerDetails !== 'object') {
      throw new Error('Customer details are required.');
    }

    const customerName = String(customerDetails.customerName || '').trim();
    if (customerName.length < 2 || customerName.length > 80) {
      throw new Error('Customer name must be between 2 and 80 characters.');
    }

    const cleanPhone = normalizeIndianPhone(customerDetails.phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      throw new Error('Please enter a valid 10-digit Indian mobile number.');
    }

    const city = String(customerDetails.city || '').trim();
    const address = String(customerDetails.address || '').trim();
    const cleanPincode = customerDetails.pincode
      ? String(customerDetails.pincode).replace(/\D/g, '')
      : '';

    if (checkoutMode === 'whatsapp') {
      if (city.length < 2 || city.length > 80) {
        throw new Error('Delivery city is required (2–80 characters).');
      }
      if (address.length < 5 || address.length > 250) {
        throw new Error('Delivery address is required (5–250 characters).');
      }
    } else {
      if (city.length > 80 || address.length > 250) {
        throw new Error('City or address exceeds maximum allowed length.');
      }
    }

    if (cleanPincode && !/^\d{6}$/.test(cleanPincode)) {
      throw new Error('Pincode must be a valid 6-digit number.');
    }

    const email = customerDetails.email ? String(customerDetails.email).trim() : '';
    if (email && (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      throw new Error('Please enter a valid email address.');
    }

    const cleanUpiRef = String(upiRef || '').trim().slice(0, 60);
    const cleanNotes = String(notes || '').trim().slice(0, 300);

    let calculatedSubtotal = 0;
    const validatedItems = [];

    for (const item of items) {
      if (!item || typeof item !== 'object') {
        throw new Error('Invalid item entry in order.');
      }

      const rawQty = Number(item.quantity);
      if (!Number.isInteger(rawQty) || rawQty < 1 || rawQty > 50) {
        throw new Error('Item quantity must be a whole number between 1 and 50.');
      }

      const resolved = resolveServerProduct(item);
      if (!resolved) {
        throw new Error(
          `Product "${item.coverId || item.id || 'unknown'}" was not found in the official catalog.`
        );
      }

      const lineTotal = resolved.unitPrice * rawQty;
      calculatedSubtotal += lineTotal;

      validatedItems.push({
        id: resolved.id,
        name: resolved.name,
        brand: resolved.brand,
        model: resolved.model,
        size: resolved.size,
        bodyType: resolved.bodyType,
        unitPrice: resolved.unitPrice,
        quantity: rawQty,
        lineTotal,
        leadTime: resolved.leadTime
      });
    }

    const deliveryCharge = 0;
    const totalAmount = calculatedSubtotal + deliveryCharge;
    const taxAmount = Math.round(totalAmount - totalAmount / 1.18);

    const orderId = `HL-${Date.now().toString().slice(-6)}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const accessToken = crypto.randomBytes(16).toString('hex');

    const newOrder = {
      id: orderId,
      idempotencyKey: cleanIdempotencyKey,
      guestSessionId: guestSessionId || `guest_${crypto.randomBytes(8).toString('hex')}`,
      accessToken,
      items: validatedItems,
      subtotal: calculatedSubtotal,
      tax: taxAmount,
      deliveryCharge,
      totalAmount,
      currency: 'INR',
      customerDetails: {
        customerName,
        phone: cleanPhone,
        email,
        address,
        pincode: cleanPincode,
        city
      },
      checkoutMode: checkoutMode === 'whatsapp' ? 'whatsapp' : 'qr',
      upiRef: cleanUpiRef,
      notes: cleanNotes,
      paymentStatus:
        checkoutMode === 'whatsapp'
          ? 'pending_whatsapp_confirmation'
          : 'pending_qr_verification',
      orderStatus: 'pending_confirmation',
      createdAt: new Date().toISOString(),
      history: [
        {
          status: 'order_created',
          timestamp: new Date().toISOString(),
          note:
            checkoutMode === 'whatsapp'
              ? 'Order logged prior to WhatsApp redirection.'
              : 'Order logged with Shop QR payment pending verification.'
        }
      ]
    };

    const saved = dataStore.createOrder(newOrder);
    return { order: saved, isDuplicate: false };
  }

  static getOrderById(orderId, accessToken, guestSessionId) {
    const order = dataStore.getOrder(orderId);
    if (!order) return null;

    const hasValidToken = Boolean(accessToken && order.accessToken === accessToken);
    const hasValidSession = Boolean(
      !accessToken && guestSessionId && order.guestSessionId === guestSessionId
    );

    if (!hasValidToken && !hasValidSession) {
      return { unauthorized: true };
    }

    return order;
  }
}
