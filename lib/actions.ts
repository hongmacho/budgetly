"use server";

import { revalidatePath } from "next/cache";
import { expenseRepository, budgetRepository } from "./db/repository";

export async function createExpense(formData: FormData) {
  const categoryId = Number(formData.get("categoryId"));
  const amount = Number(formData.get("amount"));
  const date = String(formData.get("date"));
  const memo = formData.get("memo") as string | null;

  if (!categoryId || !amount || !date) return;

  expenseRepository.create({ categoryId, amount, date, memo: memo ?? undefined });
  revalidatePath("/");
}

export async function updateExpense(id: number, formData: FormData) {
  const categoryId = Number(formData.get("categoryId"));
  const amount = Number(formData.get("amount"));
  const date = String(formData.get("date"));
  const memo = formData.get("memo") as string | null;

  expenseRepository.update(id, { categoryId, amount, date, memo: memo ?? undefined });
  revalidatePath("/");
}

export async function deleteExpense(id: number) {
  expenseRepository.delete(id);
  revalidatePath("/");
}

export async function saveBudget(formData: FormData) {
  const categoryId = Number(formData.get("categoryId"));
  const month = String(formData.get("month"));
  const amount = Number(formData.get("amount"));

  if (!categoryId || !month || amount < 0) return;

  budgetRepository.upsert(categoryId, month, amount);
  revalidatePath("/");
  revalidatePath("/budget");
}
