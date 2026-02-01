import { containerMenu, URL } from "../../doom.js";

export async function addShopCar(product) {
    const userLog = sessionStorage.getItem("usuario");
    console.log(userLog);
    

    const userResponse = await fetch(`${URL}/usuarios?nombre=${userLog}`);
    
    if (!userResponse.ok) throw new Error("User fetch failed");

    const users = await userResponse.json();
    const user = users[0];

    if (!user) throw new Error("Usuario no encontrado");

    if (!user.shopCar) user.shopCar = [];

    const existe = user.shopCar.find(p => p.id === product.id);

    if (existe) {
        existe.cantidad += 1;
    } else {
        user.shopCar.push({ ...product, cantidad: 1 });
    }

    const response = await fetch(`${URL}/usuarios/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shopCar: user.shopCar })
    });

    if (!response.ok) throw new Error("Update failed");
}

export async function addFood(e) {
    if (!e.target.classList.contains("btn-addShopCar")) return;

    const id = e.target.dataset.id;
    const getFood = await fetch(`${URL}/menu?id=${id}`);
    if (!getFood.ok) throw new Error("Conection failed");
    const data = await getFood.json();
    addShopCar(data[0]);
}

export function btnAdd() {
    if (!containerMenu) return;
    containerMenu.addEventListener("click", addFood);
}


