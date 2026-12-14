import { html } from "../../package/events/index.js"
import { useNavigation , rebuildWebPages } from "../../package/router/router.js"
import {customBtn} from "../index.js"
import logo from "../customLogo/logo.js"


let authLayout = ({formChildren , title , subTitle , leftText , rightText , rightTextOnClick , customClass , btnText , navEvent}) => {

    const navigation = useNavigation()

    return(html`
        <div class="auth-layout ${customClass}"> 
            <div class="auth-form-overlay"> 
                <div class="auth-form-control"> 
                    ${logo()}
                    <div class="auth-form-text-control">
                        <span class="text1"> ${title} </span>
                        <span class="text2"> ${subTitle} </span>                    
                    </div>
                    <div class="form-control"> ${formChildren} </div>
                    ${customBtn({style:"style-1" , onClick: () => {} , title: btnText ,  })}
                    <div class="auth-bottom-text-control"> 
                        <span class="auth-right-text"> ${rightText} </span>
                        <span class="auth-left-text" onclick=${navEvent}> ${leftText} </span>
                    </div>
                </div>
            </div>
        </div>
    `)
}


export default authLayout