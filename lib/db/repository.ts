import { eq, and, sql } from "drizzle-orm";
import { db } from "./index";
import { categories, budgets, expenses } from "./schema";

export const categoryRepository = {
  findAll() {
    return db.select().from(categories).all();
  },
};

export const budgetRepository = {
  findByMonth(month: string) {
    return db.select().from(budgets).where(eq(budgets.month, month)).all();
  },

  upsert(categoryId: number, month: string, amount: number) {
    const existing = db
      .select()
      .from(budgets)
      .where(and(eq(budgets.categoryId, categoryId), eq(budgets.month, month)))
      .get();

    if (existing) {
      return db
        .update(budgets)
        .set({ amount })
        .where(eq(budgets.id, existing.id))
        .returning()
        .get();
    }

    return db
      .insert(budgets)
      .values({ categoryId, month, amount })
      .returning()
      .get();
  },
};

export const expenseRepository = {
  findByMonth(month: string) {
    const startDate = `${month}-01`;
    const [year, m] = month.split("-").map(Number);
    const endMonth = m === 12 ? `${year + 1}-01-01` : `${year}-${String(m + 1).padStart(2, "0")}-01`;

    return db
      .select({
        id: expenses.id,
        categoryId: expenses.categoryId,
        amount: expenses.amount,
        date: expenses.date,
        memo: expenses.memo,
        createdAt: expenses.createdAt,
        updatedAt: expenses.updatedAt,
        categoryName: categories.name,
        categoryColor: categories.color,
        categoryIcon: categories.icon,
      })
      .from(expenses)
      .leftJoin(categories, eq(expenses.categoryId, categories.id))
      .where(
        and(
          sql`${expenses.date} >= ${startDate}`,
          sql`${expenses.date} < ${endMonth}`
        )
      )
      .orderBy(sql`${expenses.date} DESC`)
      .all();
  },

  findAll() {
    return db
      .select({
        id: expenses.id,
        categoryId: expenses.categoryId,
        amount: expenses.amount,
        date: expenses.date,
        memo: expenses.memo,
        createdAt: expenses.createdAt,
        updatedAt: expenses.updatedAt,
        categoryName: categories.name,
        categoryColor: categories.color,
        categoryIcon: categories.icon,
      })
      .from(expenses)
      .leftJoin(categories, eq(expenses.categoryId, categories.id))
      .orderBy(sql`${expenses.date} DESC`)
      .all();
  },

  create(data: { categoryId: number; amount: number; date: string; memo?: string }) {
    return db.insert(expenses).values(data).returning().get();
  },

  update(id: number, data: Partial<{ categoryId: number; amount: number; date: string; memo: string }>) {
    return db
      .update(expenses)
      .set({ ...data, updatedAt: new Date().toISOString() })
      .where(eq(expenses.id, id))
      .returning()
      .get();
  },

  delete(id: number) {
    return db.delete(expenses).where(eq(expenses.id, id)).returning().get();
  },

  sumByCategory(month: string) {
    const startDate = `${month}-01`;
    const [year, m] = month.split("-").map(Number);
    const endMonth = m === 12 ? `${year + 1}-01-01` : `${year}-${String(m + 1).padStart(2, "0")}-01`;

    return db
      .select({
        categoryId: expenses.categoryId,
        total: sql<number>`SUM(${expenses.amount})`.as("total"),
      })
      .from(expenses)
      .where(
        and(
          sql`${expenses.date} >= ${startDate}`,
          sql`${expenses.date} < ${endMonth}`
        )
      )
      .groupBy(expenses.categoryId)
      .all();
  },
};
