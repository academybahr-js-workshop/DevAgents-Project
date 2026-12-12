import { html } from "../../package/events/index.js"



const iconComp = ({customClass , src , onClick , size }) => {

    return(html`
    
        <img class=${customClass} src="${src}" onclick=${() => {onClick()}} style="width: ${size}px ; height: ${size}px ;"/> 
        
    `)

}

export default iconComp