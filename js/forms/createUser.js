import { btnCreateUser, containerForm, URL } from "../doom.js";

export function createUser(e) {
    e.preventDefault();
    
    containerForm.innerHTML = `
           <div class="sm:mx-auto sm:w-full sm:max-w-sm">
            <img src="./assests/image.png" alt="" class="mx-auto" width="100px" height="100px">
            <h2 class="text-2xl font-bold mb-6 text-center">RestorApp</h2>
            <p class="mt-2 text-center">create your account</p>
        </div>
        <form id="formRegist" >
            <div class="mb-4">
                <label for="nameUser" class="block text-gray-700">Full name</label>
                <input type="text" id="newNameUser" name="nameUser"
                    class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. John Doe" required>
            </div>
            <div class="mb-6">
                <label for="password" class="block text-gray-700">Email Address</label>
                <input type="email" id="newEmailUser" name="password"
                    class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="name@example" required>
            </div>
            <div class="mb-8">
            <label for="password" class="block text-gray-700">Select rol</label>    
            <select name="typeUser" id="newTypeUser"
                    class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
            </div>
            <div class="sm:mx-auto sm:w-full sm:max-w-sm">
                <button type="submit"
                    class="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600">Create User</button>
            </div>
            </form>
    `
    const formRegist = document.getElementById("formRegist");
    formRegist.addEventListener("submit", registUser)

}


export async function registUser(e) {
    e.preventDefault();
    const newName = document.getElementById("newNameUser").value;
    const newEmail = document.getElementById("newEmailUser").value;
    const newType = document.getElementById("newTypeUser").value;

    const newUser = {
        "nombre": newName,
        "email": newEmail,
        "typeUser": newType,
        "orders": []
    }

    try {
        const check = await fetch(
            `${URL}/usuarios?email=${newEmail}`
        ) 
        if (!check.ok) {
            throw new Error("Conection failed");  
        }
        const checkOn = await check.json(); 

        if (checkOn.length > 0) {
            alert("User already create"); 
            return
        } 

        const response = await fetch(`${URL}/usuarios`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newUser)
        }
        )
        if (!response.ok) {
            throw new Error("connection to the server failed")
        }
        alert("user created")
    } catch (error) {
        console.error(error);
        alert("connection to the server failed")
    }

}




export function createUserForm() {
    if (!btnCreateUser) return ; 
    btnCreateUser.addEventListener("click", createUser)
}