"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createExpense } from "@/lib/actions";

interface Category {
  id: number;
  name: string;
  icon: string;
}

interface Props {
  categories: Category[];
  defaultDate?: string;
}

export function ExpenseFormDialog({ categories, defaultDate }: Props) {
  const [open, setOpen] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    if (!categoryId) return;
    formData.set("categoryId", categoryId);
    await createExpense(formData);
    setOpen(false);
    setCategoryId("");
    formRef.current?.reset();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>+ 지출 추가</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>지출 입력</DialogTitle>
        </DialogHeader>
        <form ref={formRef} action={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Label>카테고리</Label>
            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger>
                <SelectValue placeholder="카테고리 선택" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>
                    {c.icon} {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label htmlFor="amount">금액 (원)</Label>
            <Input id="amount" name="amount" type="number" min="1" placeholder="10000" required />
          </div>

          <div className="space-y-1">
            <Label htmlFor="date">날짜</Label>
            <Input id="date" name="date" type="date" defaultValue={defaultDate} required />
          </div>

          <div className="space-y-1">
            <Label htmlFor="memo">메모 (선택)</Label>
            <Textarea id="memo" name="memo" placeholder="어디서 무엇을 샀는지..." rows={2} />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button type="submit">저장</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
