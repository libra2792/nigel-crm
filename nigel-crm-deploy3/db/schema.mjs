import { jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const crmStore = pgTable('crm_store', {
  key: text().primaryKey(),
  data: jsonb().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
