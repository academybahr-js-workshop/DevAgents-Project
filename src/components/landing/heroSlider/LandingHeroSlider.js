import { html } from "../../../package/events/index.js";
import { AppSlider, AppSliderItem } from "../../../package/slider/AppSlider.js";

export const LandingHeroSlider = () => {
    const heroSliderData = [
        { id: 1, image: "./src/assets/photos/slider/f7a20a4ec15036874bc0888ae6d21bb570ec0db7.jpg" },
        { id: 2, image: "./src/assets/photos/landing/hero-slider/01.png" },
        { id: 3, image: "./src/assets/photos/landing/hero-slider/02.png" }
    ];

    const slidesMarkup = heroSliderData.map((slide) => AppSliderItem({
        cardWidth: "100%",
        className: "hero-slide-item",
        children: html`
          <article class="hero-visual">
            <img class="hero-image" src="${slide.image}" alt="کالکشن شماره ${slide.id}">
          </article>
        `
    })).join("");

    return AppSlider({
        sliderName: "landing-hero-slider",
        children: slidesMarkup,
        itemLength: heroSliderData.length,
        step: 1,
        gap: 0,
        variant: "hero",
        viewCount: 1
    });
};
