# ROADMAP: Budgetly

## Sprint 0: 프로젝트 셋업
- [ ] `npx create-next-app@latest` (TypeScript, Tailwind, App Router)
- [ ] shadcn/ui 초기화
- [ ] Drizzle ORM + better-sqlite3 + recharts 설치
- [ ] .env.local, .gitignore 설정

## Sprint 1: 데이터 모델 + DB 셋업
- [ ] Drizzle 스키마 정의 (categories, budgets, expenses)
- [ ] DB 마이그레이션 실행
- [ ] Repository 패턴 구현
- [ ] Server Actions 기반 CRUD
- [ ] 기본 카테고리 시드 데이터 (식비, 교통, 문화, 쇼핑, 의료, 기타)

## Sprint 2: 핵심 기능 구현
- [ ] 대시보드 페이지 (/) - 이번 달 요약
- [ ] 지출 입력 Form (금액, 카테고리, 날짜, 메모)
- [ ] 지출 목록 페이지 (/expenses) - 날짜순
- [ ] 예산 설정 페이지 (/budgets) - 카테고리별 월 예산
- [ ] 예산 vs 실제 지출 계산 로직

## Sprint 3: UI/UX
- [ ] shadcn Card, Progress, Dialog 활용
- [ ] Recharts 파이 차트 (카테고리별 지출 비율)
- [ ] 예산 초과 시 빨간색 Progress Bar
- [ ] 이번 달 남은 예산 금액 표시
- [ ] 모바일 반응형

## Sprint 4: 품질
- [ ] `tsc --noEmit`
- [ ] ESLint
- [ ] `npm run build`

## Sprint 5: GitHub Push
- [ ] git init + 초기 커밋
- [ ] `gh repo create budgetly --public`
- [ ] git push origin main
