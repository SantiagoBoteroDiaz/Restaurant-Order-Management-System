import {containerMenu, URL} from "../doom.js" 

export async function renderMenu() {
    const response = await fetch(`${URL}/menu`)

    if(!response.ok) {
        throw new Error ("conection failed"); 
    }

    const data = await response.json(); 

    data.forEach(food => {
        containerMenu.innerHTML += `
                 <div class="rounded overflow-hidden shadow-lg flex flex-col">
                <a href="#"></a>
                <div class="relative"><a href="#">
                        <img class="w-full"
                            src="${food.img}"
                            alt="Sunset in the mountains">
                        <div
                            class="hover:bg-transparent transition duration-300 absolute bottom-0 top-0 right-0 left-0 bg-gray-900 opacity-25">
                        </div>
                    </a>
                    <a href="#!">
                        <div
                            class="text-xs absolute top-0 right-0 bg-white px-4 py-2 text-black mt-3 mr-3 hover:bg-green-500 hover:text-white transition duration-500 ease-in-out">
                            ${food.type}
                        </div>
                    </a>
                </div>
                <div class="px-6 py-4 mb-auto">
                    <a href="#"
                        class="font-medium text-lg inline-block hover:text-indigo-600 transition duration-500 ease-in-out inline-block mb-2">${food.name}</a>
                    <p class="text-gray-500 text-lg">
                       ${food.description}
                    </p>
                    <p class="text-green-500 text-lg">
                       Price: ${food.price}
                    </p>
                </div>
                <div class="px-6 py-3 flex justify-center bg-gray-100">
                    <span class="flex items-center">
                        <button class="bg-gray-500 hover:bg-green-500 text-white font-bold py-2 px-4 rounded btn-addShopCar" data-id="${food.id}">
                            Add to order
                        </button>
                    </span>
                </div>

            </div>
        `
    });
}   

export function menu() {
    if(!containerMenu) return; 
    const logg = sessionStorage.getItem("usuario") ; 
    if (!logg) {
        window.location.href ="../../index.html"
    }
    renderMenu() ;
}

