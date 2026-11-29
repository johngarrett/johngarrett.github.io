import { html, type DOMElement } from "../utils";
import { css } from "../utils/css";

// how do imported elements work?
export const TestElement: DOMElement = {
  html: html`
    <div class="h-flex w-100">
      <p>Leading Text</p>
      <p>Trailing Text</p>
    </div>
  `,
  style: css`
    .h-flex {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
    }

    .w-100 {
      width: 100%;
    }
  `,
};
