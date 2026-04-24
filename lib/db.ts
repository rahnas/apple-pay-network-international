import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'orders.db');

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    initSchema(db);
  }
  return db;
}

function initSchema(database: Database.Database): void {
  database.prepare(`
    CREATE TABLE IF NOT EXISTS orders (
      id              INTEGER PRIMARY KEY AUTOINCREMENT,
      order_reference TEXT UNIQUE NOT NULL,
      amount          INTEGER NOT NULL,
      currency        TEXT NOT NULL DEFAULT 'USD',
      status          TEXT NOT NULL DEFAULT 'PENDING',
      customer_name   TEXT,
      customer_email  TEXT,
      shipping_address TEXT,
      raw_response    TEXT,
      created_at      TEXT DEFAULT (datetime('now')),
      updated_at      TEXT DEFAULT (datetime('now'))
    )
  `).run();
}

export interface Order {
  id: number;
  order_reference: string;
  amount: number;
  currency: string;
  status: string;
  customer_name: string | null;
  customer_email: string | null;
  shipping_address: string | null;
  raw_response: string | null;
  created_at: string;
  updated_at: string;
}

export function insertOrder(data: {
  order_reference: string;
  amount: number;
  currency: string;
  raw_response?: string;
}): void {
  const database = getDb();
  database.prepare(`
    INSERT INTO orders (order_reference, amount, currency, status, raw_response)
    VALUES (@order_reference, @amount, @currency, 'PENDING', @raw_response)
  `).run({
    order_reference: data.order_reference,
    amount: data.amount,
    currency: data.currency,
    raw_response: data.raw_response ?? null,
  });
}

export function updateOrderStatus(data: {
  order_reference: string;
  status: string;
  customer_name?: string;
  customer_email?: string;
  shipping_address?: string;
  raw_response?: string;
}): void {
  const database = getDb();
  database.prepare(`
    UPDATE orders
    SET status = @status,
        customer_name = COALESCE(@customer_name, customer_name),
        customer_email = COALESCE(@customer_email, customer_email),
        shipping_address = COALESCE(@shipping_address, shipping_address),
        raw_response = COALESCE(@raw_response, raw_response),
        updated_at = datetime('now')
    WHERE order_reference = @order_reference
  `).run({
    order_reference: data.order_reference,
    status: data.status,
    customer_name: data.customer_name ?? null,
    customer_email: data.customer_email ?? null,
    shipping_address: data.shipping_address ?? null,
    raw_response: data.raw_response ?? null,
  });
}

export function getOrderByRef(order_reference: string): Order | null {
  const database = getDb();
  return (database.prepare('SELECT * FROM orders WHERE order_reference = ?').get(order_reference) as Order) ?? null;
}
