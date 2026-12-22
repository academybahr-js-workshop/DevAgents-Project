import { MainPagesLayout } from "../../components/mainPagesLayout/MainPagesLayout.js";
import { html } from "../../package/events/index.js";
import { useNavigation } from "../../package/router/router.js";
import { LandingHeroSlider, ProductSlider } from "../../components/landing/index.js";

const newArrivals = [
  { image: "./src/assets/photos/landing/imageBox/01.png", name: "هودی سبز اورسایز", category: "زنانه / سویشرت", price: "۱,۸۹۰,۰۰۰" },
  { image: "./src/assets/photos/landing/imageBox/02.jpg", name: "کلاه بافت زمستانی", category: "اکسسوری", price: "۶۹۰,۰۰۰" },
  { image: "./src/assets/photos/landing/imageBox/03.png", name: "پلیور یقه‌گرد", category: "مردانه / بافت", price: "۱,۴۵۰,۰۰۰", badge: "جدید" },
  { image: "./src/assets/photos/landing/imageBox/04.png", name: "شلوار پارچه‌ای آزاد", category: "زنانه / شلوار", price: "۱,۲۹۰,۰۰۰" },
  { image: "./src/assets/photos/landing/imageBox/05.jpg", name: "کپ بیسبالی کلاسیک", category: "اکسسوری", price: "۵۹۰,۰۰۰" },
];
const bestSellers = [
  { image: "./src/assets/photos/products/22.jpg", name: "تاپ مینیمال مشکی", category: "زنانه / تاپ", price: "۷۹۰,۰۰۰" },
  { image: "./src/assets/photos/landing/imageBox/03.png", name: "پلیور کلاسیک", category: "مردانه / بافت", price: "۱,۴۵۰,۰۰۰" },
  { image: "./src/assets/photos/products/11.jpg", name: "هودی روزمره", category: "زنانه / سویشرت", price: "۱,۸۹۰,۰۰۰" },
  { image: "./src/assets/photos/products/09.jpg", name: "هودی روزمره", category: "زنانه / سویشرت", price: "۱,۸۹۰,۰۰۰" },
  { image: "./src/assets/photos/products/07.jpg", name: "هودی روزمره", category: "زنانه / سویشرت", price: "۱,۸۹۰,۰۰۰" },
  { image: "./src/assets/photos/products/08.jpg", name: "هودی روزمره", category: "زنانه / سویشرت", price: "۱,۸۹۰,۰۰۰" },
  { image: "./src/assets/photos/products/03.jpg", name: "شلوار آزاد", category: "زنانه / شلوار", price: "۱,۲۹۰,۰۰۰" },
];

const LandingPage = () => {
  const navigation = useNavigation();

  const categoryLink = (image, label, className = "") => html`
    <a
        href="#/product-list"
        class="category-grid-item ${className}"
        onclick=${(e) => {
      e.preventDefault();
      navigation("/product-list");
    }}
    >
        <img src="${image}" alt="${label}">
        <span>${label}</span>
    </a>
`;

  const editorialPoster = html`
    <section class="landing-editorial-poster">
      <div class="landing-editorial-copy">
        <h2>استایل خودت رو پیدا کن و با اعتماد به نفس بدرخش.</h2>
        <p>ما جدیدترین مدل‌های زنانه و مردانه رو با ترکیبی از طراحی مد روز،
        متریال باکیفیت و راحتی بی‌نظیر برات آماده کردیم. با هر لباسی که انتخاب می‌کنی،
        جلوه‌ای تازه از خودت رو نشون بده چون مد یعنی اینکه خودت باشی، اما با استایل!</p>
        <button
          class="landing-editorial-button"
          onclick=${() => navigation("/product-list")}
        >مشاهده محصولات</button>
      </div>

      <div class="landing-editorial-image">
        <img
          src="./src/assets/photos/landing/imageBox/one.png"
          alt="رگال لباس‌های کالکشن"
        >
      </div>
    </section>
`;
  return MainPagesLayout({
    children: `
  <div class="landing-page">
    ${LandingHeroSlider()}
    ${ProductSlider({ id: "new-arrivals", title: "پرفروش ترین ها", products: newArrivals })}
    
    ${ProductSlider({ id: "latest-products", title: "جدیدترین ها", products: bestSellers })}
    
<div id="categories-grid" class="categories-grid-section">

    <div class="categories-grid">

        ${categoryLink("./src/assets/photos/landing/imageBox/01.png", "هودی", "category-hoodie")}

        ${categoryLink("./src/assets/photos/landing/imageBox/03.png", "دورس", "category-center")}

        ${categoryLink("./src/assets/photos/landing/imageBox/02.jpg", "کلاه زمستانه", "category-hat")}

        ${categoryLink("./src/assets/photos/landing/imageBox/10.png", "شلوار جین", "category-jeans")}

        ${categoryLink("./src/assets/photos/landing/imageBox/05.jpg", "کلاه بیسبالی", "category-cap")}

    </div>

</div>
 
    ${ProductSlider({ id: "hoodies-sweatshirts", title: "هودی و سوتشرت", products: bestSellers })}
  
    ${ProductSlider({ id: "puffer-jackets", title: "پافر و کاپشن", products: bestSellers })}

    ${editorialPoster}
 
    ${ProductSlider({ id: "winter-collection", title: "پافر و کاپشن", products: bestSellers })}

    ${ProductSlider({ id: "special-offers", title: "شگفت انگیز ها", products: bestSellers })}
    
  </div>
` });
};

export default LandingPage;
