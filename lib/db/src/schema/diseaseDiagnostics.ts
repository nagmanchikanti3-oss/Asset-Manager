import { pgTable, serial, integer, varchar, text, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const diseaseDiagnosticsTable = pgTable("disease_diagnostics", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  cropName: varchar("crop_name", { length: 255 }).notNull(),
  symptoms: text("symptoms").notNull(),
  growthStage: varchar("growth_stage", { length: 100 }),
  region: varchar("region", { length: 255 }),
  aiDiagnosis: jsonb("ai_diagnosis").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertDiseaseDiagnosticSchema = createInsertSchema(diseaseDiagnosticsTable).omit({
  id: true,
  createdAt: true,
});

export type InsertDiseaseDiagnostic = z.infer<typeof insertDiseaseDiagnosticSchema>;
export type DiseaseDiagnostic = typeof diseaseDiagnosticsTable.$inferSelect;
