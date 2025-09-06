import { integer, pgTable, text, varchar,uuid, timestamp } from "drizzle-orm/pg-core";
import userTable from "./user.model.js";

const projectTable = pgTable("projects",{
    id: uuid("id").defaultRandom().primaryKey(),
    title: varchar("title",{length:255}),
    description: text("description"),
    userId: uuid().references(()=> userTable.id).notNull(),
    createdAt : timestamp("created_at").defaultNow().notNull()
})

export default projectTable