import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(ORDERS_FILE)) {
  fs.writeFileSync(ORDERS_FILE, JSON.stringify({}, null, 2), 'utf8');
}

/**
 * Atomic JSON File-Backed Persistent Store with in-memory cache and idempotency index.
 */
class DataStore {
  constructor() {
    this.cache = new Map();
    this.idempotencyIndex = new Map();
    this.loadFromDisk();
  }

  loadFromDisk() {
    try {
      if (fs.existsSync(ORDERS_FILE)) {
        const raw = fs.readFileSync(ORDERS_FILE, 'utf8');
        const data = JSON.parse(raw || '{}');
        this.cache.clear();
        this.idempotencyIndex.clear();
        for (const [key, val] of Object.entries(data)) {
          this.cache.set(key, val);
          if (val?.idempotencyKey) {
            this.idempotencyIndex.set(val.idempotencyKey, key);
          }
        }
      }
    } catch (err) {
      console.error('[DataStore] Error loading orders from disk:', err);
    }
  }

  saveToDisk() {
    try {
      const obj = {};
      const entries = Array.from(this.cache.entries()).sort((a, b) => {
        const timeA = new Date(a[1]?.createdAt || 0).getTime();
        const timeB = new Date(b[1]?.createdAt || 0).getTime();
        return timeB - timeA;
      });
      for (const [key, val] of entries) {
        obj[key] = val;
      }
      const tempFile = `${ORDERS_FILE}.tmp.${process.pid}`;
      fs.writeFileSync(tempFile, JSON.stringify(obj, null, 2), 'utf8');
      fs.renameSync(tempFile, ORDERS_FILE);
    } catch (err) {
      console.error('[DataStore] Error persisting orders to disk:', err);
    }
  }

  createOrder(order) {
    this.cache.set(order.id, order);
    if (order.idempotencyKey) {
      this.idempotencyIndex.set(order.idempotencyKey, order.id);
    }
    this.saveToDisk();
    return order;
  }

  getOrder(id) {
    return this.cache.get(id) || null;
  }

  getOrderByIdempotencyKey(idempotencyKey) {
    if (!idempotencyKey) return null;
    const orderId = this.idempotencyIndex.get(idempotencyKey);
    return orderId ? this.cache.get(orderId) || null : null;
  }

  updateOrder(id, updates) {
    const existing = this.cache.get(id);
    if (!existing) return null;
    const updated = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.cache.set(id, updated);
    this.saveToDisk();
    return updated;
  }
}

export const dataStore = new DataStore();
