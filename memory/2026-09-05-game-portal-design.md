# Meeting: 게임 포털 설계 (2026-09-05)

## Agenda
1. 게임 실행 방식 (dev 프록시 vs 빌드 산물 포함)
2. 하이스코어 아키텍처
3. 포털 UI 컴포넌트
4. 게임 등록 메커니즘

## Participants
designer, game-developer, arcade-designer, game-debugger (facilitator: PM)

## Round 1 — 실행 방식
- **game-developer**: dev 프록시는 포트/기동 관리 부담 → 각 게임 `vite build` 후 포털 `public/games/<id>/` 복사 방식 권장. 단일 origin으로 localStorage 공유 보장, iframe 임베드 안전. 게임 vite `base: './'` 필요.
- **game-debugger**: iframe 키보드 포커스 이슈(클릭 전 입력 무시) → 런처에 `iframe.focus()` 기본 포함.
- **designer**: 전체 화면 실행 뷰 + ESC/뒤로 버튼으로 포털 복귀 UX.

## Round 2 — 하이스코어
- **arcade-designer**: 단일 최고점 `{gameId}-highscore`로 충분. 리더보드 N개는 과설계.
- **game-developer**: `ScoreAdapter.read(gameId)` 인터페이스. 신규 게임은 컨벤션 키 사용, bubble-bobble에 저장 추가.
- **game-debugger**: localStorage try/catch + 파싱 실패 null 폴백 테스트 필수.

## Round 3 — UI
- **designer**: 컴포넌트 4종 확정 — `Header`, `GameCard`(게임별 색 테마 + 최고점 + PLAY), `GameViewer`(전체화면 iframe + 복귀), `ScoreBoard`. 다크 아케이드(CRT) 테마, CSS 변수 디자인 토큰.
- **arcade-designer**: 최근 플레이(`portal-recent`) 저비용 구현 — 카드 정렬에 반영.

## Round 4 — 등록 메커니즘
- **game-developer**: `src/games.ts` 레지스트리 (`id, title, description, path, scoreKey, accentColor`).
- **game-debugger**: 레지스트리 ↔ `public/games/<id>/index.html` 정합성 테스트 추가.

## Decisions
1. 빌드 산물 포함(`public/games/<id>/`) + iframe 런처(focus 처리)
2. 하이스코어 키 컨벤션 `<game-id>-highscore`, ScoreAdapter 단일 인터페이스
3. 4컴포넌트 + 다크 아케이드 테마 + 최근 플레이 정렬
4. games.ts 레지스트리 + 정합성 테스트

## Action Items
| 작업 | Owner |
|---|---|
| 포털 구현 | game-developer |
| 게임 카드/뷰어 UI 스펙 반영 | designer |
| donkey-kong 하이스코어 키 컨벤션 적용 | game-developer |
| bubble-bobble 하이스코어 저장 추가 | game-developer |
| 정합성/폴백 테스트 | game-debugger |
