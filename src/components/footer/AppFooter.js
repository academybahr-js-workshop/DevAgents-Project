import { Logo } from "../logo/Logo.js";

export const AppFooter = () => `
  <footer class="app-footer">
    <div class="footer-holder">
      <div class="footer-brand">
        <div class="footer-logo">${Logo({})}</div>
        <p>
          انتخابی ساده برای استایلی که خودت هستی.
          با تولید سادگی نامفهوم از صنعت چاپ و با
          استفاده از طراحان گرافیک است.
        </p>
      </div>

      <div class="footer-column">
        <b>درباره ما و محصولات</b>
        <a href="#/product-list">تنوع محصولات</a>
        <a href="#/about">درباره ما</a>
        <a href="#/articles">مقالات</a>
      </div>

      <div class="footer-column">
        <b>راهنمای خرید</b>
        <a href="#/shipping">ارسال سفارش</a>
        <a href="#/returns">شرایط بازگشت</a>
        <a href="#/faq">پرسش‌های متداول</a>
      </div>

      <div class="footer-column">
        <b>خدمات مشتریان</b>
        <a href="#/contact">تماس با ما</a>
        <a href="#/support">پشتیبانی</a>
        <a href="#/privacy">حریم خصوصی</a>
      </div>

      <div class="footer-social-image">
        <img src="./src/assets/photos/footer-logo.svg" alt="لوگوی برند">
      </div>
    </div>

    <div class="footer-bottom">
      <div class="footer-social-links">
        <a href="#" aria-label="Instagram" title="Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="6.8" r="1.1" fill="currentColor"/></svg>
        </a>
        <a href="#" aria-label="Telegram" title="Telegram">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 4-3.2 16-6.1-4.6-3.2 3 .6-5.8L19 6.2 7.1 12.9 3 11.5 21 4Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>
        </a>
        <a href="#" aria-label="WhatsApp" title="WhatsApp">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 11.7a8.3 8.3 0 0 1-12.2 7.4L3 20l1-4.8a8.3 8.3 0 1 1 16.3-3.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.7 7.7c.3-.4.7-.4 1 0l1 1.5c.2.3.1.6-.2.9l-.5.5c.6 1.2 1.5 2.1 2.7 2.7l.5-.6c.2-.3.5-.3.8-.1l1.5.9c.3.2.4.5.2.8-.4.7-1.1 1-1.9.8-2.8-.6-5.5-3.3-6.1-6.1-.2-.7.3-1.2 1-1.3Z" fill="currentColor"/></svg>
        </a>
        <a href="#" aria-label="Pinterest" title="Pinterest">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10 19c.8-1.7 1.1-3.2 1.5-4.8-.3-.6-.5-1.2-.4-2 .2-1.5 1.1-2.5 2.3-2.5 1 0 1.5.8 1.3 1.8-.2 1.1-.7 2.4-1 3.5-.2.9.3 1.6 1.2 1.6 1.5 0 2.6-1.9 2.6-4.2 0-2.1-1.4-3.6-3.9-3.6-2.8 0-4.6 2.1-4.6 4.4 0 .8.2 1.5.7 2 .2.2.2.3.1.6l-.2.8c-.1.3-.3.4-.6.3-1.2-.5-1.8-1.8-1.8-3.3 0-2.5 2.1-5.5 6.4-5.5 3.4 0 5.7 2.5 5.7 5.2 0 3.6-2 6.3-5 6.3-1 0-2-.6-2.3-1.2L11 21" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>
        </a>
      </div>
      <span>تمامی حقوق متعلق به برند شما می‌باشد</span>
    </div>
  </footer>
`;
