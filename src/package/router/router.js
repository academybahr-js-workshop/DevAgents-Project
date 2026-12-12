import { initEvents } from "../events/index.js"

let initialRoutData = []


const startInitialHash = () => {
    const initialHash = window.location.hash
    console.log("initialHash ==>", initialHash)
    
    if (initialHash == "") {
        window.location.hash = `/login`
    }
}

startInitialHash()


export const getPathName = () => {
    let pathName = window.location.hash
    pathName = pathName.slice(1 , pathName.length)
    return pathName
}




    
export const createBrowserRouter = (routData) => {

    initialRoutData = routData
    rebuildWebPages()
    initEvents()
    // console.log(initialRoutData)

}



export const rebuildWebPages = () => {
    // const pathName = "/" 
    let pathName = getPathName()
    // console.log(newPathName)

    const RootElem = document.getElementById("root")

    // console.log(rootElement2)

    RootElem.innerHTML = ""

    initialRoutData.forEach((rout) => {
        console.log(rout)

        if(rout.path == pathName ){
            // console.log(rout)


            RootElem.innerHTML = rout.element()
        } 

    })
}





export const useNavigation = () => {
    const navigation = (routName) => {
        window.location.hash = `#${routName}`
        rebuildWebPages()
    }

    return navigation
}



// import { initEvents } from "../events/index.js";
// import { resetStateIndex } from "../state/index.js";

// let initialRoutData = [];

// export const getPathName = () => {

//     let pathName = window.location.hash;

//     pathName = pathName.slice(1);

//     return pathName;
// };

// export const createBrowserRouter = (routData) => {

//     initialRoutData = routData;

//     rebuildWebPages();

//     initEvents();
// };

// export const rebuildWebPages = () => {

//     // بسیار مهم: ریست کردن index قبل از رندر
//     resetStateIndex();

//     const pathName = getPathName();

//     const RootElem = document.getElementById("root");

//     if (!RootElem) return;

//     RootElem.innerHTML = "";

//     initialRoutData.forEach((rout) => {

//         if (rout.path === pathName) {

//             RootElem.innerHTML = rout.element();

//         }

//     });

// };

// export const useNavigation = () => {

//     const navigation = (routName) => {

//         window.location.hash = `#${routName}`;

//         rebuildWebPages();

//     };

//     return navigation;
// };
