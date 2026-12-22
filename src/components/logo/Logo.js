import { html } from "../../package/events/index.js";

export const Logo = ({ onClick, className = "" } = {}) => html`
  <button
    type="button"
    class="logo ${className}"
    onclick=${() => onClick?.()}
    aria-label="بازگشت به خانه"
  >
    <img
      src="./src/assets/icons/image.png"
      class="logo-image"
      alt="لوگو"
      width="40"
      height="40"
    >
  </button>
`;
