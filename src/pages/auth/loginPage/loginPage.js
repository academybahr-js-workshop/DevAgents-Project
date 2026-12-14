import { authLayout, customBtn, customInput, Formik } from "../../../components/index.js"
import { html } from "../../../package/events/index.js"
import injectStyle from "../../../package/injectStyle/injectStyle.js"
import { useNavigation , rebuildWebPages} from "../../../package/router/router.js"

injectStyle("src/assets/style/main.css")
injectStyle("src/assets/style/customInput.css")
injectStyle("src/assets/style/auth.css")
injectStyle("src/assets/style/customBtn.css")

let logInInputData = [{

    type: "text",
    placeHolder: "ایمیل یا شماره تماس خود را وارد کنید",
    inputName: "ایمیل یا شماره تماس",
    icons: {
        left: "",
        right: "src/assets/icons/inputIcon.png"
    }
    
},
{
    type: "password",
    placeHolder: "رمز عبور خود را وارد کنید",
    inputName: "رمز عبور",
    icons: {
        left: "",
        right: "src/assets/icons/inputIcon.png"
    }
}
]

const loginPage = () => {

    const navigation = useNavigation()

    return(html`
        
        ${authLayout({
            navEvent: () => {navigation("/register")} ,
            btnText:"ورود به حساب کاربری",
            title: "ورود به حساب کاربری" ,
            subTitle: "برای ورود به حساب کاربری مشخصات خود را وارد کنید",
            leftText: "ایجاد حساب کاربری",
            rightText: "تازه وارد هستید ؟",
            formChildren: Formik({inputData: logInInputData , className: ""})





            // formChildren:  `
            
            // <form class="formik-form">
            //     ${
                    
            //         logInInputData.map((item) => {

            //             return(html`
                        
            //                 <div class="custom-input-control"> 
            //                     ${item.name && item.name != "" ? `<span class="input-label"> ${item.name} </span>` : ""}
            //                     ${customInput({
            //                         type: item.type,
            //                         placeHolder: item.placeHolder,
            //                         name: item.inputName,
            //                         leftIcon: item.icons.left,
            //                         rightIcon: item.icons.right
            //                     })}
            //                 </div>
                            
            //             `)

            //         }).join("")

            //     }

            // </form>
            
            // `


            // formChildren: `

            // <form class="formik-form">

            //         <div class="custom-input-control"> 
            //             ${customInput({type: "text" , placeHolder: "ایمیل یا شماره تماس خود را وارد کنید" , name: "ایمیل یا شماره تماس" , leftIcon: "" , rightIcon: "src/assets/icons/inputIcon.png"})}
            //             ${customInput({type: "text" , placeHolder: "رمز عبور خود را وارد کنید" , name: "رمز عبور" , leftIcon: "" , rightIcon: "src/assets/icons/inputIcon.png"})}
            //         </div>

                    
            // </form>
                    
            // ` 
        })}

    `)
}


export default loginPage