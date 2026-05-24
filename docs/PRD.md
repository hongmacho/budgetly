# PRD: Budgetly - 개인 지출/예산 추적기

## 서비스 개요
사회초년생과 절약 목표자를 위한 심플한 가계부 앱. 월별 예산을 설정하고 지출을 카테고리별로 기록하여 시각적 리포트로 확인.

## 타겟 사용자 페르소나
- **박민준 (취업 1년차, 27세)**: 첫 월급을 받았지만 어디에 쓰는지 모름. 복잡한 가계부 앱은 포기.
- **최수진 (워킹맘, 34세)**: 식비/교육비/생활비 등 카테고리별 예산 초과 여부를 빠르게 확인하고 싶음.

## 핵심 기능 (MoSCoW)

### Must Have
- 지출 항목 입력 (금액, 카테고리, 날짜, 메모)
- 월별 예산 설정 (카테고리별)
- 카테고리별 지출 현황 (예산 대비 실제 지출)
- 이번 달 총 지출 / 남은 예산 표시

### Should Have
- 지출 내역 목록 (날짜순 정렬)
- 카테고리별 파이 차트 (Recharts)
- 예산 초과 경고 표시

### Could Have
- 월별 지출 추이 라인 차트
- CSV 내보내기

### Won't Have (이번 MVP)
- 은행 연동
- OCR 영수증 인식
- 다중 통화

## 기술 스택
- **Frontend**: Next.js 15 App Router + TypeScript + Tailwind CSS
- **UI 컴포넌트**: shadcn/ui
- **차트**: Recharts
- **Database**: SQLite (better-sqlite3 + Drizzle ORM)

## 데이터 모델

```sql
categories: id, name, color, icon, createdAt
budgets: id, categoryId, month (YYYY-MM), amount, createdAt
expenses: id, categoryId, amount, date, memo, createdAt, updatedAt
```

## 비기능 요구사항
- 오프라인 우선 (SQLite 로컬)
- 모바일 반응형
- TypeScript strict mode
