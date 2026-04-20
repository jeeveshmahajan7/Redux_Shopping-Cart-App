import { createStore } from "redux";
import cartReducer from "./cartReducer";
import { addToCart, removeFromCart, calculateTotal } from "./actions";

const store = createStore(
  cartReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__(),
);

store.subscribe(() => {
  updateCartItems();
});

const productsList = document.querySelector("#productsList");
const cartItemsList = document.querySelector("#cartItemsList");
const totalAmount = document.querySelector("#totalAmount");

const products = [
  { id: 1, name: "Product A", price: 10 },
  { id: 2, name: "Product B", price: 20 },
  { id: 3, name: "Product C", price: 15 },
];

window.addToCartHandler = (id) => {
  const product = products.find((p) => p.id === id);
  store.dispatch(addToCart(product));
  store.dispatch(calculateTotal());
};

window.removeFromCartHandler = (id) => {
  store.dispatch(removeFromCart(id));
  store.dispatch(calculateTotal());
};

const renderProducts = () => {
  productsList.innerHTML = products
    .map(
      (prod) =>
        `<li>
          ${prod.name} - Rs.${prod.price}
          <button onclick="addToCartHandler(${prod.id})">
            Add to Cart
          </button>
        </li>`,
    )
    .join("");
};

const updateCartItems = () => {
  const state = store.getState();

  cartItemsList.innerHTML = state.cartItems
    .map(
      (item) =>
        `<li>
          ${item.name} - Rs.${item.price} - Quantity: ${item.quantity}
          <button onclick="removeFromCartHandler(${item.id})">
            Remove
          </button>
        </li>`,
    )
    .join("");

  totalAmount.innerText = `Total: Rs.${state.total}`;
};

renderProducts();
updateCartItems();
