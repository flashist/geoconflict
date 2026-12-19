import { html, LitElement, render } from "lit";
import { customElement, query, state } from "lit/decorators.js";
import { Cosmetics, DefaultPattern } from "../core/CosmeticSchemas";
import { UserSettings } from "../core/game/UserSettings";
import { canSelectPattern } from "../core/PatternAccess";
import { PlayerPattern } from "../core/Schemas";
import "./components/PatternButton";
import { renderPatternPreview } from "./components/PatternButton";
import { fetchCosmetics, verifiedPatternProducts } from "./Cosmetics";
import { PURCHASE_OFFER_CHANGED_EVENT } from "./PurchaseOffer";
import { translateText } from "./Utils";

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

  private readonly onProfileChanged = () => this.updateSelection();

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener(
      PURCHASE_OFFER_CHANGED_EVENT,
      this.onProfileChanged,
    );
  }

  disconnectedCallback() {
    window.removeEventListener(
      PURCHASE_OFFER_CHANGED_EVENT,
      this.onProfileChanged,
    );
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
  }

  render() {
    if (!this.isActive) return html``;
    const products = verifiedPatternProducts();
    const patterns = Object.entries(this.cosmetics?.patterns ?? {})
      .filter(
        ([name, pattern]) =>
          name === pattern.name &&
          canSelectPattern({ patternName: name }, products),
      )
      .map(([, pattern]) => pattern);

    return html`
      <o-modal
        id="territoryPatternsModal"
        heading="${translateText("territory_patterns.title")}"
        @modal-close=${() => (this.isActive = false)}
      >
        <div class="flex flex-wrap gap-4 p-2 justify-center items-start">
          <pattern-button
            .pattern=${null}
            .onSelect=${() => this.selectPattern(null)}
          ></pattern-button>
          ${patterns.map(
            (pattern) => html`
              <pattern-button
                .pattern=${pattern}
                .onSelect=${(p: PlayerPattern | null) => this.selectPattern(p)}
              ></pattern-button>
            `,
          )}
        </div>
      </o-modal>
    `;
  }

  public async open() {
    this.isActive = true;
    this.updateSelection();
    await this.updateComplete;
    if (!this.isActive) return;
    this.modalEl?.open();
    await this.refresh();
  }

  public close() {
    this.isActive = false;
    this.modalEl?.close();
  }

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
