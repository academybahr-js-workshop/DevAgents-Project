import { createBrowserRouter, useNavigation } from "./package/router/router.js"
import { loginPage, registerPage } from "./pages/index.js"

// let RootElem = document.getElementById("root")

// RootElem.innerHTML = loginPage()


// const navigation = useNavigation
// navigation("/")


createBrowserRouter([

    {path: "/login" , element: () => loginPage()},
    {path: "/register" , element: () => registerPage()}
    
])