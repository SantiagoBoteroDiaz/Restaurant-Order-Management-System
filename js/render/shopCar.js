import { numberShopCar, clearShopCar, totalShopCar, confirmShop, URL, containerShopCar } from "../doom.js";

export function renderShopCar(product) {
    let total = 0;
    let totalOrder = 0;
    product.shopCar.forEach(food => {
        total += food.price * food.cantidad;
        totalOrder += food.cantidad
        containerShopCar.innerHTML += `
                <div class="flex gap-4 mb-4">
                            <img src="${food.img}" class="w-14 h-14 rounded-lg object-cover"
                                alt="" />
                            <div class="flex-1">
                                <div class="flex justify-between">
                                    <h3 class="font-semibold text-sm">${food.name}</h3>

                                    <span class="font-semibold text-sm" id="total">${food.price * food.cantidad}</span>
                                </div>
                                <p class="text-xs text-gray-400 mb-2">No onions</p>
                                <p class="text-xs text-gray-400 mb-2">${food.cantidad}</p>
                                <div class="flex items-center gap-3">
                               <button class="text-xs text-red-500 hover:underline remove-food" data-id="${food.id}">
                                Remove
                            </button>
                        </div>
                    </div>
                </div>
        `
    });
    totalShopCar.textContent = `${total}`
    numberShopCar.textContent = `${totalOrder}`
}

export async function shop() {
    const userLog = sessionStorage.getItem("usuario")
    try {
        const response = await fetch(`${URL}/usuarios?nombre=${userLog}`)
        if (!response.ok) {
            throw new Error("Conection failed");
        }
        const date = await response.json();
        const user = date[0]
        const total = user.shopCar.reduce((suma, item) => suma + item.price * item.cantidad, 0);
        const sendOrder = await fetch(`${URL}/orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(
                {
                    "name": user.nombre,
                    "state": "Pending",
                    "Price": total,
                    "order": user.shopCar
                }
            )
        }
        )
        if (!sendOrder.ok) {
            throw new Error("Conection failed");
        }

        user.shopCar = []

        const update = await fetch(`${URL}/usuarios/${user.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ shopCar: user.shopCar })
        });

        if (!update.ok) {
            throw new Error("Conection failed");
        }

    } catch (error) {
        console.error("Conection failed");
        alert("Server error")
    }
}

export async function clearAll() {
    const userLog = sessionStorage.getItem("usuario")
    try {
        const response = await fetch(`${URL}/usuarios?nombre=${userLog}`)
        if (!response.ok) {
            throw new Error("Conection failed");
        }
        const date = await response.json();
        const user = date[0] 

        user.shopCar= [] 

        const update = await fetch(`${URL}/usuarios/${user.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ shopCar: user.shopCar })
        });

        if (!update.ok) {
            throw new Error("Conection failed");
        }

    } catch (error) {
        console.log(error)
    }
}
export async function removeItem(e) {
    if(!e.target.classList.contains("remove-food")) return; 
    
    const id = e.target.dataset.id; 
    const userLog = sessionStorage.getItem("usuario")
    try {
        const response = await fetch(`${URL}/usuarios?nombre=${userLog}`)
        
        if(!response.ok) {
            throw new Error ("conection failed")
        }
        const trasnform = await response.json(); 
        const data = trasnform[0]
        const newShopCar = data.shopCar.filter(
            item => item.id !== id
        )
        const update = await fetch(`${URL}/usuarios/${data.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ shopCar: newShopCar })
        });
        console.log(update);
        if(!update.ok) {
            throw new Error ("conection failed")
        }
    } catch {
        console.error("conection Failed")
    }
        

}

export async function getShopCar() {
    if (!containerShopCar) return;
    
    clearShopCar.addEventListener("click", clearAll)
    confirmShop.addEventListener("click", shop)
    containerShopCar.addEventListener("click", removeItem)
    
    const user = sessionStorage.getItem("usuario");
    const response = await fetch(`${URL}/usuarios?nombre=${user}`);
    
    if (!response.ok) throw new Error("Fetch failed");

    const data = await response.json();
    
    if (!data[0] || !data[0].shopCar) return;

    renderShopCar(data[0]);
}