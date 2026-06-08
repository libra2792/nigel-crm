import { drizzle } from "drizzle-orm/netlify-db";
import * as schema from "./schema.js";

let db: ReturnType<typeof drizzle>;

export function getDb() {
  if (!db) db = drizzle({ schema });
  return db;
}
