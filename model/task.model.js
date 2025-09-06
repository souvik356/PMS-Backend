import {
  date,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import projectTable from "./project.model.js";

const taskTable = pgTable("tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  projectId: uuid()
    .references(() => projectTable.id)
    .notNull(),
  status: varchar("status", { length: 255 }).default("to-do").notNull(),
  priority: varchar("priority", { length: 255 }).notNull(),
  dueDate: date("due_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export default taskTable;
