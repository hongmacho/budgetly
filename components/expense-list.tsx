"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deleteExpense } from "@/lib/actions";

interface Expense {
  id: number;
  amount: number;
  date: string;
  memo: string | null;
  categoryName: string | null;
  categoryColor: string | null;
  categoryIcon: string | null;
}

interface Props {
  expenses: Expense[];
}

export function ExpenseList({ expenses }: Props) {
  if (expenses.length === 0) {
    return (
      <p className="text-center text-muted-foreground py-8 text-sm">
        이번 달 지출 내역이 없습니다
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {expenses.map((expense) => (
        <li
          key={expense.id}
          className="flex items-center justify-between rounded-lg border px-4 py-3 hover:bg-muted/50"
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{expense.categoryIcon ?? "📦"}</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{expense.memo ?? "지출"}</span>
                <Badge
                  variant="outline"
                  style={{ borderColor: expense.categoryColor ?? "#6b7280", color: expense.categoryColor ?? "#6b7280" }}
                  className="text-xs"
                >
                  {expense.categoryName}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{expense.date}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-semibold text-sm">
              {expense.amount.toLocaleString()}원
            </span>
            <form action={deleteExpense.bind(null, expense.id)}>
              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive h-7 px-2">
                삭제
              </Button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}
