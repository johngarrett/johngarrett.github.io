import { html, type DOMElement } from "../utils";
import { css } from "../utils/css";

export type NavBarParams = {
  title: string;
};

export const style = css`
  .navbar {
    position: sticky;
    z-index: 100;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background: white;
  }

  .navbar-container {
    max-width: 1200px;
    display: flex;
    align-items: center;
    padding: 1rem 2rem;
    box-sizing: border-box;
  }

  .navbar-links {
    display: flex;
    gap: 2rem;
    list-style: none;
  }

  .navbar a {
    color: inherit;
    text-decoration: none;
    position: relative;
  }

  .navbar {
    /*box-shadow: 0 2px 15px rgba(0, 0, 0, 0.05);*/
    border-bottom: solid;
    border-width: 2px;
  }
`;

export const navbar = (params: NavBarParams): DOMElement => {
  return {
    html: html`
      <div class="navbar">
        <div class="navbar-container">
          <nav class="navbar-links">
            <a href="/"> Home </a>
            <a class="bold"> ${params.title} </a>
          </nav>
        </div>
      </div>
    `,
    style,
  };
};
