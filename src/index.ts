/**
 * Base class for Web Components with automated shadow DOM and styling.
 */
export class BaseComponent extends HTMLElement {
  #updateQueued = false;

  /**
   * Registers the component in the CustomElementRegistry.
   * @param {string} tag - The HTML tag name (e.g., 'my-component').
   * @returns {T} The class constructor.
   */
  static define<T extends typeof BaseComponent>(this: T, tag: string): T {
    // Check if window exists to support SSR environments lightly
    if (typeof customElements !== "undefined" && !customElements.get(tag)) {
      customElements.define(tag, this);
    }
    return this;
  }

  constructor() {
    super();
  }

  /**
   * Automatically triggered when an observed attribute changes.
   */
  attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    if (oldValue !== newValue) {
      this.#requestUpdate();
    }
  }

  /**
   * Debounces the update to avoid multiple renders in the same frame.
   */
  #requestUpdate(): void {
    if (this.#updateQueued) return;
    this.#updateQueued = true;

    // Schedule update for the next microtask
    Promise.resolve().then(() => {
      this.update();
      this.#updateQueued = false;
    });
  }

  /**
   * core rendering logic.
   */
  protected update(): void {
    const root = (this.shadowRoot ?? this) as HTMLElement;

    // We wipe the root to re-render.
    // Note: For complex apps, a diffing library (like lit-html) is better here.
    root.innerHTML = "";

    const stylesContent = this.styles().trim();

    if (stylesContent) {
      if (this.shadowRoot && "adoptedStyleSheets" in Document.prototype) {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(stylesContent);
        this.shadowRoot.adoptedStyleSheets = [sheet];
      } else {
        // Fallback using @scope for light DOM or browsers without adoptedStyleSheets
        const styleTag = `<style>${this.shadowRoot ? stylesContent : `@scope { ${stylesContent} }`}</style>`;
        root.insertAdjacentHTML("afterbegin", styleTag);
      }
    }

    root.insertAdjacentHTML("beforeend", this.render());
  }

  enableShadow(options: ShadowRootInit = { mode: "open" }): void {
    if (!this.shadowRoot) this.attachShadow(options);
  }

  /**
   * Returns the CSS styles. Override this method.
   * @returns {string}
   */
  styles(): string {
    return "";
  }

  /**
   * Returns the HTML template. Override this method.
   * @returns {string}
   */
  render(): string {
    return "";
  }

  connectedCallback(): void {
    this.update();
  }
}

/**
 * Template literal tag for CSS syntax highlighting.
 * @param {TemplateStringsArray} strings
 * @param {...any} values
 * @returns {string}
 */
export const css = (
  strings: TemplateStringsArray,
  ...values: unknown[]
): string => String.raw({ raw: strings }, ...values);

/**
 * Template literal tag for HTML syntax highlighting.
 * @param {TemplateStringsArray} strings
 * @param {...any} values
 * @returns {string}s
 */
export const html = (
  strings: TemplateStringsArray,
  ...values: unknown[]
): string => String.raw({ raw: strings }, ...values);
