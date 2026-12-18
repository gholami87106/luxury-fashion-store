import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface OrderItemRecord {
  productId: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
}

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  subtitle: text("subtitle").notNull().default(""),
  category: text("category").notNull(), // hoodies | coats | tshirts | pants | accessories
  gender: text("gender").notNull().default("unisex"), // women | men | unisex
  price: integer("price").notNull(),
  originalPrice: integer("original_price"),
  discountPercent: integer("discount_percent").notNull().default(0),
  image: text("image").notNull(),
  gallery: jsonb("gallery").$type<string[]>().notNull().default([]),
  description: text("description").notNull(),
  sizes: jsonb("sizes").$type<string[]>().notNull().default(["S", "M", "L", "XL"]),
  colors: jsonb("colors").$type<ProductColor[]>().notNull().default([]),
  material: text("material").notNull().default("الیاف طبیعی پرمیوم"),
  isBestseller: boolean("is_bestseller").notNull().default(false),
  inStock: boolean("in_stock").notNull().default(true),
  rating: text("rating").notNull().default("۴.۹"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  identifier: text("identifier").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("customer"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  trackingCode: text("tracking_code").notNull().unique(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").default(""),
  city: text("city").notNull(),
  address: text("address").notNull(),
  postalCode: text("postal_code").notNull(),
  notes: text("notes").default(""),
  items: jsonb("items").$type<OrderItemRecord[]>().notNull(),
  totalAmount: integer("total_amount").notNull(),
  discountSaved: integer("discount_saved").notNull().default(0),
  status: text("status").notNull().default("ثبت شده • در حال آماده‌سازی VIP"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const appMeta = pgTable("app_meta", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  contactInfo: text("contact_info").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type User = typeof users.$inferSelect;
