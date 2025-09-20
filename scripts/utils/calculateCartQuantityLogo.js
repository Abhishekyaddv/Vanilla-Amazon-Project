import { calculateCartQuantity } from "../../data/cart.js";
export function renderCartLogoQuantity(){
  const quantity = calculateCartQuantity();
  return document.querySelector('.cart-quantity').innerHTML = quantity;
}