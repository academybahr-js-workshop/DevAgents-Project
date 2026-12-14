import { rebuildWebPages } from "../router/router.js"

let state = []
let indexState = 0

export const resetStateIndex = () => {
    indexState = 0
}

export const resetStateData = () => {
    state = []
}

export const useState = (initialState) => {

    const index = indexState++

    if (!(index in state)) {
        state[index] = initialState
    }

    const getState = () => {
        return state[index]
    }

    const setState = (newState) => {

        // ذخیره موقعیت فعلی صفحه
        const pageXOffset = window.scrollX
        const pageYOffset = window.scrollY

        // ذخیره وضعیت Input فعلی
        const activeElement = document.activeElement

        const eventTargetName = activeElement?.name
        const selectionStart = activeElement?.selectionStart
        const selectionEnd = activeElement?.selectionEnd

        // ذخیره Transition ها
        // const previousElements = captureTransitions()

        // بروزرسانی State
        state[index] = newState

        // بازسازی DOM
        rebuildWebPages()

        // بازیابی Transition ها
        // restoreTransitions(previousElements)

        // بازیابی Input Focus و Cursor
        if (eventTargetName) {

            const element = document.querySelector(
                `[name="${CSS.escape(eventTargetName)}"]`
            )

            if (element) {

                element.focus({
                    preventScroll: true
                })

                if (
                    typeof selectionStart === "number" &&
                    typeof selectionEnd === "number" &&
                    typeof element.setSelectionRange === "function"
                ) {
                    element.setSelectionRange(
                        selectionStart,
                        selectionEnd
                    )
                }
            }
        }

        // بازیابی موقعیت Scroll صفحه
        requestAnimationFrame(() => {

            window.scrollTo({
                left: pageXOffset,
                top: pageYOffset,
                behavior: "instant"
            })

        })
    }

    return [
        state[index],
        setState,
        getState
    ]
}



// import { rebuildWebPages } from "../router/router.js";

// let state = [];
// let indexState = 0;

// export const resetStateIndex = () => {
//     indexState = 0;
// };

// export const resetStateData = () => {
//     state = [];
//     indexState = 0;
// };

// export const useState = (initialState) => {

//     const index = indexState++;

//     if (!(index in state)) {
//         state[index] =
//             typeof initialState === "function"
//                 ? initialState()
//                 : initialState;
//     }

//     const getState = () => state[index];

//     const setState = (newState) => {

//         const previousState = state[index];

//         const nextState =
//             typeof newState === "function"
//                 ? newState(previousState)
//                 : newState;

//         if (Object.is(previousState, nextState)) return;

//         state[index] = nextState;

//         // ذخیره وضعیت صفحه
//         const scrollX = window.scrollX;
//         const scrollY = window.scrollY;

//         // ذخیره Input فعال
//         const activeElement = document.activeElement;
//         const activeName = activeElement?.name;

//         const selectionStart = activeElement?.selectionStart;
//         const selectionEnd = activeElement?.selectionEnd;

//         // بازسازی DOM
//         rebuildWebPages();

//         // بازیابی Input
//         if (activeName) {

//             const element = document.querySelector(
//                 `[name="${CSS.escape(activeName)}"]`
//             );

//             if (element) {

//                 element.focus({ preventScroll: true });

//                 if (
//                     typeof selectionStart === "number" &&
//                     typeof selectionEnd === "number" &&
//                     typeof element.setSelectionRange === "function"
//                 ) {
//                     element.setSelectionRange(
//                         selectionStart,
//                         selectionEnd
//                     );
//                 }
//             }
//         }

//         // بازیابی Scroll
//         requestAnimationFrame(() => {
//             window.scrollTo({
//                 left: scrollX,
//                 top: scrollY,
//                 behavior: "instant"
//             });
//         });
//     };

//     return [
//         state[index],
//         setState,
//         getState
//     ];
// };
