import { drizzle } from 'drizzle-orm/netlify-db';
import * as schema from './schema.mjs';

let db;

export function getDb() {
  if (!db) db = drizzle({ schema });
  return db;
}
