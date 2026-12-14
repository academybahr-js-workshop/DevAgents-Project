import { html } from "../../package/events/index.js";
import { useNavigation } from "../../package/router/router.js";

export const AppNavigation = ({ dataMap = [] }) => {
    const navigation = useNavigation();

    return html`
      <nav class="app-navigation">
        ${dataMap.map((item) => html`
          <button
            type="button"
            class="app-navigation-item"
            onclick=${() => navigation(item.link)}
          >${item.text}</button>
        `).join("")}
      </nav>
    `;
};
