import {createUserForm} from "./forms/createUser.js" 
import {submitLogin} from "./forms/login.js" 
import { menu } from "./render/menu.js" 
import {btnAdd} from "./views/user/orders.js"
import{getShopCar} from "./render/shopCar.js"
import { renderProfile } from "./render/profile.js" 
import { renderAllOrders } from "./views/admin/viewAllOrders.js"

createUserForm();
submitLogin();
menu() ;
btnAdd();
getShopCar();
renderProfile() ;
renderAllOrders()