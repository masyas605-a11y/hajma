import { pgTable, text, jsonb, timestamp } from "drizzle-orm/pg-core";

export const appState = pgTable("app_state", {
  key: text().primaryKey(),
  value: jsonb().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
