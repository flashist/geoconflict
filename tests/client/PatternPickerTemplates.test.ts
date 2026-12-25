/**
 * @jest-environment jsdom
 */
import fs from "fs";
import path from "path";
import { bindPatternPickerVisibility } from "../../src/client/ProductClientConfig";
import { setStartScreenControlsHidden } from "../../src/client/StartScreenControls";
import { FlashistFacade } from "../../src/client/flashist/FlashistFacade";

jest.mock("gameanalytics");

const client = path.resolve(__dirname, "../../src/client");
const resources = path.resolve(__dirname, "../../resources");

function template(name: string): Document {
  return new DOMParser().parseFromString(
    fs.readFileSync(path.join(client, name), "utf-8"),
    "text/html",
  );
}

describe("territory pattern picker entry points", () => {
  afterEach(() => jest.restoreAllMocks());

  it.each(["index.html", "yandex-games_iframe.html"])(
    "%s hides the whole picker before boot and respects the gate on return",
    (name) => {
      const page = template(name);
      const buttons = page.querySelectorAll(
        "#territory-patterns-input-preview-button",
      );
      expect(buttons).toHaveLength(1);
      const picker = page.getElementById("territory-patterns-picker")!;
      expect(buttons[0].closest("territory-patterns-modal")).toBe(picker);
      expect(picker.hidden).toBe(true);
      expect(picker?.closest(".container__row")).not.toBeNull();
      expect(picker?.closest("[style*='display: none']")).toBeNull();
      expect(picker?.closest(".hidden, .flashist-hide")).toBeNull();
      expect(page.getElementById("license-credits")).not.toBeNull();
      const facade = Object.assign(Object.create(FlashistFacade.prototype), {
        yaGamesAvailable: true,
        yandexSdkPlayerObject: { isAuthorized: () => false },
      });
      jest.spyOn(FlashistFacade, "instance", "get").mockReturnValue(facade);
      for (const value of [undefined, "disabled", "enabled"]) {
        facade.yandexExperimentFlags = { territory_patterns_purchase_ui: value };
        bindPatternPickerVisibility(picker);
        expect(picker.hidden).toBe(value !== "enabled");
        setStartScreenControlsHidden(true, page);
        expect(picker.classList.contains("hidden")).toBe(true);
        setStartScreenControlsHidden(false, page);
        expect(picker.classList.contains("hidden")).toBe(false);
        expect(picker.hidden).toBe(value !== "enabled");
      }
      facade.yaGamesAvailable = false;
      bindPatternPickerVisibility(picker);
      expect(picker.hidden).toBe(true);
    },
  );

  it("keeps the other legacy controls hidden in Yandex", () => {
    const page = template("yandex-games_iframe.html");
    for (const tag of ["token-login", "flag-input", "username-input"]) {
      const control = page.querySelector<HTMLElement>(tag);
      expect(control?.style.display).toBe("none");
    }
  });

  it("publishes attribution in both languages and with the original asset data", () => {
    for (const language of ["ru", "en"]) {
      const labels = JSON.parse(
        fs.readFileSync(
          path.join(resources, "lang", language + ".json"),
          "utf-8",
        ),
      );
      expect(labels.main.license_text).toContain("OpenFront");
      expect(labels.main.license_text).toContain("CC BY-SA 4.0");
      expect(labels.territory_patterns.title).toBeTruthy();
    }
    const notice = fs.readFileSync(path.join(resources, "LICENSE"), "utf-8");
    for (const name of [
      "stripes_v",
      "stripes_h",
      "checkerboard",
      "diagonal",
      "mountain_ridge",
      "circuit_board",
    ]) {
      expect(notice).toContain(name);
    }
    expect(notice).toContain("OpenFront LLC");
    expect(notice).toContain("CC BY-SA 4.0");
    expect(notice).toContain("creativecommons.org/licenses/by-sa/4.0/");
  });
});
