# 0532 — Approved test infrastructure repair

2026-12-21 MSK — Lead requested repair approval in the live owner channel after repeated full-suite failures and the controlled local listener-collision reproduction. Verification of the game candidate is already authorized; this plan additionally authorizes test infrastructure edits only.

## Owner decision presented (verbatim)

Полный прогон 0532 остаётся красным из-за нестабильных HTTP-тестов. Coder воспроизвёл механизм: тестовый сервер иногда получает порт, который уже слушает другой локальный процесс, и запрос попадает туда. В 16 контрольных повторах явная привязка к 127.0.0.1 устранила конфликт. Бриф 0532 разрешает проверки, а исправление требует изменения тестовой инфраструктуры. Разрешаешь исправить только тестовые HTTP-слушатели, затем повторить полный набор?

## Owner approval (verbatim)

«Да, исправить тестовую инфраструктуру и повторить полный прогон»

## Implementation detail from the planning consult

The reviewed scope comprises the 22 suites (16 unit, six integration) which use Supertest to create unbound application HTTP listeners. Add a small shared helper under `tests/util/` that creates an HTTP server, binds to ephemeral IPv4 loopback, awaits listening or rejects, passes the already bound server to Supertest, and guarantees closure on success/failure. Migrate only affected test setup/request chains and keep assertions, test count, request concurrency and loop semantics. Prefer the smallest readable integration with existing test fixtures. No production source, dependencies, Jest configuration, retry/timeout policy or real services. Do not reinterpret a successful explicit-binding probe as proof of the cause of all historical failures.

Verify controlled competing-listener rejection/routing/cleanup, TypeScript and scoped lint, affected existing unit and isolated PostgreSQL integration suites as available, and the complete normal current-candidate project unit suite with the approved local-only runner. Record exact exit/counts/logs and any regular environment-gated skips. No public release, catalog or real purchase actions. Independent review of the test-only change before closing the verification gate.
