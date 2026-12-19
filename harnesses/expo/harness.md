---
name: expo
namespace: expo
type: harness
version: 1.0.0
description: Expo 및 React Native 애플리케이션 하네스
---

# Expo 하네스

- 프로젝트가 지정한 Expo SDK 버전의 공식 문서를 우선한다.
- 라우트 파일은 라우팅 책임만 두고 복합 UI는 `src/ui`로 분리한다.
- 도메인 무관 재사용 컴포넌트는 `src/components`에 둔다.
- HTTP 함수, 쿼리, 타입, 쿼리 키의 위치는 프로젝트 컨벤션을 따른다.
- 네이티브 의존성 변경 후 개발 클라이언트를 재빌드한다.
- 최소 검증은 TypeScript 검사와 대상 플랫폼 번들 또는 빌드다.
- 실제 기기 기능은 에뮬레이터 통과만으로 완료 처리하지 않는다.
