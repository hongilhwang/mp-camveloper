---
name: spring-kotlin
namespace: spring-kotlin
type: harness
version: 1.0.0
description: Kotlin Spring WebFlux 및 R2DBC 서버 하네스
---

# Spring Kotlin 하네스

- Controller는 HTTP 요청·응답 변환과 권한 경계만 담당한다.
- Service는 HTTP Response 타입에 의존하지 않는다.
- Repository는 영속 모델과 쿼리 책임을 가진다.
- 블로킹 API를 WebFlux 이벤트 루프에서 호출하지 않는다.
- 스키마 변경은 반복 적용 가능성과 기존 데이터 보존을 검증한다.
- API 변경에는 계약 문서와 통합 테스트를 포함한다.
- 이벤트 발행은 트랜잭션 경계와 멱등성을 명시한다.
