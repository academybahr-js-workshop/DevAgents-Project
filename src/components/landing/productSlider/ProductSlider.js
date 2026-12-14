import { html } from "../../../package/events/index.js";
import { useNavigation } from "../../../package/router/router.js";
import { AppSlider, AppSliderItem } from "../../../package/slider/AppSlider.js";

export const ProductCard = ({ product }) => {
    const navigation = useNavigation();

    return html`
      <article class="product-card">
        <div class="product-image-wrap">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          ${product.badge ? html`<span class="product-badge">${product.badge}</span>` : ""}
          <button
            class="product-favorite"
            type="button"
            aria-label="افزودن به علاقه‌مندی‌ها"
            aria-pressed="false"
            onclick=${(event, button) => {
              const active = button.classList.toggle("is-favorite");
              button.setAttribute("aria-pressed", String(active));
            }}
          >
            <span aria-hidden="true">♡</span>
          </button>
          <button
            class="quick-view"
            type="button"
            onclick=${() => navigation("/product-list")}>
          مشاهده محصول</button>
        </div>

        <div class="product-info">
          <span class="product-category">${product.category ?? ""}</span>
          <h3>${product.name}</h3>
          <div class="product-price">
            <strong>${product.price}</strong>
            <span>تومان</span>
          </div>
        </div>
      </article>
    `;
};

export const ProductSlider = ({ id, title, products = [] }) => {
    const navigation = useNavigation();

    const items = products.map((product) => AppSliderItem({
        className: "product-slide-item",
        children: ProductCard({ product })
    })).join("");

    return html`
      <section class="product-section" id="${id}">
        <div class="section-heading">
          <h2>${title}</h2>
          <a
            class="section-more"
            href="#/product-list"
            onclick=${(event) => {
              event.preventDefault();
              navigation("/product-list");
            }}
          >مشاهده بیشتر <span>›</span></a>
        </div>

        ${AppSlider({
          sliderName: `${id}-slider`,
          children: items,
          itemLength: products.length,
          step: 1,
          gap: 16,
          variant: "products",
          viewCount: 4,
          showCounter: false
        })}
      </section>
    `;
};
