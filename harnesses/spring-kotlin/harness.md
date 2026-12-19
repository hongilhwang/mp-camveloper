---
name: spring-kotlin
namespace: spring-kotlin
type: harness
version: 1.0.0
description: Kotlin Spring WebFlux 및 R2DBC 서버 하네스
---

# Spring Kotlin 하네스

이 문서는 특정 서버에 종속되지 않는 Kotlin·Spring 서버의 공통 기준이다. 도메인 패키지,
실제 API·DB·이벤트 계약과 이 기준의 예외는 각 프로젝트 저장소의 `docs/`에서 관리한다.

## Kotlin 기본 규칙

- 클래스·인터페이스·컴포넌트는 PascalCase, 함수·프로퍼티는 camelCase를 사용한다.
- 파일은 대표 타입과 같은 이름을 사용하고 관련 인터페이스와 구현체는 응집도가 높으면 같은 파일에 둘 수 있다.
- nullable 값과 실패 상태를 숨기지 않으며 의미 없는 `!!` 사용을 피한다.
- 변환 로직이 여러 서비스에서 재사용되면 특정 Service의 private 함수가 아니라 대상 모델의 팩토리 등 공용 경계에 둔다.

## 계층과 모델

- Controller는 HTTP 요청·응답 변환과 권한 경계만 담당한다.
- Service는 HTTP Response 타입에 의존하지 않는다.
- Repository는 영속 모델과 쿼리 책임을 가진다.
- Entity는 영속 구조, DTO는 Service 경계의 조합·선별 결과, request/response는 HTTP 계약을 표현한다.
- HTTP 모델은 도메인 모델의 `from` 등 명시적인 변환 진입점을 통해 생성하며 라우팅에 변환식을 흩뜨리지 않는다.
- 추상화가 실제 대체 가능성이나 테스트 경계를 만들지 못하면 불필요한 Store 계층을 추가하지 않는다.

## WebFlux·R2DBC

- 블로킹 API를 WebFlux 이벤트 루프에서 호출하지 않는다.
- 단일 비동기 결과는 `suspend`, 스트림은 `Flow`를 우선하고 필요한 경계에서만 Reactor 타입으로 변환한다.
- DB Entity는 Repository 경계를 벗어나 API 모델로 직접 노출하지 않는다.
- 스키마 변경은 반복 적용 가능성과 기존 데이터 보존을 검증한다.

## 계약과 이벤트

- API 변경에는 계약 문서와 통합 테스트를 포함한다.
- 이벤트 발행은 트랜잭션 경계와 멱등성을 명시한다.
- 데이터베이스가 상태 원장인 경우 이벤트 브로커를 원장처럼 사용하지 않는다.

프로젝트별 패키지명, 도메인 목록, 테이블·컬럼 규칙, 오류 코드와 배포 절차는 프로젝트
기술 문서가 원본이다.
