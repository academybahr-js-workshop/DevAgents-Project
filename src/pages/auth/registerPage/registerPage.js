import { authLayout , customInput , customBtn, Formik } from "../../../components/index.js"
import { html } from "../../../package/events/index.js"
import injectStyle from "../../../package/injectStyle/injectStyle.js"
import { useNavigation , rebuildWebPages } from "../../../package/router/router.js"

injectStyle("src/assets/style/main.css")
injectStyle("src/assets/style/customInput.css")
injectStyle("src/assets/style/auth.css")
injectStyle("src/assets/style/customBtn.css")

const registerInputData = [{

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


let registerPage = () => {

    const navigation = useNavigation()

    return(html`
        
        ${authLayout({
            navEvent: () => {navigation("/login")} ,
            btnText: "ثبت نام",
            title:"ایجاد حساب کاربری",
            subTitle:"برای شروع، شماره تماس خود را وارد کنید تا حساب شما ساخته شود.",
            rightText:"حساب کاربری دارید ؟",
            leftText:"وارد شوید",
            formChildren: Formik({inputData: registerInputData , className: ""})
            
            
            
            
            
            
            
            
            
            // formChildren: `
            
            // <form class="formik-form"> 


            //     ${
            //         registerInputData.map((item) => {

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


            
                

            // formChildren:  `
            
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


export default registerPage