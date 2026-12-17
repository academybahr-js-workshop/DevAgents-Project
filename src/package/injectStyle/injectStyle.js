export const injectStyle = (href) => {

    const newLink = `<link rel="stylesheet" href="${href}">`

    const tagHeader = document.querySelector("head")

    tagHeader.innerHTML = `${tagHeader.innerHTML} ${newLink}`

}