const injectStyle = (href) => {
    const newLink = `<link rel="stylesheet" href="${href}" />`

    const headTag = document.querySelector("head")

    headTag.innerHTML = `${headTag.innerHTML} ${newLink}`

}

export default injectStyle