import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";
import { openCitizenshipExplainer } from "./CitizenshipExplainer";
import { translateText } from "./Utils";

/**
 * The Citizenship section at the top of Instructions (task 0301): a title, one
 * line and a "What is citizenship?" link that opens the explainer popup above
 * Instructions. Kept out of HelpModal so it is testable on its own.
 */
@customElement("citizenship-help-section")
export class CitizenshipHelpSection extends LitElement {
  createRenderRoot() {
    return this;
  }

  private readonly onLinkTap = (): void => {
    openCitizenshipExplainer({ source: "Instructions" });
  };

  render() {
    return html`
      <div id="citizenship-help-section" class="flex flex-col items-center">
        <div class="text-center text-2xl font-bold mb-4">
          ${translateText("help_modal.citizenship_title")}
        </div>
        <p class="text-center mb-2">
          ${translateText("help_modal.citizenship_desc")}
        </p>
        <button
          id="citizenship-help-link"
          class="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors duration-200"
          @click=${this.onLinkTap}
        >
          ${translateText("citizenship_explainer.link")}
        </button>
      </div>
      <hr class="mt-6 mb-4" />
    `;
  }
}
