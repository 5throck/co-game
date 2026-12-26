---
sync_version: 1
translated_from_hash: 705eb52e812431f1e7c0215784f6962295edf934a3e90082d696795ed60bc8d5
lang: ko
lang_reason: source-material
---

# co-game

> **언어**: [English](README.md) · **한국어**
> **상태**: ✅ Stable — v1.0.0
> Vanilla TypeScript 기반 HTML5 Canvas 게임 개발을 위한 variant입니다. 게임 디자인, 아케이드/퍼즐 장르, 시각 아트, 사운드, 엔진 구현, 디버깅, 테스트를 위한 전문 에이전트를 포함하며, 아키텍처 설계, 보안 모니터링, 기술 스택 설정 에이전트도 포함합니다.

## 개요

Vanilla TypeScript 기반 HTML5 Canvas 게임 개발을 위한 variant입니다. 게임 디자인, 아케이드/퍼즐 장르, 시각 아트, 사운드, 엔진 구현, 디버깅, 테스트를 위한 전문 에이전트를 포함하며, 아키텍처 설계, 보안 모니터링, 기술 스택 설정 에이전트도 포함합니다. 전체 아키텍처와 표준은 docs/context.md를 참고하세요.

## 새 소식 (2026-11)

- **게임 UI 토큰 베이스라인 + a11y 확장 제안** (2026-11-29) — variant 수준 게임 UI 토큰 베이스라인(hud.color/hud.size/motion.duration/focus 그룹), portal을 첫 적용 대상으로, pacman에서 파생한 a11y 체크리스트 템플릿 제안; 현재는 제안 단계이며 게임·비주얼 변경은 없음.
- **co-develop 허브 정본 기반 dev spine 재파생** (2026-11-02) — `architect`/`test-runner` 에이전트 v1.2.0, `code-review`·`refactoring`·`test-driven-development` 스킬 v1.1.0.
- **템플릿 동기화**: v0.31.0 (2026-11-27, 34개 파일), v0.30.0 (2026-11-18, 270개 파일), v0.27.0 (2026-11-01, 25개 파일).

## 빠른 시작

이것은 워크스페이스 템플릿의 stable 변형입니다. `templates/common`에서 상속하며 변형별 맞춤 설정을 포함합니다.

### Claude Code 사용자:

자세한 지침은 `CLAUDE.md`를 참고하세요.

### Gemini CLI 사용자:

자세한 지침은 `GEMINI.md`를 참고하세요.

## 팀 미션

**미션:** Vanilla TypeScript 기반 HTML5 Canvas 게임 개발을 위한 variant입니다. 게임 디자인, 아케이드/퍼즐 장르, 시각 아트, 사운드, 엔진 구현, 디버깅, 테스트를 위한 전문 에이전트를 포함하며, 아키텍처 설계, 보안 모니터링, 기술 스택 설정 에이전트도 포함합니다.

## AI 팀 소개

당신의 파트너는 각기 고유한 역할을 가진 전문 에이전트들입니다. **프로젝트 매니저(PM)**가 유일한 진입점이며 나머지 팀을 조율합니다.

| 에이전트 | 역할 | 티어 | 모델 |
|---------|------|------|------|
| **PM** | 프로젝트 매니저 — 워크플로 오케스트레이션, 디스패치, 품질 게이트 | high | inherit |
| **architect** | 설계 에이전트 — 구현 계획 및 기술 명세 작성 | high | inherit |
| **game-designer** | 범용 게임 디자인 에이전트 — 코어 루프, 난이도 곡선, 보상 시스템 | high | inherit |
| **arcade-designer** | 아케이드 전문가 — 엔티티 AI, 웨이브/스테이지 시스템, 점수, 아이템 | high | inherit |
| **puzzle-designer** | 퍼즐/보드 전문가 — 매칭 로직, 턴 시스템, 난이도 생성 | high | inherit |
| **designer** | UI/UX 디자인 에이전트 — 와이어프레임, 컴포넌트 명세, 디자인 토큰 | medium | inherit |
| **game-developer** | 게임 구현 — 캔버스 엔진, 게임 루프, 충돌 감지, 엔티티 | low | inherit |
| **visual-artist** | 시각 에셋 명세 — 스프라이트, 애니메이션 프레임, 타일/보드 비주얼 | medium | inherit |
| **sound-designer** | 절차적 오디오 디자인 — SFX, BGM 루프, Web Audio 이펙트 체인 | medium | inherit |
| **game-debugger** | 게임 디버거 — 버그 근본 원인 분석, 수정안 제안, 재현 테스트 | medium | inherit |
| **test-runner** | QA 및 검증 — 테스트 실행, 수용 기준 검증 | medium | inherit |
| **security-monitor** | 보안 모니터 — 취약점, 권고, 시크릿 유출 스캔 | medium | inherit |
| **stack-setup** | 스택 설정 — 환경 구성, 빌드 설정, 스택 복구 | low | inherit |

`agents/`에 추가로 전달된 정의: `automation-engineer`, `contract-gate-engineer`, `design-system-lead`, `i18n-specialist`.

## 게임 프로젝트 및 엔진 코어

4개의 플레이 가능한 게임 프로젝트가 `projects/` 아래에 있으며, 각각 독립적인 Vite + Vanilla TypeScript 앱입니다:

| 프로젝트 | 장르 | 테스트 |
|----------|------|--------|
| `projects/pacman` | 아케이드 미로 추격 | vitest 스위트(단위/통합 스펙: 유령하우스 출현, 모드 반전, Elroy 속도 등, `tests/e2e/` 포함) |
| `projects/donkey-kong` | 플랫폼 아케이드 | vitest 스위트(스펙 3개) |
| `projects/portal` | 퍼즐 포탈 메커닉 | vitest 스위트(스펙 2개) |
| `projects/bubble-bobble` | 버블 슈팅 아케이드 | 테스트 없음 |

공유하는 제로 디펜던시 ECS 엔진 코어는 `src/ecs/`에 있습니다(`ecs-core.ts`, `arcade-puzzle-template.ts`) — 물리, 게임 루프 시스템 순서, AABB 충돌이 이 위에서 구동됩니다(`arcade-physics` 스킬 참고).

## 역량 — 스킬 인벤토리

42개의 등록된 스킬(`skills/SKILLS.md`). 역량별로 묶어 한 줄씩 요약했습니다:

### 게임 도메인

| 스킬 | 하는 일 |
|------|---------|
| `arcade-physics` | ECS 코어 기반 최소 2D 아케이드 물리 — 속도, 중력, 감쇠, AABB 충돌 |
| `sound-synth` | 절차적 8비트 레트로 SFX/오디오 합성 규칙(Web Audio API + jsfxr 명세) |

### 개발 및 품질

| 스킬 | 하는 일 |
|------|---------|
| `code-review` | 정확성/유지보수성/보안 중심 코드 리뷰 |
| `refactoring` | 동작 보존형 구조 개선 |
| `test-driven-development` | red-green-refactor TDD 워크플로 |
| `ci-triage` | CI/감사 실패의 결정적 재현→원인 수정 |
| `gateguard` | 편집 전 팩트 강제 게이트(훅 → 프롬프트 → 스킬) |
| `zod-contract-gate` | 계약 안전을 위한 Zod 런타임 검증 패턴 |
| `graft` | grep·소스 열기 전 저장소 컨텍스트 그래프 활용 |
| `accessibility-audit` | WCAG 2.1 AA 평가 규칙과 axe-core remediation |

### 디자인 및 UX

| 스킬 | 하는 일 |
|------|---------|
| `design-foundation` | 프로젝트 고유 디자인 시스템·3계층 토큰 도출 |
| `ui-ux-design-intelligence` | 디자인 시스템, 컴포넌트 설계, 시각 위계 |
| `token-usage-lint` | 토큰 SSOT을 우회하는 하드코딩 디자인 값 검출 |
| `service-design` | 여정, 블루프린트, 운영 프로세스 설계 |

### 문서 및 i18n

| 스킬 | 하는 일 |
|------|---------|
| `documentation-writing` | 혼합 대상자용 가이드·문서 작성 |
| `api-documentation` | REST/GraphQL/SDK 문서 생성 |
| `handbook` | 검색 가능한 테마 핸드북 사이트(H-Stage/M-Stage) |
| `handbook-sync-audit` | 핸드북 드리프트·언어 패리티 감사 |
| `explain-me` | 단일 파일 인터랙티브 HTML 리포트 생성 |
| `translate` | README/문서 번역 도우미 |
| `i18n-audit` | 로케일 패리티, 용어집 준수, 드리프트 리포트 |
| `i18n-formatting` | 로케일별 날짜/숫자/통화/단위 서식 |
| `i18n-layout` | 인코딩, RTL/bidi, 문자별 글꼴 가이드 |
| `i18n-locale-config` | BCP 47 로케일, 정렬, 시간대, 지역 매트릭스 |

### 조사 및 거버넌스

| 스킬 | 하는 일 |
|------|---------|
| `research-analysis` | 체계적 조사와 증거 기반 분석 |
| `decision-record` | 게이트 판정을 `docs/decisions/DEC-*` 파일로 기록 |
| `evidence-ledger` | 주장-출처 증거 원장(ADR-0061) |
| `project-review` | 검증기 베이스라인 + 병렬 전문가 리뷰 리포트 |
| `meeting-facilitation` | 구조화된 다중 에이전트 회의(폐기된 `/meeting`의 후속) |
| `standup-synthesizer` | 커밋·이슈·PR·티켓 집계 일일 스탠드업 다이제스트 |
| `delegate-to-hub` | 게이트 강제와 함께 도메인 허브 위임 티켓 발행 |
| `team-builder` | 새 에이전트 팀 구축 인터뷰→벤치마크→제안 |

### 라이프사이클 및 운영

| 스킬 | 하는 일 |
|------|---------|
| `sync` | 전체 동기화 파이프라인 — 라이프사이클, 감사, 게시, 커밋, 푸시, PR |
| `finishing-a-development-branch` | 브랜치 완료 요청을 `/sync` 게이트로 전환 |
| `source-command-commit-push-pr` | commit+push+PR 요청을 `/sync`로 리디렉션 |
| `agent-lifecycle-manager` | 스킬 패키지를 포함한 에이전트 영입/퇴출 |
| `skill-lifecycle-manager` | 스킬 생성/검증/폐기 |
| `script-lifecycle-manager` | `SCRIPTS.md` 레지스트리 스크립트 버전 관리 |
| `platform-command-lifecycle-manager` | `.claude`/`.gemini` 명령어 패리티·전파 |
| `platform-skill-lifecycle-manager` | `.claude`/`.gemini` 스킬 버전 관리·전파 |
| `security-scan` | 정적 분석, gitleaks 시크릿, `bun audit` 취약점 |
| `update-bun-packages` | 락파일 일관성을 포함한 Bun 의존성 업데이트 |

## 협업 방법

협업 방식은 품질을 극대화하고 충돌을 방지하도록 구조화되어 있습니다. 표준 워크플로는 다음과 같습니다:

### A. PM 게이트웨이

항상 요청을 시작할 때 **PM**과 먼저 대화하세요. 전문 에이전트를 직접 호출하지 마세요. PM이 요청을 분석하고 적절한 전문가를 불러옵니다.

### B. 표준 워크플로 단계

1. **팀 구성:** PM이 필요한 전문 에이전트/스킬을 생성합니다.
2. **분류:** PM이 요청을 분류하고 읽기 전용 에이전트를 병렬로 배치합니다.
3. **분석:** PM이 조사 결과를 요구사항 + 완료 기준으로 종합합니다.
4. **설계:** 아키텍트가 구현 계획 + ADR을 작성합니다.
5. **구현:** 전문가가 구현하고, PM은 실패 시 최대 3회까지 반복합니다.
6. **마무리:** PM이 결정을 기록하고 `/sync`를 실행한 뒤 PR을 엽니다.

### C. 사용 가능한 명령어

일상적인 작업은 슬래시 명령어(Claude Code 및 Gemini CLI에서 Skill로 등록됨)로 구동됩니다:

- `/sync "feat: ..."` — 전체 파이프라인: memlog → changelog → audit → commit → PR.
- `/changelog "..."` — `CHANGELOG.md`에 항목 추가.
- `/memlog "summary"` — 오늘 세션 로그에 요약 추가.
- `meeting-facilitation` — 구조화된 인라인 다중 에이전트 토론 진행 (스킬; 기존 `/meeting` 슬래시 명령어는 폐기됨).

## 자동화 및 스크립트

스크립트는 Bun/TypeScript 기반이며 `scripts/SCRIPTS.md`에 등록됩니다. 주요 진입점(`bun run <alias>`):

- `bun run audit` — 워크스페이스 감사 게이트(`scripts/audit.ts`).
- `bun run dev-sync` — 유일한 필수 커밋/푸시/PR 경로(`scripts/dev-sync.ts`).
- `bun run qa-gate` — 랜딩 전 품질 게이트 배터리.
- `bun run test` / `test:unit` / `test:e2e` / `test:full` — `scripts/test-runner.ts` 기반 템플릿 인프라 스위트.
- `bun run agent:create|agent:list|agent:delete|agent:verify` — 에이전트 명단 관리.
- `scripts/audit-variant.ts` — 배리언트 로컬 가드(`variant.json` `script_manifest` 선언).
- 게임별 스위트는 각 `projects/<game>/` 안에서 `bun run test`(vitest)로 실행합니다.

## 테스트 및 CI

- **게임 프로젝트**: 게임별 vitest 스위트(위 게임 프로젝트 표 참고).
- **저장소 인프라**: `bun scripts/test-runner.ts` (unit / integration / scenarios).
- **CI** (`.github/workflows/ci.yml`): **문서 감사**, **의존성 감사**(취약점 스캔 + 외부 의존성 매니페스트 게이트), **시크릿 스캔**(gitleaks), **단위 테스트**(다중 OS 매트릭스). 수동 전체 실행은 `workflow_dispatch`로 가능합니다.

## 문서 지도

| 경로 | 내용 |
|------|------|
| `docs/context.md` / `docs/co-game.context.md` | 아키텍처 SSOT — 스택, 워크플로, 에이전트 시스템 |
| `docs/phase-definitions.md` | 워크플로 단계 정의 |
| `docs/scene-management.md` | 씬 관리 명세 |
| `docs/handoff-spec.md` / `docs/handoff-spec_ko.md` | 핸드오프 명세(EN/KO 쌍) |
| `docs/security.md` | 보안 정책 및 보고 |
| `docs/designs/`, `docs/decisions/`, `docs/specs/`, `docs/governance/` | 설계 문서, 결정 기록, 스펙 레지스트리, 거버넌스 |
| `docs/VERSION_MANIFEST.md` | 스킬/스크립트 버전 레지스트리 |

## 변형 유형

**유형**: game

이 변형은 Vanilla TypeScript 기반 HTML5 Canvas 게임 개발과 장르 전문 디자인 에이전트에 중점을 둡니다.

> **✅ 스테이블 변형** — 프로덕션 사용 가능.

2026-08-12에 beta에서 승격되었습니다. 라이프사이클 기록은 `variant.json`를 참조하세요.

---

*최근 업데이트: 2026-11-29*

<!-- COMMON-DISCLAIMER:START sha256=f8cbf02cb27e -->
### 책임과 면책 안내

여기에서 사용하는 워크스페이스 템플릿은 도구입니다. 결과물은 의사 결정을 돕는 자료이며, 전문 자문이 아닙니다.

다음 사항의 책임은 템플릿을 도입한 개인이나 회사에 있습니다.

- 템플릿과 결과물을 사용하는 방식
- 데이터의 수집, 보관, 처리, 공유
- 적용되는 법령과 규정의 준수
- 활동에 필요한 인허가
- 결과물을 참고했는지와 관계없이 내리는 모든 결정

보증과 책임 조건은 LICENSE 파일에 있습니다.
<!-- COMMON-DISCLAIMER:END -->
