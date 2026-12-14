import { html } from "../../package/events/index.js"

let customBtn = ({ type = "submit" , onClick , style , title }) => {

    return(html`
        
        <button type="${type}" onclick=${() => {onClick()}}  class="${style}"> ${title} </button>    


    `)

}


export default customBtn