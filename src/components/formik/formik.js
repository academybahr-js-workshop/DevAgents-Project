import { html } from "../../package/events/index.js"
import {customInput} from "../index.js"
import { extractFormData } from "./extractFormData.js"

const Formik = ({inputData , onSubmit , className}) => {

    const submitHandler = (event) => {

        alert("")

        const formData = extractFormData(event.target)

        console.log(formData)
       
        onSubmit?.(event)
    
    } 

    

    return(html`
        
            <form class="formik-form" onsubmit=${(event) => submitHandler(event)}>
                ${
                    
                    inputData.map((item) => {

                        return(html`
                        
                            <div class="custom-input-control"> 
                                ${item.name && item.name != "" ? `<span class="input-label"> ${item.name} </span>` : ""}
                                ${customInput({
                                    type: item.type,
                                    placeHolder: item.placeHolder,
                                    name: item.inputName,
                                    leftIcon: item.icons.left,
                                    rightIcon: item.icons.right
                                })}
                            </div>
                            
                        `)

                    }).join("")

                }
                

            </form>

    `)

}

export default Formik