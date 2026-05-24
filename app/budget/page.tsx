import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categoryRepository, budgetRepository } from "@/lib/db/repository";
import { saveBudget } from "@/lib/actions";
import Link from "next/link";

function getCurrentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export default async function BudgetPage() {
  const month = getCurrentMonth();
  const categories = categoryRepository.findAll();
  const monthBudgets = budgetRepository.findByMonth(month);
  const budgetMap = new Map(monthBudgets.map((b) => [b.categoryId, b.amount]));

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">💰 Budgetly</h1>
          <p className="text-sm text-muted-foreground">{month} 예산 설정</p>
        </div>
        <nav className="flex gap-4 text-sm">
          <Link href="/" className="text-muted-foreground hover:text-foreground">대시보드</Link>
          <Link href="/budget" className="font-medium">예산 설정</Link>
        </nav>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>카테고리별 월 예산 설정</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {categories.map((cat) => (
              <form key={cat.id} action={saveBudget} className="flex items-center gap-4">
                <input type="hidden" name="categoryId" value={cat.id} />
                <input type="hidden" name="month" value={month} />
                <span className="text-xl w-8">{cat.icon}</span>
                <span className="text-sm font-medium w-16">{cat.name}</span>
                <Input
                  name="amount"
                  type="number"
                  min="0"
                  step="1000"
                  defaultValue={budgetMap.get(cat.id) ?? 0}
                  className="flex-1"
                />
                <span className="text-sm text-muted-foreground">원</span>
                <Button type="submit" size="sm" variant="outline">저장</Button>
              </form>
            ))}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
