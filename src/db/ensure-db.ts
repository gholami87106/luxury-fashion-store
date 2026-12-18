import { db } from "@/db";
import { products } from "@/db/schema";
import { INITIAL_SAMPLE_PRODUCTS } from "@/lib/sample-data";
import { sql } from "drizzle-orm";

let initializedPromise: Promise<void> | null = null;

async function runInitialization(): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS app_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL,
      gender TEXT NOT NULL DEFAULT 'unisex',
      price INTEGER NOT NULL,
      original_price INTEGER,
      discount_percent INTEGER NOT NULL DEFAULT 0,
      image TEXT NOT NULL,
      gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
      description TEXT NOT NULL,
      sizes JSONB NOT NULL DEFAULT '["S","M","L","XL"]'::jsonb,
      colors JSONB NOT NULL DEFAULT '[]'::jsonb,
      material TEXT NOT NULL DEFAULT 'الیاف طبیعی پرمیوم',
      is_bestseller BOOLEAN NOT NULL DEFAULT false,
      in_stock BOOLEAN NOT NULL DEFAULT true,
      rating TEXT NOT NULL DEFAULT '۴.۹',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name TEXT NOT NULL,
      identifier TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'customer',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      tracking_code TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT DEFAULT '',
      city TEXT NOT NULL,
      address TEXT NOT NULL,
      postal_code TEXT NOT NULL,
      notes TEXT DEFAULT '',
      items JSONB NOT NULL,
      total_amount INTEGER NOT NULL,
      discount_saved INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'ثبت شده • در حال آماده‌سازی VIP',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id SERIAL PRIMARY KEY,
      full_name TEXT NOT NULL,
      contact_info TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  const metaResult = await db.execute(
    sql`SELECT value FROM app_meta WHERE key = 'seeded_v1' LIMIT 1`
  );

  if (metaResult.rows.length === 0) {
    const existing = await db.select({ id: products.id }).from(products).limit(1);
    if (existing.length === 0) {
      await db.insert(products).values(INITIAL_SAMPLE_PRODUCTS);
    }
    await db.execute(
      sql`INSERT INTO app_meta (key, value) VALUES ('seeded_v1', 'true') ON CONFLICT (key) DO NOTHING`
    );
  }
}

export async function ensureDbReady(): Promise<void> {
  if (!initializedPromise) {
    initializedPromise = runInitialization().catch((err) => {
      initializedPromise = null;
      throw err;
    });
  }
  return initializedPromise;
}
