import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { updateCartQuantity } from "./checkout/orderSummary.js";
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";
// import '../data/cart-class.js';
// import '../data/backend-practice.js';

 async function loadPage(){
  try{
   // throw 'Error1'

     await loadProductsFetch()

 const value =   await new Promise((resolve, reject) => {
  // throw 'Error2'
    loadCart(() => {
     // reject('Error 3')
      resolve("value3");
    });
  })

  } catch (error){
    console.log("Unxpected Error. Please try again later")
  }
 
  renderOrderSummary();
  renderPaymentSummary();
  updateCartQuantity();

}
loadPage()

/*
Promise.all([  // In Promise.all we give arrays of promises to run them together
  loadProductsFetch(),
  new Promise((resolve) => {
    loadCart(() => {
      resolve("value2");
    });
  })

]).then((values) => {
  console.log(values)
  renderOrderSummary();
  renderPaymentSummary();
  updateCartQuantity();
});
*/


/*
new Promise((resolve) => {
  // Promise runs its function immediately
  // resolve is a function which let us control when to go to next step

  loadProducts(() => {
    resolve("value1");
  });
})
  .then((value) => {
    console.log(value);
    return new Promise((resolve) => {
      loadCart(() => {
        resolve();
      });
    });
  })
  .then(() => {
    renderOrderSummary();
    renderPaymentSummary();
    updateCartQuantity();
  });
*/
/*
loadProducts(() => {
  loadCart(() => {
    renderOrderSummary();
    renderPaymentSummary();
    updateCartQuantity();
  });
});
*/
