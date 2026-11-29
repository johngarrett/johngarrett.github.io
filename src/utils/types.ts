import type { CSSString } from "./css";
import { html } from "./html";

export type DOMElement = {
  html: HTMLString;
  style?: CSSString;
  // script
};

export const render = (element: DOMElement) => {
  if (element.style !== undefined) {
    return html`
      <style>
        ${element.style}
      </style>
      ${element.html}
    `;
  } else {
    return element.html;
  }
};

export type Renderable = {
  render: () => HTMLString;
  path: string; // path to save and access
};

export type HTMLString = string;
export type MarkdownString = string;
