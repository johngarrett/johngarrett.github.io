import { render, type HTMLString } from "../utils";
import type { CSSString } from "../utils/css";
import { head, type HeadParams } from "./head";
import { navbar, type NavBarParams } from "./navbar";

type HTMLPageParams = {
  params: { head: HeadParams; navbar?: NavBarParams };
  content: HTMLString;
  /**
   * optional classname for body
   */
  bodyClass?: string;
  scripts?: string[];
  style?: CSSString;
  styleLinks?: string[]; // or type Renderable, inject a CSS style sheet and render it with the html page
  /**
   * file name for stylesheet
   */
  styleSheets?: string;
};

export const htmlPage = ({
  params,
  content,
  scripts,
  styleLinks,
  style,
  bodyClass,
}: HTMLPageParams): HTMLString => {
  return `
  <!DOCTYPE html>
  <html lang="en">
    ${head({ ...params.head, extraLinks: styleLinks })}
    ${style ? `<style>${style}</style>` : ""}
    <body class="${bodyClass ?? ""}">
      ${params.navbar ? render(navbar(params.navbar)) : ""}
      <main>
        ${content}
      </main>
      ${scripts?.map((src) => `<script type="module" src="${src}"></script>`).join("\n") ?? ""}
    </body>
  </html>
  `;
};
