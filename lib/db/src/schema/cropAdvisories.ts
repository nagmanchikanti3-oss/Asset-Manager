import { pgTable, serial, integer, decimal, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const cropAdvisoriesTable = pgTable("crop_advisories", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  nitrogen: integer("n_value").notNull(),
  phosphorus: integer("p_value").notNull(),
  potassium: integer("k_value").notNull(),
  phLevel: decimal("ph_level", { precision: 4, scale: 2 }).notNull(),
  rainfall: integer("rainfall").notNull(),
  temperature: decimal("temperature", { precision: 5, scale: 2 }).notNull(),
  region: varchar("region", { length: 255 }).notNull(),
  season: varchar("season", { length: 50 }),
  soilType: varchar("soil_type", { length: 100 }),
  aiRecommendation: jsonb("ai_recommendation").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertCropAdvisorySchema = createInsertSchema(cropAdvisoriesTable).omit({
  id: true,
  createdAt: true,
});

export type InsertCropAdvisory = z.infer<typeof insertCropAdvisorySchema>;
export type CropAdvisory = typeof cropAdvisoriesTable.$inferSelect;
