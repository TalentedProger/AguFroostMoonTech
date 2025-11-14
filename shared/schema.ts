import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Newsletter subscriptions
export const newsletters = pgTable("newsletters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  subscribedAt: timestamp("subscribed_at").notNull().defaultNow(),
});

export const insertNewsletterSchema = createInsertSchema(newsletters).pick({
  email: true,
}).extend({
  email: z.string().email("Неверный формат email"),
});

export type InsertNewsletter = z.infer<typeof insertNewsletterSchema>;
export type Newsletter = typeof newsletters.$inferSelect;

// Project data types (для фронтенда)
export type ProjectType = "obrazz" | "adygyes";

export interface ProjectFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProjectData {
  id: ProjectType;
  name: string;
  tagline: string;
  description: string;
  features: ProjectFeature[];
  techStack: string[];
  screenshots: string[];
  telegramLink: string;
}

export interface TeamRole {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface AdygyesPlace {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  lat: number;
  lng: number;
  category: "nature" | "culture" | "adventure";
}

export interface ObbrazzDemoItem {
  id: string;
  category: "tops" | "bottoms" | "shoes" | "accessories";
  image: string;
  name: string;
}
