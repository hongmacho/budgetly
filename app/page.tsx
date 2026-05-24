import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { categoryRepository, budgetRepository, expenseRepository } from "@/lib/db/repository";
import { ExpenseFormDialog } from "@/components/expense-form-dialog";
import { ExpenseList } from "@/components/expense-list";
import { BudgetChart } from "@/components/budget-chart";
import Link from "next/link";

function getCurrentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export default async function Home() {
  const month = getCurrentMonth();
  const categories = categoryRepository.findAll();
  const monthBudgets = budgetRepository.findByMonth(month);
  const monthExpenses = expenseRepository.findByMonth(month);
  const categorySums = expenseRepository.sumByCategory(month);

  const totalBudget = monthBudgets.reduce((sum, b) => sum + b.amount, 0);
  const totalSpent = categorySums.reduce((sum, s) => sum + s.total, 0);
  const remaining = totalBudget - totalSpent;

  const budgetMap = new Map(monthBudgets.map((b) => [b.categoryId, b.amount]));
  const sumMap = new Map(categorySums.map((s) => [s.categoryId, s.total]));

  const categoryStats = categories.map((cat) => {
    const budget = budgetMap.get(cat.id) ?? 0;
    const spent = sumMap.get(cat.id) ?? 0;
    const pct = budget > 0 ? Math.min(Math.round((spent / budget) * 100), 100) : 0;
    return { ...cat, budget, spent, pct, over: spent > budget && budget > 0 };
  });

  const chartData = categories
    .filter((cat) => (sumMap.get(cat.id) ?? 0) > 0)
    .map((cat) => ({
      name: `${cat.icon} ${cat.name}`,
      value: sumMap.get(cat.id) ?? 0,
      color: cat.color,
    }));

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">💰 Budgetly</h1>
          <p className="text-sm text-muted-foreground">{month} 가계부</p>
        </div>
        <nav className="flex gap-4 text-sm">
          <Link href="/" className="font-medium">대시보드</Link>
          <Link href="/budget" className="text-muted-foreground hover:text-foreground">예산 설정</Link>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* 요약 카드 */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground">총 예산</p>
              <p className="text-2xl font-bold">{totalBudget.toLocaleString()}원</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground">사용한 금액</p>
              <p className="text-2xl font-bold text-orange-500">{totalSpent.toLocaleString()}원</p>
            </CardContent>
          </Card>
          <Card className={remaining < 0 ? "border-destructive" : ""}>
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground">남은 예산</p>
              <p className={`text-2xl font-bold ${remaining < 0 ? "text-destructive" : "text-green-600"}`}>
                {remaining.toLocaleString()}원
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 파이 차트 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">카테고리별 지출</CardTitle>
            </CardHeader>
            <CardContent>
              <BudgetChart data={chartData} />
            </CardContent>
          </Card>

          {/* 카테고리별 예산 vs 지출 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">예산 대비 현황</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {categoryStats
                .filter((cat) => cat.budget > 0 || cat.spent > 0)
                .map((cat) => (
                  <div key={cat.id} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{cat.icon} {cat.name}</span>
                      <span className={cat.over ? "text-destructive font-medium" : ""}>
                        {cat.spent.toLocaleString()} / {cat.budget.toLocaleString()}원
                        {cat.over && " ⚠️"}
                      </span>
                    </div>
                    <Progress
                      value={cat.pct}
                      className={`h-2 ${cat.over ? "[&>div]:bg-destructive" : ""}`}
                    />
                  </div>
                ))}
              {categoryStats.filter((c) => c.budget > 0 || c.spent > 0).length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  예산을 설정하고 지출을 입력하세요
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* 지출 내역 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">이번 달 지출 내역</CardTitle>
            <ExpenseFormDialog
              categories={categories}
              defaultDate={new Date().toISOString().split("T")[0]}
            />
          </CardHeader>
          <CardContent>
            <ExpenseList expenses={monthExpenses} />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
