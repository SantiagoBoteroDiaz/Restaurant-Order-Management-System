import { containerOrder, containerAdminOrders, URL } from "../../doom.js"

export let totalOrders = 0;
export let pendingOrders = 0;
export let total = 0;

export async function renderOrders() {
    const response = await fetch(`${URL}/orders`);
    if (!response.ok) {
        throw new Error("Conection failed");
    }

    const data = await response.json();

    if (data === 0) {
        containerAdminOrders.innerHTML = `
        <h1>Sin historial de pedidos</h1> 
        `
        return;
    }


    data.forEach(order => {
        totalOrders += 1;
        if (order.state === "Pending") {
            pendingOrders += 1
        };
        total += order.Price;
        document.getElementById("totalOrdersViewAdmin").textContent = `${totalOrders}`
        document.getElementById("pendingOrders").textContent = `${pendingOrders}`
        document.getElementById("total").textContent = `$${total}`

        containerAdminOrders.innerHTML += `
                <div class="flex justify-between items-center p-4">
                    <div>
                        <p class="font-semibold">ORD-${order.id}</p>
                         <p class="font-semibold">${order.name}</p>
                        <p class="text-sm text-gray-500" id="itemsOrder">Items ${order.order.length}</p>
                    </div>

                    <div class="flex items-center gap-4">
                        <p class="font-semibold" id="totalPrice">${order.Price}</p>
                        <span class="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                            ${order.state}
                        </span>
                        <button type="submit"
                        class="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 view-order" data-id = "${order.id}">View order</button>
                    </div>
                </div>
        `
    });
}

export async function viewOrder(e) {
    if (!e.target.classList.contains("view-order")) return;
    const id = e.target.dataset.id;
    const response = await fetch(`${URL}/orders/${id}`)
    const food = await response.json();
    containerOrder.innerHTML = `
  
    <div class="max-w-sm bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
        
    <div class="p-5">
      <h3 class="text-lg font-semibold text-gray-800 mb-2">
        ${food.name}
      </h3>

      <p class="text-sm text-gray-500 mb-4">
       Quantity: ${food.order.length}   
      </p>
     
      <p class="text-sm text-gray-500 mb-5">
      State: ${food.state}
      </p>
   
      <div class="flex items-center justify-between">
        <span class="text-lg font-bold text-blue-600">
          $${food.Price}
        </span>

        <button 
          data-id="${food.id}"
          class="add-food px-4 py-2 text-sm font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600 active:scale-95 transition"
        >
         Update state
        </button>
      </div>
    </div>
    </div>
`
}
export async function updateStatus(e) {
    if (!e.target.classList.contains("add-food")) return;
    const id = e.target.dataset.id;

    try {
        const response = await fetch(`${URL}/orders/${id}`);
        if (!response.ok) throw new Error("Erro in order");
        const data = await response.json();


        if (data.state === "complete") return;

        if (data.state === "Pending") {
            data.state = "On the way";
        } else if (data.state === "On the way") {
            data.state = "complete";
        }


        const upd = await fetch(`${URL}/orders/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ state: data.state })
        })

        if (!upd.ok) throw new Error("Error upd");
        alert("Update complete");
    } catch (error) {
        console.error(error);
    }
}

export function logOutSession() {
    sessionStorage.removeItem("usuario");
    location.reload();
}

export function renderAllOrders() {
    if (!containerAdminOrders) return;
    const log = sessionStorage.getItem("usuario");
    const admin = sessionStorage.getItem("admin")
    if (!log || !admin) {
        window.location.href = "../../index.html"
    }
    containerAdminOrders.addEventListener("click", viewOrder);
    containerOrder.addEventListener("click", updateStatus)
    document.getElementById("logOut").addEventListener("click", logOutSession)
    renderOrders();
}