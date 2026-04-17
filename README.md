# @wc/base-component

A lightweight, reactive, and strictly typed base class for Web Components. Designed for performance with automatic attribute observation, debounced rendering, and native CSS scoping.


## 🚀 Features
- Zero Dependencies: Pure Vanilla JS/TS.
- Auto-Reactive: Just define `static observedAttributes` and the component re-renders on change.
- Debounced Rendering: Prevents "flicker" by batching multiple attribute changes into a single render.
- Modern Styling: Support for `adoptedStyleSheets` with a fallback to `@scope`.
- Developer Friendly: Includes `html` and `css` template tags for syntax highlighting.

## installation 

```sh
pnpm add @wc/base-component
# npm
npm install @wc/base-component
# yarn
yarn add @wc/base-component 
```

## 🛠️ Usage

### Typescript Implementation

```ts
import { BaseComponent, html, css } from '@tu-usuario/base-component';

export class CardElement extends BaseComponent {
  // 1. Define attributes to watch
  static observedAttributes = ["title", "theme"];

  constructor() {
    super();
    this.enableShadow(); // Optional: defaults to open shadow DOM
  }

  // 2. Define your styles (Scoped)
  styles() {
    return css`
      :host { display: block; padding: 1rem; border-radius: 8px; }
      h2 { color: var(--text-color, indigo); }
    `;
  }

  // 3. Define your template
  render() {
    const title = this.getAttribute("title") ?? "Default Title";
    return html`<h2>${title}</h2>`;
  }
}

// 4. Register the component
MyCard.define("my-card");

// 5. Global typing for IntelliSense
declare global {
  interface Window {
    CardElement: typeof CardElement
  }
  
  interface HTMLElementTagNameMap {
    "my-card": MyCard;
  }
}
```

### JavaScript Implementation

If you are using plain JavaScript, you don't need the `declare global` block for the code to work, as JS is dynamic by nature.

```js
// enable type checking in file or add checkJs in jsconfig.json
// @ts-check 
// force type load 
/// <reference types="./path/to/types.d.ts" /> 
import { BaseComponent, html, css } from '@tu-usuario/base-component';

class MyJsComponent extends BaseComponent {
  static observedAttributes = ["label"];

  constructor() {
    super();
    this.enableShadow();
  }

  styles() {
    return css`button { background: #333; color: white; }`;
  }

  render() {
    return html`<button>${this.getAttribute("label")}</button>`;
  }
}

MyJsComponent.define("my-js-component");

```

Pro Tip for JS Users: To get autocompletation in VS Code for your custom tags, create a `types.d.ts` file in your project root and add the `declare global` block there.

```ts
declare global {
  interface Window {
    MyJsComponent: typeof MyJsComponent
  }
  
  interface HTMLElementTagNameMap {
    "my-card": MyJsComponent;
  }
}
```

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "checkJs": true,           /* Habilita la revisión de errores básica en archivos JS */
    "jsx": "preserve",         /* Útil si el usuario usa archivos .jsx o herramientas similares */
    "paths": {
      "@/*": ["./src/*"]       /* Ejemplo de alias si el usuario los usa */
    }
  },
  "include": [
    "src/**/*", 
    "**/*.d.ts"                /* IMPORTANTE: Para que VS Code lea tus tipos globales */
  ],
  "exclude": ["node_modules", "dist"]
}
```


## 🔧 Technical Details

### `BaseComponent` API

| Method                 | Description |
|------------------------|-------------|
| static define(tag)     | Registers the component in the customElements registry. Returns the class. |
| enableShadow(options?) | Attaches a Shadow Root. |
| render()               | (Override) Should return the HTML string for the component. |
| styles()               | (Override) Should return the CSS string for the component. |
| update()               | Triggers a manual re-render of the component. |

## Styling Behavior

- Shadow DOM: Uses `adoptedStyleSheets` for maximum performance in modern browsers.
- Light DOM: Uses `@scope` to ensure styles don't leak out of your component.

## 📄 License

[MIT](./LICENSE)
