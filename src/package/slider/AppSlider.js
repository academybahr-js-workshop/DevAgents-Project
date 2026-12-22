
import { html } from "../events/index.js";

const getViewCount = (variant, desktopCount) => {
  if (variant === "hero") return 1;

  if (window.matchMedia("(max-width: 760px)").matches) return 1;
  if (window.matchMedia("(max-width: 1100px)").matches) return 3;

  return desktopCount;
};

const getSlider = (sliderName) => {
  return [...document.querySelectorAll(".app-slider[data-slider]")]
    .find(slider => slider.dataset.slider === sliderName);
};

const syncSlider = (slider, position) => {
  if (!slider) return;

  const variant = slider.dataset.variant || "products";
  const itemLength = Number(slider.dataset.itemLength) || 0;
  const desktopCount = Number(slider.dataset.desktopCount) || 4;
  const gap = Number(slider.dataset.gap) || 0;

  const viewCount = getViewCount(variant, desktopCount);
  const maxPosition = Math.max(0, itemLength - viewCount);

  const currentPosition = Math.min(
    Math.max(0, position),
    maxPosition
  );

  slider.dataset.position = currentPosition;
  slider.dataset.viewCount = viewCount;

  slider.style.setProperty("--slider-view-count", viewCount);

  const gallery = slider.querySelector(".app-slider-gallery");

  if (gallery) {
    const translate = currentPosition * (100 / viewCount);
    const gapOffset = currentPosition * gap;

    gallery.style.transform =
      `translateX(calc(${translate}% + ${gapOffset}px))`;
  }

  slider.querySelectorAll("[data-slider-prev]").forEach(button => {
    button.disabled = currentPosition === 0;
  });

  slider.querySelectorAll("[data-slider-next]").forEach(button => {
    button.disabled = currentPosition >= maxPosition;
  });

  slider.querySelectorAll("[data-slider-dot]").forEach(dot => {
    const active = Number(dot.dataset.sliderDot) === currentPosition;

    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-current", String(active));
  });

  const counter = slider.querySelector("[data-slider-counter]");

  if (counter) {
    counter.textContent =
      `${String(currentPosition + 1).padStart(2, "0")} / ${String(maxPosition + 1).padStart(2, "0")}`;
  }
};

let resizeInstalled = false;

const installResize = () => {
  if (resizeInstalled || typeof window === "undefined") return;

  resizeInstalled = true;

  let timer;

  window.addEventListener("resize", () => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      document.querySelectorAll(".app-slider[data-slider]")
        .forEach(slider => {
          syncSlider(
            slider,
            Number(slider.dataset.position) || 0
          );
        });
    }, 100);
  });
};

export const AppSliderItem = ({
  children,
  cardWidth,
  className = ""
}) => html`
    <div
        class="app-slider-item ${className}"
        style="${cardWidth ? `--app-slider-card-width:${cardWidth};` : ""}"
    >
        ${children}
    </div>
`;

export const AppSlider = ({
  leftBtnClass = "",
  rightBtnClass = "",
  children = "",
  sliderName = "app-slider",
  itemLength = 1,
  variant = "products",
  viewCount = 4,
  step,
  moveNumber,
  viewGap,
  gap,
  showCounter = false
}) => {

  installResize();

  const sliderGap = Math.max(0, Number(gap ?? viewGap ?? 16));
  const desktopCount = Math.max(1, Number(viewCount) || 4);

  const initialViewCount = getViewCount(variant, desktopCount);

  const maxPosition = Math.max(
    0,
    Number(itemLength) - initialViewCount
  );

  const requestedStep = Number(step ?? moveNumber ?? 1);

  const moveStep = requestedStep > 10
    ? 1
    : Math.max(1, requestedStep || 1);

  const getPosition = () => {
    return Number(getSlider(sliderName)?.dataset.position) || 0;
  };

  const moveTo = (position) => {
    syncSlider(getSlider(sliderName), position);
  };

  const previous = () => {
    moveTo(getPosition() - moveStep);
  };

  const next = () => {
    moveTo(getPosition() + moveStep);
  };

  const goTo = (index) => {
    moveTo(index);
  };

  const dots = variant === "hero"
    ? Array.from({ length: Number(itemLength) }, (_, index) => html`
            <button
                type="button"
                class="app-slider-dot ${index === 0 ? "is-active" : ""}"
                data-slider-dot="${index}"
                onclick=${() => goTo(index)}
                aria-label="رفتن به اسلاید ${index + 1}"
                aria-current="${index === 0}"
            ></button>
        `).join("")
    : "";
  return html`
        <div
            class="app-slider app-slider-${variant}"
            data-slider="${sliderName}"
            data-variant="${variant}"
            data-item-length="${Number(itemLength) || 0}"
            data-desktop-count="${desktopCount}"
            data-gap="${sliderGap}"
            data-position="0"
            data-view-count="${initialViewCount}"
            style="
                --slider-gap:${sliderGap}px;
                --slider-view-count:${initialViewCount};
            "
        >

            <div class="app-slider-container">
                <div
                    class="app-slider-gallery"
                    data-transition="${sliderName}"
                >
                    ${children}
                </div>
            </div>


            ${variant === "hero" ? html`
                <div class="app-slider-controls hero-slider-controls">

                    <div class="app-slider-dots">
                        ${dots}
                    </div>

                    <div class="app-slider-arrows">

                        <button
                            type="button"
                            class="app-slider-arrow ${leftBtnClass}"
                            data-slider-prev
                            onclick=${previous}
                            aria-label="اسلاید قبلی"
                            disabled
                        >‹</button>

                        <button
                            type="button"
                            class="app-slider-arrow ${rightBtnClass}"
                            data-slider-next
                            onclick=${next}
                            aria-label="اسلاید بعدی"
                            ${maxPosition === 0 ? "disabled" : ""}
                        >›</button>

                    </div>
                </div>

            ` : html`
                <div class="app-slider-controls product-slider-controls">

                    ${showCounter ? html`
                        <span class="app-slider-counter" data-slider-counter>
                            01 / ${String(maxPosition + 1).padStart(2, "0")}
                        </span>
                    ` : ""}

                    <button
                        type="button"
                        class="app-slider-arrow app-slider-prev ${leftBtnClass}"
                        data-slider-prev
                        onclick=${previous}
                        aria-label="محصولات قبلی"
                        disabled
                    >‹</button>

                    <button
                        type="button"
                        class="app-slider-arrow app-slider-next ${rightBtnClass}"
                        data-slider-next
                        onclick=${next}
                        aria-label="محصولات بعدی"
                        ${maxPosition === 0 ? "disabled" : ""}
                    >›</button>

                </div>
            `}

        </div>
    `;
};
