import { createContext, useReducer } from "react";

import { DUMMY_PRODUCTS } from "../dummy-products.js";

export const CartContext = createContext({
    items:[],
    addItemToCart: () => {},
    updateItemQuantity: () => {},
});

function shoppingcartReducer(state, action) {
      if (action.type === 'ADD_ITEM') {
        const updatedItems = [...state.items]; //put previous items in new array

        const existingCartItemIndex = updatedItems.findIndex( // find index of item in cart that matches id of product being added
            (cartItem) => cartItem.id === action.payload
        );
        const existingCartItem = updatedItems[existingCartItemIndex]; // find item in cart that matches id of product being added

      if (existingCartItem) { // if item is already in cart, create new item object with same properties but quantity increased by 1, and replace existing item in cart with new item object
        const updatedItem = {
          ...existingCartItem,
          quantity: existingCartItem.quantity + 1,
        };
        updatedItems[existingCartItemIndex] = updatedItem;
      } else {
        const product = DUMMY_PRODUCTS.find((product) => product.id === action.payload);// if there is no matching item in cart, find product being added in DUMMY_PRODUCTS and add new item to cart with quantity of 1
        updatedItems.push({
          id: action.payload,
          name: product.title,
          price: product.price,
          quantity: 1,
          });
        }
        return {
            ...state, // not necessary in this case since state only has one property, but good practice to include in case more properties are added to state in the future
            items: updatedItems,
        };
    }

      if(action.type === 'UPDATE_ITEM') {
      const updatedItems = [...state.items];
      const updatedItemIndex = updatedItems.findIndex(
        (item) => item.id === action.payload.productId
      );

      const updatedItem = {
        ...updatedItems[updatedItemIndex], // get item in cart that matches productId and create new item object with same properties but quantity updated by amount
      };

      updatedItem.quantity += action.payload.amount;

      if (updatedItem.quantity <= 0) {
        updatedItems.splice(updatedItemIndex, 1);
      } else {
        updatedItems[updatedItemIndex] = updatedItem;
      }
      return {
        ...state,
        items: updatedItems,
      };
    }
    return state;
}

export default function CartContextProvider({ children }) {
  const [ shoppingCartState, shoppingCartDispatch ] = useReducer(shoppingcartReducer, { items: [] });

  function handleAddItemToCart(id) {
    shoppingCartDispatch(
        { type: 'ADD_ITEM',
          payload: id  
        });  
  }

  function handleUpdateCartItemQuantity(productId, amount) {// in modal when user clicks + or - button, find matching item in cart and update quantity by amount (either +1 or -1)
    shoppingCartDispatch(
        { type: 'UPDATE_ITEM',
          payload: { productId, amount }  
        });
}
  const ctxValue = { 
    items: shoppingCartState.items,
    addItemToCart: handleAddItemToCart,
    updateItemQuantity: handleUpdateCartItemQuantity,
  };

  return (
    <CartContext value={ctxValue}>
      {children}
    </CartContext>
  );
}