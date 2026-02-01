import {nameUserView,emailUserView, totalOrdersView, URL , containerOrders, logOut} from "../doom.js" 
export let total = 0 ;

export async function profile() {
    const userLog = sessionStorage.getItem("usuario") ;
    if(!userLog) {
        window.location.href= "../../index.html"
    } 

    const response = await fetch(`${URL}/usuarios?nombre=${userLog}`) 
    const data = await response.json()

    data.forEach(profile => {
        nameUserView.textContent =`${profile.nombre}` 
        emailUserView.textContent = `${profile.email}` 
        totalOrdersView.textContent=`${total}`
    });    
}

export async function renderOrders() {
    const userLog = sessionStorage.getItem("usuario")
    const response = await fetch (`${URL}/orders?name=${userLog}`) 
    const data = await response.json() ;   
    data.forEach(order =>{
        total += 1 ;
        containerOrders.innerHTML += `
            <div class="flex justify-between items-center p-4">
                    <div>
                        <p class="font-semibold">ORD-${order.id}</p>
                        <p class="text-sm text-gray-500" id="itemsOrder">Items ${order.order.length}</p>
                    </div>

                    <div class="flex items-center gap-4">
                        <p class="font-semibold" id="totalPrice">${order.Price}</p>
                        <span class="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                            ${order.state}
                        </span>
                    </div>
                </div>
        `
    })
}









export function logOutSession() {
    sessionStorage.removeItem("usuario");
    location.reload();
}

export function renderProfile() {
    if(!containerOrders)return; 
    renderOrders();
    profile();
    logOut.addEventListener("click", logOutSession); 
}