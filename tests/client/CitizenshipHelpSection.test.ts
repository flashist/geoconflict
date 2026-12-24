/**
 * @jest-environment jsdom
 */
// The Instructions link opens the citizenship explainer.
jest.mock("../../src/client/Utils", () => ({
  translateText: jest.fn((key: string) => key),
}));
import { CitizenshipHelpSection } from "../../src/client/CitizenshipHelpSection";

async function mount(): Promise<CitizenshipHelpSection> {
  const section = new CitizenshipHelpSection();
  document.body.appendChild(section);
  for (let i = 0; i < 4; i++) {
    await Promise.resolve();
  }
  await section.updateComplete;
  return section;
}

/** A stand-in for the real <citizenship-explainer-modal> in the page. */
function appendExplainer(): jest.Mock {
  const modal = document.createElement("citizenship-explainer-modal");
  const show = jest.fn();
  Object.assign(modal, { show });
  document.body.appendChild(modal);
  return show;
}

describe("CitizenshipHelpSection (task 0301)", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
    jest.clearAllMocks();
  });

  it("is registered as <citizenship-help-section>", () => {
    expect(customElements.get("citizenship-help-section")).toBe(
      CitizenshipHelpSection,
    );
  });

  it("shows the title, the line, the link and its separator", async () => {
    const section = await mount();

    expect(section.textContent).toContain("help_modal.citizenship_title");
    expect(section.textContent).toContain("help_modal.citizenship_desc");
    expect(section.textContent).toContain("citizenship_explainer.link");
    expect(section.querySelector("hr")).not.toBeNull();
  });

  it("the link opens the explainer with the Instructions source", async () => {
    const show = appendExplainer();
    const section = await mount();

    (section.querySelector("#citizenship-help-link") as HTMLElement).click();

    expect(show).toHaveBeenCalledTimes(1);
    expect(show).toHaveBeenCalledWith({ source: "Instructions" });
  });
});
