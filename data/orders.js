import { formatCurrency } from '../scripts/utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { loadProductsFetch, getProduct } from './products.js'; 
import { renderCartLogoQuantity } from '../scripts/utils/calculateCartQuantityLogo.js';


export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
  orders.unshift(order);
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

async function renderOrders() {
  await loadProductsFetch();

  let ordersHTML = '';

  orders.forEach((order) => {
    const orderTimeString = dayjs(order.orderTime).format('MMMM D');

    let productsHTML = '';
    order.products.forEach((cartItem) => {
      const matchingProduct = getProduct(cartItem.productId);
      const deliveryDate = dayjs(cartItem.estimatedDeliveryTime).format('MMMM D');

      productsHTML += `
        <div class="order-details-grid">
          <div class="product-image-container">
            <img src="${matchingProduct.image}">
          </div>

          <div class="product-details">
            <div class="product-name">${matchingProduct.name}</div>
            <div class="product-delivery-date">Arriving on: ${deliveryDate}</div>
            <div class="product-quantity">Quantity: ${cartItem.quantity}</div>
            <button class="buy-again-button button-primary js-buy-again" 
                    data-product-id="${matchingProduct.id}">
              <img class="buy-again-icon" src="images/icons/buy-again.png">
              <span class="buy-again-message">Buy it again</span>
            </button>
          </div>

          <div class="product-actions">
            <a href="tracking.html?orderId=${order.id}&productId=${matchingProduct.id}">
              <button class="track-package-button button-secondary">
                Track package
              </button>
            </a>
          </div>
        </div>
      `;
    });

    ordersHTML += `
      <div class="order-container">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${orderTimeString}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${formatCurrency(order.totalCostCents)}</div>
            </div>
          </div>
          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>
        
        ${productsHTML}
      </div>
    `;
  });

  const container = document.querySelector('.js-orders-grid');
  if (!container) {
    console.warn("⚠️ No .js-orders-grid found — skipping renderOrders()");
    return;
  }

  container.innerHTML = ordersHTML;
  renderCartLogoQuantity();
  document.querySelectorAll('.js-buy-again').forEach((button) => {
    button.addEventListener('click', (event) => {
      const productId = event.currentTarget.getAttribute('data-product-id');
      // console.log("Buy again for product ID:", productId);
      import('./cart.js').then((module) => {
        const { addToCart } = module;
        addToCart(productId, 1);
        renderCartLogoQuantity();
      });
    })
  });
}
export function getOrders() { 
  return orders;
}
renderOrders();
