# camveloper harness registry

Claude Code 플러그인 마켓플레이스이자 여러 프로젝트·운영체제·AI 에이전트가
동일한 작업 규칙을 사용하도록 배포하는 중앙 하네스 저장소입니다.

**UI**: https://hongilhwang.github.io/mp-camveloper/

## 마켓플레이스 등록

```
/plugin marketplace add https://github.com/hongilhwang/mp-camveloper.git
```

## 사용법

```
/plugin marketplace search <검색어>
/plugin marketplace install <이름>
/plugin marketplace list
```

## 프로젝트 하네스 사용

프로젝트 루트에서 아래 명령을 실행합니다. Node.js 20 이상이 필요합니다.

```bash
node /path/to/mp-camveloper/scripts/camveloper.mjs init
node /path/to/mp-camveloper/scripts/camveloper.mjs sync
node /path/to/mp-camveloper/scripts/camveloper.mjs doctor
```

- `init`: `.camveloper/project.json` 예시를 만들며 기존 파일은 덮어쓰지 않습니다.
- `sync`: 선택한 하네스를 합쳐 `.camveloper/generated/context.md`, `AGENTS.md`, `CLAUDE.md`를 생성합니다.
- `doctor`: 생성물이 최신인지, 필수 문서와 검증 명령이 존재하는지 검사합니다.

Mac은 `scripts/bootstrap.sh`, Windows PowerShell은 `scripts/bootstrap.ps1`을 사용할 수 있습니다.
문서 원본과 동기화 원칙은 [문서 관리 정책](core/documentation.md)을 따릅니다.

공통 언어·프레임워크 컨벤션은 이 저장소의 하네스가 원본입니다. 각 프로젝트의 `docs/`는
공통 규칙을 복사하지 않고 실제 아키텍처·계약·적용 예외와 그 이유를 관리합니다. 제품 기획과
사용자 정책은 프로젝트별 Notion, 작업의 변경·검증 기록은 Notion 티켓과 GitHub PR에 둡니다.

## 구조

```
core/              # 모든 프로젝트가 따르는 공통 규칙
harnesses/         # 기술·업무 유형별 하네스
schemas/           # 프로젝트 매니페스트 스키마
templates/         # 프로젝트 도입 템플릿
scripts/           # init/sync/doctor 및 OS별 부트스트랩
.claude-plugin/    # Claude Code 마켓플레이스 매니페스트
registry.json      # 배포 항목 인덱스
```
