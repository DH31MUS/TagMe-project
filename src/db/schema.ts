import { pgTable, text, varchar, timestamp, boolean, uuid } from "drizzle-orm/pg-core";

export const admins = pgTable("admins", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  fullName: text("full_name").notNull(),
  password: text("password").notNull(), // Hashed password
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const cards = pgTable("cards", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  phone: varchar("phone", { length: 20 }),
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  linkedIn: text("linkedin_url"),
  active: boolean("active").default(true).notNull(),
  name: text("name").notNull(),
  company: text("company"),
  position: text("position"),
  email: text("email").notNull(),
  qrData: text("qr_data"), // Almacenaremos la data o la URL del QR
  accessPin: text("access_pin").notNull(), // PIN de 4 dígitos
  profileImage: text("profile_image"), // URL de la imagen
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const accessLogs = pgTable("access_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  cardId: uuid("card_id").references(() => cards.id, { onDelete: "cascade" }).notNull(),
  scannedAt: timestamp("scanned_at").defaultNow().notNull(),
  deviceInfo: text("device_info"),
  verified: boolean("verified").default(false).notNull(),
});
