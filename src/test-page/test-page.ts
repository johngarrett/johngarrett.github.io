import { htmlPage } from "../components";
import { html, render, type Renderable } from "../utils";
import { css } from "../utils/css";
import { TestElement } from "./elements";

const style = css`
  h1 {
    color: white;
    font-weight: bold;
  }

  .content {
    margin: 0px 20px;
  }
`;

const content = html`
  <div class="content">
    <h1>Test Page</h1>
    ${render(TestElement)}
  </div>
`;

export const TestPage = (): Renderable => {
  return {
    path: "test-page.html",
    render: () =>
      htmlPage({
        params: {
          head: { title: "garrepi work" },
        },
        style,
        content,
      }),
  };
};
