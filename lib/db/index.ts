import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";
import path from "path";

const dbPath = process.env.DATABASE_URL ?? "./budgetly.db";
const resolvedPath = path.isAbsolute(dbPath) ? dbPath : path.join(process.cwd(), dbPath);

const sqlite = new Database(resolvedPath);

sqlite.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    color TEXT NOT NULL DEFAULT '#6366f1',
    icon TEXT NOT NULL DEFAULT '💰',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS budgets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    month TEXT NOT NULL,
    amount REAL NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    amount REAL NOT NULL,
    date TEXT NOT NULL,
    memo TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const DEFAULT_CATEGORIES = [
  { name: "식비", color: "#ef4444", icon: "🍚" },
  { name: "교통", color: "#f97316", icon: "🚌" },
  { name: "주거", color: "#eab308", icon: "🏠" },
  { name: "쇼핑", color: "#84cc16", icon: "🛍️" },
  { name: "의료", color: "#06b6d4", icon: "💊" },
  { name: "여가", color: "#8b5cf6", icon: "🎮" },
  { name: "기타", color: "#6b7280", icon: "📦" },
];

const countRow = sqlite.prepare("SELECT COUNT(*) as count FROM categories").get() as { count: number };
if (countRow.count === 0) {
  const insert = sqlite.prepare("INSERT INTO categories (name, color, icon) VALUES (?, ?, ?)");
  for (const cat of DEFAULT_CATEGORIES) {
    insert.run(cat.name, cat.color, cat.icon);
  }
}

export const db = drizzle(sqlite, { schema });
