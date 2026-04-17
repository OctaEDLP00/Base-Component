import { expect, describe, it, beforeEach } from "vitest";
import { BaseComponent, html, css } from "../src/index.js";

// Componente de prueba
class TestElement extends BaseComponent {
  static observedAttributes = ["data-test"];

  constructor() {
    super();
    this.enableShadow();
  }

  styles() {
    return css`
      h1 {
        color: red;
      }
    `;
  }

  render() {
    const val = this.getAttribute("data-test") ?? "default";
    return html`<h1>${val}</h1>`;
  }
}

TestElement.define("test-element");

describe("BaseComponent", () => {
  let el: TestElement;

  beforeEach(() => {
    // Limpiar el body y crear una instancia nueva antes de cada test
    document.body.innerHTML = "";
    el = document.createElement("test-element") as TestElement;
    document.body.appendChild(el);
  });

  it("should render the initial content in shadow root", () => {
    const h1 = el.shadowRoot?.querySelector("h1");
    expect(h1).toBeDefined();
    expect(h1?.textContent).toBe("default");
  });

  it("should apply styles correctly via adoptedStyleSheets or style tag", () => {
    const shadowRoot = el.shadowRoot;
    // En happy-dom, verificamos si hay una etiqueta style o hojas de estilo
    const hasStyles =
      shadowRoot?.adoptedStyleSheets.length! > 0 ||
      shadowRoot?.querySelector("style") !== null;
    expect(hasStyles).toBe(true);
  });

  it("should be reactive and update when attribute changes", async () => {
    el.setAttribute("data-test", "updated-value");

    // Esperamos a la microtarea (el debouncing del #requestUpdate)
    await Promise.resolve();

    const h1 = el.shadowRoot?.querySelector("h1");
    expect(h1?.textContent).toBe("updated-value");
  });

  it("should use light DOM if shadow is not enabled", () => {
    class LightElement extends BaseComponent {
      render() {
        return html`<p>Light</p>`;
      }
    }
    LightElement.define("light-element");
    const lightEl = document.createElement("light-element");
    document.body.appendChild(lightEl);

    expect(lightEl.shadowRoot).toBeNull();
    expect(lightEl.innerHTML).toContain("Light");
  });
});
