# 0529 — Approved implementation plan

2026-12-19 MSK — approved through live structured owner questions in the Lead session. Separate planning consult; plan review off, implementation review required. Local implementation scope only; real catalog registration, purchase, activation and public release remain separate.

## Owner-confirmed product offer

Owner selected verbatim «3 отдельных узора по 499 Yan (рекомендую)». Individual designs: Diagonal / Диагональ, Mountain Ridge / Горный хребет, Circuit Board / Печатная плата. Each costs 499 Yan (owner-approved catalog target; displayed price and currency come from the SDK), permanently grants the corresponding design in existing colors and full paid citizenship. Offer wording presented to owner: «Узор навсегда в текущих цветах территории. Включает платное гражданство без межстраничной рекламы». Proposed corresponding product IDs from planning: `territory_pattern_diagonal`, `territory_pattern_mountain_ridge`, `territory_pattern_circuit_board`.

## Plan presented to the owner (verbatim)

Утверждаешь локальный план 0529 для выбранного варианта продажи?

1. Зарегистрировать согласованные товары и связать каждый с точным правом на один узор (или все три для набора). Переиспользовать существующую транзакционную выдачу покупки и платного гражданства, восстановление и защиту от повторной оплаты.
2. В меню узоров добавить предпросмотр, цену из SDK, «Купить» / «Войти и купить», доступность и состояние владения. Купленный узор доступен только после подтверждения профилем; при снятии с продажи сохраняется у владельца. Старые настройки и реклама следуют ADR-129 и 0011.
3. Добавить RU/EN тексты, inbox, Restart now/Later и аналитику по товарам (показ, оплата, выдача/восстановление, выбор и применение); сохранять приватность и действующие метрики гражданства. Проверить совместимость старого клиента.
4. Локально проверить регистрацию, все состояния покупателя, поддельные/чужие права, повторы, отмену, сбой, восстановление, выбор и отрисовку, смену аккаунта/устройства, гражданство и рекламу. Использовать существующие тесты, изолированную тестовую БД и имитацию SDK в браузере; полный тестовый набор, сборка, TypeScript/ESLint и независимое ревью. Проверить атрибуцию/CC BY-SA в сборке.
5. Платные предложения остаются отключены в рабочей конфигурации. Реальные товары, покупки и публичное включение ждут 0532, фактической проверки приватности и отдельных разрешений. 0529 останется открытой до выполнения этих проверок.

Plan review: off (планировочная консультация Lead, без отдельного ревью плана; ревью кода будет).

## Owner approval (verbatim)

«Да, реализовать локально 0529 по этому плану»

## Owner-approved rollout amendment (2026-12-23 MSK)

The 2026-12-19 plan above remains the historical approved implementation. Mark chose the main game server instead of dev and requested the purchase UI behind the established feature-flag mechanism. The following approved amendment supersedes the earlier local disabled-sale configuration for the three registered products and governs the current local work. No production deployment, catalog settings change, actual purchase or public activation is authorized.

### Plan presented to the owner (verbatim)

Предлагаю поправку 0529. Используем флаг `territory_patterns_purchase_ui` (по умолчанию `disabled`, условие `tester=1` → `enabled`). Включим три товара в коде клиента и серверов, спрячем новые предложения и запретим запуск покупки при выключенном флаге. Бесплатные и уже купленные узоры останутся доступны. Твой существующий маркер тестера в браузере позволит включить UI только там; он привязан к браузеру, включая аккаунт, который переключится в нём. Проверим оба режима, восстановление покупок, полный тестовый набор, сборку и ревью. Деплой основного сервера и включение флага в кабинете согласуем отдельно. Утверждаешь локальную реализацию?

### Owner approval (verbatim)

«Да, реализовать по этому плану»

### Implementation detail

Use existing Yandex experiment flag retrieval/client feature marker, exact `enabled` value and fail-closed default without the generic dev bypass. Add the remote condition to the existing `canShowPatternOffers()` and preserve price/catalog, SDK/citizenship checks. Enable only three already approved shared `saleEnabled` / paid pattern access entries, reuse verified ownership and signed reconciliation. Guard every actual new purchase entry including late login/resume/stale CTA and intent/payment check; existing authorized in-flight payment/recovery and verified owned pattern use remain independent of the purchase UI gate. Keep the default and three free designs available. UI flag is an exposure control, and server-global sale settings allow otherwise eligible direct API intent attempts under existing signed-payment/verified authorization; Mark selected UI-controlled rollout rather than a new server allowlist. Test official marker/flag missing/invalid/failure/disabled/enabled, no dev bypass, exact item, owned/withdrawn/recovery, citizenship/ad behavior, current complete unit suite, isolated production bundle and browser role/cohort smoke, targeted PostgreSQL if available, and independent review. No production deployment or dashboard action. Revalidate relevant changes under 0532 before public release; 0527 observation continues through its separate scope.

## 2026-12-25 MSK — Mark’s decision via Lead

«Сделай так, чтобы этот флаг скрывал и этот квадрат тоже: territory_patterns_purchase_ui».

The local implementation hides the square preview and the entire home-screen picker, including free and owned choices, until the Yandex SDK is ready with a player object and returns exactly `enabled`. In v27, `tester=1` marks the test browser across accounts. The default is `disabled`. With any other value, unavailable SDK or flags, an error or degraded SDK, the picker stays hidden even after returning from a match.

The saved choice persists. The game still applies it when access permits and restores purchases under the existing rules. See [verification step 10](../0555-verify-combined-release-and-retire-yandex-flags/brief.md#verification-steps).
