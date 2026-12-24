import { html, LitElement, nothing, render } from "lit";
import { customElement, query, state } from "lit/decorators.js";
import { Cosmetics, DefaultPattern } from "../core/CosmeticSchemas";
import { UserSettings } from "../core/game/UserSettings";
import { canSelectPattern } from "../core/PatternAccess";
import {
  PAYMENT_PRODUCT_IDS,
  PRODUCT_DEFINITIONS,
  type PaymentProductId,
} from "../core/profile/PaymentsContract";
import { PlayerPattern } from "../core/Schemas";
import "./components/PatternButton";
import { renderPatternPreview } from "./components/PatternButton";
import {
  fetchCosmetics,
  getPurchaseProfileSource,
  paidPatternProduct,
  verifiedPatternProducts,
} from "./Cosmetics";
import {
  FlashistFacade,
  flashist_logEventAnalytics,
  TELEGRAM_CHANNEL_URL,
  VK_CHANNEL_URL,
} from "./flashist/FlashistFacade";
import {
  canShowPatternOffers,
  getProductCatalogPrice,
  getProductClientConfig,
} from "./ProductClientConfig";
import {
  getPurchaseCoordinator,
  PURCHASE_FLOW_STATE_EVENT,
  PURCHASE_GRANTED_EVENT,
  type PurchaseGrantedDetail,
} from "./PurchaseCoordinator";
import {
  derivePurchaseOffer,
  PURCHASE_OFFER_CHANGED_EVENT,
  type PurchaseOffer,
} from "./PurchaseOffer";
import { restartAfterProfileReadFailure } from "./ProfileReadRestart";
import { isOnStartScreen } from "./StartScreenPresence";
import { translateText } from "./Utils";

const patternProducts = PAYMENT_PRODUCT_IDS.filter(
  (id) => id !== "citizenship",
);

@customElement("territory-patterns-modal")
export class TerritoryPatternsModal extends LitElement {
  @query("o-modal") private modalEl!: HTMLElement & {
    open: () => void;
    close: () => void;
  };

  public previewButton: HTMLElement | null = null;

  @state() private isActive = false;
  private cosmetics: Cosmetics | null = null;
  private readonly userSettings = new UserSettings();
  private readonly seenOffers = new Set<PaymentProductId>();
  private isRestartInFlight = false;
  private requestedProduct: PaymentProductId | null = null;

  private readonly onProfileChanged = () => this.updateSelection();
  private readonly onGranted = (event: Event) => {
    const detail = (event as CustomEvent<PurchaseGrantedDetail>).detail;
    if (detail?.productId === this.requestedProduct && this.isActive)
      this.close();
    this.updateSelection();
  };

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener(
      PURCHASE_OFFER_CHANGED_EVENT,
      this.onProfileChanged,
    );
    window.addEventListener(PURCHASE_FLOW_STATE_EVENT, this.onProfileChanged);
    window.addEventListener(PURCHASE_GRANTED_EVENT, this.onGranted);
  }

  disconnectedCallback() {
    this.handleClosed();
    window.removeEventListener(
      PURCHASE_OFFER_CHANGED_EVENT,
      this.onProfileChanged,
    );
    window.removeEventListener(
      PURCHASE_FLOW_STATE_EVENT,
      this.onProfileChanged,
    );
    window.removeEventListener(PURCHASE_GRANTED_EVENT, this.onGranted);
    super.disconnectedCallback();
  }

  createRenderRoot() {
    return this;
  }

  protected updated() {
    this.previewButton?.setAttribute(
      "aria-label",
      translateText("territory_patterns.title"),
    );
    if (!this.isActive) return;
    for (const button of this.querySelectorAll<HTMLElement>(
      "[data-pattern-offer]",
    )) {
      const id = patternProducts.find(
        (product) => product === button.dataset.patternOffer,
      );
      if (id === undefined || this.seenOffers.has(id)) continue;
      this.seenOffers.add(id);
      const analytics = getProductClientConfig(id).patternAnalytics;
      if (analytics) flashist_logEventAnalytics(analytics.offerShown);
    }
  }

  render() {
    if (!this.isActive) return html``;
    const products = verifiedPatternProducts();
    const patterns = Object.entries(this.cosmetics?.patterns ?? {})
      .filter(([name, pattern]) => name === pattern.name)
      .filter(([name]) => {
        if (canSelectPattern({ patternName: name }, products)) return true;
        const product = paidPatternProduct(name);
        return (
          product !== null &&
          PRODUCT_DEFINITIONS[product].saleEnabled &&
          canShowPatternOffers()
        );
      })
      .map(([, pattern]) => pattern);

    return html`
      <o-modal
        id="territoryPatternsModal"
        heading="${translateText("territory_patterns.title")}"
        @modal-close=${this.handleClosed}
      >
        <div class="flex flex-wrap gap-4 p-2 justify-center items-start">
          <pattern-button
            .pattern=${null}
            .onSelect=${() => this.selectPattern(null)}
          ></pattern-button>
          ${patterns.map((pattern) => {
            const productId = paidPatternProduct(pattern.name);
            const selectable = canSelectPattern(
              { patternName: pattern.name },
              products,
            );
            return html`
              <div
                class="flex flex-col items-center gap-1 max-w-[200px] text-center"
              >
                <pattern-button
                  .pattern=${pattern}
                  .locked=${!selectable}
                  .onSelect=${(p: PlayerPattern | null) =>
                    this.selectPattern(p)}
                ></pattern-button>
                ${productId === null
                  ? nothing
                  : selectable
                    ? html`<span
                        >${translateText(
                          "territory_patterns.offer.owned",
                        )}</span
                      >`
                    : this.renderOffer(productId)}
              </div>
            `;
          })}
        </div>
      </o-modal>
    `;
  }

  private currentOffer(id: PaymentProductId): PurchaseOffer {
    const snapshot = getPurchaseProfileSource()?.snapshot();
    return snapshot === undefined
      ? { kind: "checking" }
      : derivePurchaseOffer(id, snapshot, getProductCatalogPrice(id));
  }

  private renderOffer(id: PaymentProductId) {
    const offer = this.currentOffer(id);
    const coordinator = getPurchaseCoordinator();
    const flow = coordinator?.currentState(id) ?? "idle";
    const pending = ["logging_in", "preparing", "paying"].includes(flow);
    const otherPending = patternProducts.some(
      (product) =>
        product !== id &&
        ["logging_in", "preparing", "paying", "needs_tap"].includes(
          coordinator?.currentState(product) ?? "idle",
        ),
    );
    const price = getProductCatalogPrice(id);
    const canRetry = flow === "needs_tap" && price !== null;
    const canBuy =
      coordinator !== null &&
      !pending &&
      !otherPending &&
      (canRetry ||
        offer.kind === "buy" ||
        (offer.kind === "guest" && offer.canLogIn && offer.price !== null));
    const status =
      flow === "granted" || flow === "already_owned" || offer.kind === "owned"
        ? "territory_patterns.offer.confirming"
        : flow === "profile_unavailable"
          ? "citizenship_status.read_failed"
          : flow !== "idle"
            ? `purchase_flow.${flow}`
            : offer.kind === "checking"
              ? "citizenship_status.checking"
              : offer.kind === "read_failed"
                ? "citizenship_status.read_failed"
                : offer.kind === "cannot_verify" ||
                    offer.kind === "held_elsewhere"
                  ? `purchase_flow.${offer.kind}`
                  : offer.kind === "no_product" ||
                      price === null ||
                      (offer.kind === "guest" && !offer.canLogIn)
                    ? "territory_patterns.offer.unavailable"
                    : null;
    const needsRestart =
      flow === "profile_unavailable" || offer.kind === "read_failed";
    const canPurchaseNow =
      canBuy &&
      flow !== "granted" &&
      flow !== "already_owned" &&
      flow !== "earlier_purchase_pending" &&
      flow !== "held_elsewhere" &&
      flow !== "profile_unavailable" &&
      offer.kind !== "owned" &&
      offer.kind !== "held_elsewhere" &&
      offer.kind !== "cannot_verify" &&
      offer.kind !== "read_failed";

    return html`
      <p class="text-sm">
        ${translateText("territory_patterns.offer.description")}
      </p>
      ${status === null
        ? nothing
        : html`<p class="text-sm" role="status">${translateText(status)}</p>`}
      ${flow === "held_elsewhere" || offer.kind === "held_elsewhere"
        ? html`
            <a href=${TELEGRAM_CHANNEL_URL} target="_blank" rel="noopener"
              >${translateText("purchase_flow.contact_telegram")}</a
            >
            <a href=${VK_CHANNEL_URL} target="_blank" rel="noopener"
              >${translateText("purchase_flow.contact_vk")}</a
            >
          `
        : nothing}
      ${needsRestart
        ? html`<button
            class="rounded bg-white/10 px-2 py-2 text-white font-bold"
            @click=${this.restartProfile}
          >
            ${translateText("citizenship_status.restart")}
          </button>`
        : nothing}
      ${canPurchaseNow && price !== null
        ? html`
            <button
              class="rounded bg-blue-600 px-2 py-2 text-white font-bold"
              data-pattern-offer=${id}
              @click=${() => this.buy(id)}
            >
              ${translateText(
                offer.kind === "guest" && !canRetry
                  ? "citizenship_paid.login_and_buy_cta"
                  : "territory_patterns.purchase",
              )}
              — ${price}
            </button>
          `
        : nothing}
    `;
  }

  private readonly restartProfile = () => {
    if (this.isRestartInFlight) return;
    let storage: Storage | null = null;
    try {
      storage = window.sessionStorage;
    } catch {
      // Private mode may block storage, but the restart still works.
    }
    this.isRestartInFlight = restartAfterProfileReadFailure({
      isOnStartScreen,
      reload: () => FlashistFacade.instance.reloadApp(),
      storage,
    });
  };

  private buy(id: PaymentProductId) {
    if (!this.isActive || getProductCatalogPrice(id) === null) return;
    const coordinator = getPurchaseCoordinator();
    const analytics = getProductClientConfig(id).patternAnalytics;
    if (coordinator === null || analytics === undefined) return;
    this.requestedProduct = id;
    void coordinator.requestPurchase({
      productId: id,
      tapElementId: analytics.tap,
    });
  }

  public async open() {
    this.isActive = true;
    this.seenOffers.clear();
    this.updateSelection();
    await this.updateComplete;
    if (!this.isActive) return;
    this.modalEl?.open();
    await this.refresh();
  }

  public close() {
    this.handleClosed();
    this.modalEl?.close();
  }

  private readonly handleClosed = () => {
    this.isActive = false;
    for (const id of patternProducts)
      getPurchaseCoordinator()?.surfaceClosed(id);
    this.requestedProduct = null;
  };

  private selectPattern(pattern: PlayerPattern | null) {
    if (
      pattern !== null &&
      (this.cosmetics?.patterns[pattern.name]?.pattern !==
        pattern.patternData ||
        !canSelectPattern(
          {
            patternName: pattern.name,
            patternColorPaletteName: pattern.colorPalette?.name,
          },
          verifiedPatternProducts(),
        ))
    ) {
      this.updateSelection();
      return;
    }
    this.userSettings.setSelectedColor(undefined);
    this.userSettings.setSelectedPatternName(
      pattern === null ? undefined : `pattern:${pattern.name}`,
    );
    const productId =
      pattern === null ? null : paidPatternProduct(pattern.name);
    if (productId !== null) {
      const analytics = getProductClientConfig(productId).patternAnalytics;
      if (analytics) flashist_logEventAnalytics(analytics.selected);
    }
    this.updateSelection();
    this.close();
  }

  public async refresh() {
    this.updateSelection();
    this.cosmetics = await fetchCosmetics();
    this.updateSelection();
  }

  private updateSelection() {
    if (this.previewButton !== null) {
      const selectedPattern = this.userSettings.getSelectedPatternName(
        this.cosmetics,
        verifiedPatternProducts(),
      );
      render(
        renderPatternPreview(selectedPattern ?? DefaultPattern, 48, 48),
        this.previewButton,
      );
    }
    this.requestUpdate();
  }
}
