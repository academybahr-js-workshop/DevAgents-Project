import { html } from "../../package/events/index.js";
import { useNavigation } from "../../package/router/router.js";
import { Logo } from "../logo/Logo.js";

const AppHeader = () => {
  const navigation = useNavigation();
  if (typeof document !== "undefined") {
    let savedTheme = null;
    try { savedTheme = localStorage.getItem("clothes-shop-theme"); } catch (_) { }
    const initialTheme = savedTheme || (document.body.classList.contains("dark") ? "dark" : "light");
    document.documentElement.dataset.theme = initialTheme;
    document.body.classList.toggle("dark", initialTheme === "dark");
  }

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    document.body.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("clothes-shop-theme", next);
    } catch (_) { }

    const icon = document.querySelector("[data-theme-toggle] .theme-icon");
    if (icon) icon.textContent = next === "dark" ? "☀" : "☾";
  };

  const goHome = () => navigation("/");
  const goProducts = () => navigation("/product-list");

  return html`
    <header class="app-header">
      <div class="header-holder">
        <div class="header-top">
          <div class="header-actions">
            <button class="login-btn" type="button" onclick=${() => navigation("/login")}>
              ورود / ثبت نام
            </button>
          </div>

          <label class="header-search">
            <input type="search" placeholder="نام لباس، برند یا ..." aria-label="جستجوی محصولات">
            <svg class="header-search-icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" fill="none" stroke="currentColor" stroke-width="1.8"/>
              <path d="m16 16 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </label>

          <div class="header-brand">${Logo({ onClick: goHome })}</div>
        </div>

        <div class="header-bottom">
          <div class="header-utilities">
            <button class="header-icon-btn" type="button" aria-label="علاقه‌مندی‌ها">
              <span class="header-symbol" aria-hidden="true">♡</span>
            </button>
            <button class="header-icon-btn" type="button" aria-label="سبد خرید">
              <img src="./src/assets/shopping-basket-line.svg" alt="">
            </button>
            <button class="header-icon-btn theme-toggle" type="button" data-theme-toggle
              onclick=${toggleTheme} aria-label="تغییر تم">
              <span class="theme-icon" aria-hidden="true">${document.documentElement.dataset.theme === "dark" ? "☀" : "☾"}</span>
            </button>
            <button class="mobile-menu-btn" type="button" aria-label="باز کردن منو"
              aria-expanded="false"
              onclick=${(event, button) => {
      const nav = document.querySelector(".header-nav");
      const isOpen = nav?.classList.toggle("is-open") ?? false;
      button.setAttribute("aria-expanded", String(isOpen));
    }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </button>
          </div>

          <nav class="header-nav">
            <div class="nav-links">
              <a href="#/" onclick=${(event) => { event.preventDefault(); goHome(); }}>صفحه اصلی</a>
              <a href="#/product-list" onclick=${(event) => { event.preventDefault(); goProducts(); }}>زنانه</a>
              <a href="#/product-list" onclick=${(event) => { event.preventDefault(); goProducts(); }}>مردانه</a>
              <a href="#new-arrivals" onclick=${(event) => { event.preventDefault(); document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" }); }}>جدیدترین ها</a>
              <a href="#latest-products" onclick=${(event) => { event.preventDefault(); document.getElementById("latest-products")?.scrollIntoView({ behavior: "smooth" }); }}>فروش ویژه</a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  `;
};

export default AppHeader;
