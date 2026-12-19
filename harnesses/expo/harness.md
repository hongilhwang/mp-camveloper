---
name: expo
namespace: expo
type: harness
version: 1.0.0
description: Expo 및 React Native 애플리케이션 하네스
---

# Expo 하네스

이 문서는 Expo·React Native 프로젝트가 공유하는 모바일 기준이다. 제품 화면, 도메인별 UI,
실제 API와 선택한 디렉터리의 세부 구조는 각 프로젝트 저장소의 `docs/`에서 관리한다.

- 프로젝트가 지정한 Expo SDK 버전의 공식 문서를 우선한다.
- 라우트 파일은 라우팅 책임만 두고 복합 UI는 `src/ui`로 분리한다.
- 도메인 무관 재사용 컴포넌트는 `src/components`에 둔다.
- 일반 컴포넌트와 디렉터리는 PascalCase, 라우트 파일은 라우터 규칙에 맞는 kebab-case를 우선한다.
- 컴포넌트 디렉터리는 같은 이름의 컴포넌트와 `index.ts` 진입점을 둘 수 있으며, 내부 구성요소는 상대 경로로 참조한다.
- 독립 컴포넌트는 공개 alias로 가져오고, 모든 컴포넌트를 모으는 전역 barrel export는 강제하지 않는다.
- HTTP 호출은 API 계층, 서버 상태 훅은 Query 계층, 공유 타입은 Type 계층으로 분리한다.
- Query key는 도메인·계층별 팩토리로 중앙 관리하고 각 Query 훅은 한 파일에 하나를 원칙으로 한다.
- 네이티브 의존성 변경 후 개발 클라이언트를 재빌드한다.
- 최소 검증은 TypeScript 검사와 대상 플랫폼 번들 또는 빌드다.
- 실제 기기 기능은 에뮬레이터 통과만으로 완료 처리하지 않는다.

React 자체의 컴포넌트·TypeScript 규칙은 React 하네스를 함께 적용한다. Expo Router 버전,
실제 alias, API client 이름과 도메인 디렉터리는 프로젝트 기술 문서가 원본이다.
