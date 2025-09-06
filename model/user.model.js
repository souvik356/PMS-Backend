import { integer, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

const userTable = pgTable("users",{
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name",{length:255}).notNull(),
    email: varchar("email",{length:255}).notNull().unique(),
    password: varchar("password",{length:255}).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull()
})

export default userTable