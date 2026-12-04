import { sql } from "drizzle-orm";
import { snakeCase, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

const { table: pgTable } = snakeCase;

export const users = pgTable("users", {
	userId: uuid().primaryKey().default(sql`uuidv7()`),
	userName: varchar({ length: 100 }).notNull(),
	userEmail: varchar({ length: 255 }).notNull().unique(),
	userPasswordHash: text().notNull(),
	userAvatarUrl: text(),
	userCreatedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
