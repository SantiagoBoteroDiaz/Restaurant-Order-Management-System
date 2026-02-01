import {URL,nameUser, emailUser, typeUser, formLogin} from "../doom.js" ; 

export async function login(e) {
    e.preventDefault() ; 
    const name = nameUser.value ; 
    const email = emailUser.value ;
    const type = typeUser.value ; 
    try {
        const response = await fetch (
            `${URL}/usuarios?nombre=${name}&email=${email}&typeUser=${type}`
        ) 
        if (!response.ok) {
            throw new Error ("conection failed") ; 
        }

        const data = await response.json() ; 

        if (data.length === 0) {
            alert("usuario no encontrado"); 
            return; 
        } 

        if(type === "admin") {
            window.location.href ="./pages/admin/adminView.html" ;
            sessionStorage.setItem("usuario", name) ;
            sessionStorage.setItem("admin", "isAdmin") ;
        }
        if(type === "user") {
            window.location.href ="./pages/user/menu.html" ;
            sessionStorage.setItem("usuario", name) ;
        }
        

    }catch (error) {
        console.error(error)
    }
} 



export function submitLogin() {
    if (!formLogin) return ;
    formLogin.addEventListener("submit", login)
}