import { getOrders, orders } from "./orders.js";
import { loadProducts, loadProductsFetch, products } from './products.js'; 
// import { formatCurrency } from "../scripts/utils/money.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { renderCartLogoQuantity } from '../scripts/utils/calculateCartQuantityLogo.js';

renderCartLogoQuantity();
const urlParams = new URLSearchParams(window.location.search);
const orderId = urlParams.get('orderId');
const productId = urlParams.get('productId');
    
let html = ``;
let matchingProduct;
const estimatedDeliveryDate = dayjs(orders.estimatedDeliveryTime).format('MMMM D, YYYY');   
let order;

async function renderTrackingDetails() {
  await loadProductsFetch();

  orderId && productId && orders.forEach((order) => {
    if(order.id === orderId){
      order.products.forEach((product) => {
        if(product.productId === productId){
          matchingProduct = products.find((p) => p.id === productId); 
        }
      })
    }})
    
    if(!matchingProduct){
      document.querySelector('.js-tracking-details').innerHTML = `<div class="error-message">
      Unable to find the product details. Please go back to <a href="orders.html" class="link-primary">Orders</a> page and try again.
    </div>`;
      return;
    }
    
    html += `
      <a class="back-to-orders-link link-primary" href="orders.html">
          View all orders
        </a>

        <div class="delivery-date">
          Arriving on ${estimatedDeliveryDate}
        </div>

        <div class="product-info">
          ${matchingProduct.name}
        </div>

        <div class="product-info">
          Quantity: 1
        </div>

        <img class=${"product-image"} src="${matchingProduct.image}">

        <div class="progress-labels-container">
          <div class="progress-label">
            Preparing
          </div>
          <div class="progress-label current-status">
            Shipped
          </div>
          <div class="progress-label">
            Delivered
          </div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar"></div>
        </div> 
   
        `
        document.querySelector('.js-tracking-details').innerHTML = html;
  }
  

  renderTrackingDetails();

  