import AppHeader from "../appHeader/AppHeader.js";
import { AppFooter } from "../footer/AppFooter.js";

const componentStyles = [
  "./src/components/logo/logo.css",
  "./src/components/appHeader/appHear.css",
  "./src/components/navigation/appNavigation.css",
  "./src/components/mainPagesLayout/mainPagesLayout.css",
  "./src/package/slider/appSlider.css",
  "./src/components/landing/heroSlider/landingHeroSlider.css",
  "./src/components/landing/productSlider/productSlider.css",
  "./src/pages/landing/landingPage.css",
  "./src/components/footer/appfooter.css"
];

const ensureComponentStyles = () => {
  if (typeof document === "undefined") return;
  componentStyles.forEach((href) => {
    const exists = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
      .some((link) => link.getAttribute("href") === href);
    if (!exists) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
    }
  });
};

export const MainPagesLayout = ({ children }) => {
  ensureComponentStyles();

  return `
    <div class="app-shell">
      ${AppHeader()}
      <main class="main-pages-container">
        <div class="main-pages-holder">${children}</div>
      </main>
      ${AppFooter()}
    </div>
  `;
};
