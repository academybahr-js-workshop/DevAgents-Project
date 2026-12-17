import { createBrowserRouter } from "./package/router/router.js";
import {
    loginPage,
    registerPage,
    LandingPage,
    CreateProductPage
} from "./pages/index.js";

// Writing This For Commit 
if (!window.location.hash) {
    window.location.hash = "#/";
}

createBrowserRouter([
    { path: "/", element: () => LandingPage() },
    { path: "/login", element: () => loginPage() },
    { path: "/register", element: () => registerPage() },
    { path: "/create-product", element: () => CreateProductPage() },

    // The dedicated product-list page is not implemented yet.
    // Keep existing menu/category links from opening a blank screen.
    { path: "/product-list", element: () => LandingPage() }
]);
